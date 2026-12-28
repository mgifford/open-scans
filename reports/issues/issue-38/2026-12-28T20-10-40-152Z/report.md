# Scan Report: LocalGov Drupal

- Issue: https://github.com/mgifford/open-scans/issues/38
- Submitted by: scheduled-scan
- Scanned at: 2026-12-28T20:10:37.904Z
- Engines requested: axe, ALFA
- Engines executed: axe, ALFA
- ⚠️ axe failed on 2 page(s): Skipped because initial URL fetch failed
- ⚠️ ALFA failed on 2 page(s): Skipped because initial URL fetch failed
- Observed engine versions: axe 4.14.1, ALFA 0.84.5
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 1845
- Unique reported occurrences: 1843
- Unique remediation opportunities: 38
- Reported potential failures: 1845
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 1797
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

- Scan duration: 5.2 minutes
- Total URLs submitted: 70
- Accepted public URLs: 41
- Rejected URLs: 29
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 **Dark mode:** 7 of 41 URLs (17%) support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 30 of 41 URLs (73%) support `prefers-reduced-motion: reduce`
  - 🔍 **High contrast:** 5 of 41 URLs (12%) support `prefers-contrast: more`
  - 🖥️ **Forced colors:** 3 of 41 URLs (7%) support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 29888 passed, 1627 failed, 649 cantTell, 2134 inapplicable
- axe outcomes: 37633 passed, 218 failed, 302 cantTell, 2251 inapplicable
- Equal Access outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- AccessLint outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 warnings, 0 cantTell, 0 inapplicable
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 12 failed, 0 potential, 27 passed, 0 cantTell, 2 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 2160 errors, 435 warnings, 23 suggestions, 2 not executed
- Repeated observations within one engine: 2 (never merged across engines)
- Raw engine observations retained: 1845
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 12 (0 ACT-verified, 0 inferred)
- Single-engine findings: 20; target disagreements: 4
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **12 new unique issue(s)** detected for the first time in this scan
- ✅ **1736 previously-tracked issue(s)** not detected in this scan (not necessarily resolved — see below)

### 🆕 New Issues

- **A11Y-6461935e** `rule:reflow-risk|light` (reflowRisk) — https://www.luton.gov.uk/
- **A11Y-edf36da9** `rule:reflow-risk|light` (reflowRisk) — https://www.kingston.gov.uk/
- **A11Y-8c2682af** `rule:reflow-risk|light` (reflowRisk) — https://www.erewash.gov.uk/
- **A11Y-255cb980** `rule:reflow-risk|light` (reflowRisk) — https://www.northtyneside.gov.uk/
- **A11Y-e9b55378** `rule:reflow-risk|light` (reflowRisk) — https://www.galway.ie/en
- **A11Y-7db1e071** `rule:reflow-risk|light` (reflowRisk) — https://www.londoncouncils.gov.uk/
- **A11Y-d7227d48** `rule:reflow-risk|light` (reflowRisk) — https://laois.ie/
- **A11Y-056d377a** `rule:reflow-risk|light` (reflowRisk) — https://www.royalgreenwich.gov.uk/
- **A11Y-33a8161a** `rule:reflow-risk|light` (reflowRisk) — https://www.northumberland.gov.uk/
- **A11Y-b5496143** `rule:reflow-risk|light` (reflowRisk) — https://www.argyll-bute.gov.uk/
- **A11Y-c1d4d6a6** `rule:reflow-risk|light` (reflowRisk) — https://www.cumberland.gov.uk/
- **A11Y-dfcf635b** `rule:reflow-risk|light` (reflowRisk) — https://www.hart.gov.uk/

### ✅ Not Observed in This Scan

_Absence from this scan is not proof of resolution — the page may not have loaded, the rule may not have run, or the element may have moved. Retest and verify before closing the tracked issue._

- **A11Y-03403c35** `image-redundant-alt` (axe) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-a126c515** `image-redundant-alt` (axe) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-496b8282** `link-name` (axe) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-c9b88f83** `link-name` (axe) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-69f97ae0** `link-name` (axe) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-703a2643** `link-name` (axe) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-5e7a4fe2** `link-name` (axe) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-b59860d9** `region` (axe) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-f79a3f79** `region` (axe) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-68b18c36** `region` (axe) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-9795bfa3** `https://alfa.siteimprove.com/rules/sia-r11` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-493b13e7** `https://alfa.siteimprove.com/rules/sia-r11` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-60754b38** `https://alfa.siteimprove.com/rules/sia-r11` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-6cca1470** `https://alfa.siteimprove.com/rules/sia-r11` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-27196dd6** `https://alfa.siteimprove.com/rules/sia-r11` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-0a8700e6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-b1901dca** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-7c87ed68** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-74d4c49a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-3c625a92** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-61fb52c7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-44f2adea** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-a70b79ee** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-04ef316a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-5e74ae20** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-62e03bce** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-af568d57** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-9e290ff6** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-0dd412c1** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-e212d7c6** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-031751b5** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-90758de6** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-e15fea3e** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-ce171ab3** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-5575c4d1** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-c31928fd** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-33358461** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-1ee2118d** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-9348a005** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-799fea07** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-1a161276** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-31ca192a** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-79a15275** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-c10a7749** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-d635fcc4** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-330f46a5** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-5dac8b17** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-3cacd4e0** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-915f3df6** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-480f8712** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-51eda882** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-8563c716** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-6abd8d6a** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-733b987f** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-7e6057fa** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-cc81cc8f** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-3b72f035** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-b4a15aa0** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-6fc6de6d** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-c579e9f0** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-acff7dda** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-897788dd** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-0d56f300** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-9c8a8bc0** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-ead978bf** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-fcda1e45** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-277bd03f** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-e2b28a3e** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-41e16ebf** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-14b0b06d** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-169477b4** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-b38e39b7** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-6e306946** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-d8fe3e8b** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-928f07f6** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-971731fb** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-95cc5ad7** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-26c04886** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-7ea8fe95** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-d4bf4408** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-3068edfd** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-b8f2e2de** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-62d55e0c** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-6b36bda6** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-a1bb625d** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-bdbfad88** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-aff5f8b5** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-58f30796** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-bada1f7e** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-f7edc8ed** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-b24754bc** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-6ad199e8** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-cd6d1cbd** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-f815be44** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-b3b56548** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-7f951e55** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-e81590a5** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-7e40e758** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-92213b0b** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-1a88fe3a** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-4e62cb86** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-47d59158** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-cf46ef7c** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-09a85d5e** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-0e92444e** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-066eae1e** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-b2f13ac2** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-f3549b35** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-6d62f81f** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-9757f57e** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-7aa527a8** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-c966bfd3** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-4381f751** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-63143255** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-2c0aa959** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-42d84e37** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-fc8b8220** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-feaf6977** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-9137938b** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-fc00b3a2** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-a861869e** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-7f06ee81** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-23c88a71** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-46f677f7** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-e46397c4** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-47f7b717** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-50adb841** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-5c1aa6db** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-a8c9ba00** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-8368b1a3** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-9e7f6088** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-a85ef27e** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-86e28b38** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-9f8adf88** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-04d3a6a0** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-6b5d06f9** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-37558773** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-50ced74f** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-72d5628b** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-8bbbd539** `https://alfa.siteimprove.com/rules/sia-r80` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-7ae3e782** `https://alfa.siteimprove.com/rules/sia-r80` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-0ce71649** `https://alfa.siteimprove.com/rules/sia-r87` (alfa) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-5a95fd1d** `aria-landmarks` (semantica11y) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-4a82da29** `missing-form-labels` (semantica11y) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-84682558** `missing-form-labels` (semantica11y) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-6a912006** `aria-modal` (semantica11y) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-8df80680** `native-label` (semantica11y) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-58527f30** `native-label` (semantica11y) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-16e574c1** `native-label` (semantica11y) — https://www.rutland.gov.uk/ — last seen 2026-12-28
- **A11Y-b85390cb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-3a69d8f2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-a2d105e4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-430424bb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-50977282** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-843ca59e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-8f681412** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-60b032b6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-f77c9e75** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-e845d301** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-e52fe65c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-30937ebf** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-8448cdc6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-3402910f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-c69a2bfb** `https://alfa.siteimprove.com/rules/sia-r18` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-569770f6** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-21da5398** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-d18cabcd** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-3b2b5c55** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-17ab5a88** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-6a54d1d8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-5692f9fc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-eb98a014** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-5f3abfd9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-87e0793b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-9e141b9e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-449d55f1** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-ed21c38f** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-c17ce67a** `https://alfa.siteimprove.com/rules/sia-r87` (alfa) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-7998d011** `missing-form-labels` (semantica11y) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-a84c8169** `aria-modal` (semantica11y) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-b66ee1d9** `native-label` (semantica11y) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-caa7a7dc** `native-label` (semantica11y) — https://www.surreyheath.gov.uk/ — last seen 2026-12-28
- **A11Y-b3f1e060** `meta-refresh` (axe) — https://www.tipperarycoco.ie/ — last seen 2026-12-28
- **A11Y-997c6529** `meta-refresh` (axe) — https://www.tipperarycoco.ie/ — last seen 2026-12-28
- **A11Y-ebd2779f** `https://alfa.siteimprove.com/rules/sia-r9` (alfa) — https://www.tipperarycoco.ie/ — last seen 2026-12-28
- **A11Y-94aa4b91** `https://alfa.siteimprove.com/rules/sia-r96` (alfa) — https://www.tipperarycoco.ie/ — last seen 2026-12-28
- **A11Y-8d0c0c4e** `aria-landmarks` (semantica11y) — https://www.tipperarycoco.ie/ — last seen 2026-12-28
- **A11Y-e7531a2c** `aria-landmarks` (semantica11y) — https://www.tipperarycoco.ie/ — last seen 2026-12-28
- **A11Y-1f084f95** `missing-key-landmark` (semantica11y) — https://www.tipperarycoco.ie/ — last seen 2026-12-28
- **A11Y-6b19abb8** `landmark-no-duplicate-banner` (axe) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-4af8aeac** `region` (axe) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-268b36ea** `landmark-no-duplicate-banner` (axe) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-c10aac8e** `region` (axe) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-21cdbc10** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-46695b0f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-8be04ee6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-1d3b4893** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-a2c1e751** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-0e5668e1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-c959650e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-cbade413** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-c03b2d47** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-571dd24c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-36bee7ce** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-44e93bff** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-eb41a473** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-cfa77db9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-e0e30894** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-c3a3633a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-47b4081f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-2ef9bd0f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-182060da** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-316c3ee4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-20e48442** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-51373891** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-2785ccfe** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-0e1db4a4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-07046550** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-a8084106** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-e454d7b5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-995e1a79** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-85579f1b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-38371eb4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-65da1029** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-08209db0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-2535e29b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-91e5a188** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-cf34e2ec** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-a3abab9e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-81a21866** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-63031074** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-f18ec354** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-18b1a5c9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-491c3c6b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-97c61502** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-a2d7895d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-ee1baac7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-7c3a96f0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-3ab9a3e3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-6978667d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-cb9ba9c8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-8ed66a55** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-154c5816** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-a7154b8f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-85774c5f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-58a55970** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-6ae62d5e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-73bf7150** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-5456e3b8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-198a26c8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-6ea887fa** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-270fe69a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-ca9d6c2b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-7b363fda** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-af37e850** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-069a12f4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-995aa26f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-45e9911a** `https://alfa.siteimprove.com/rules/sia-r86` (alfa) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-7ca362b5** `missing-form-labels` (semantica11y) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-7f732cea** `missing-form-labels` (semantica11y) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-2214d029** `aria-actions` (semantica11y) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-a7992d1b** `aria-modal` (semantica11y) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-b6326023** `missing-role-action` (semantica11y) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-97841309** `native-label` (semantica11y) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-dda80613** `native-label` (semantica11y) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-cb990550** `native-label` (semantica11y) — https://www.westmorlandandfurness.gov.uk/ — last seen 2026-12-28
- **A11Y-2f3f8138** `color-contrast` (axe) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-888cb21d** `color-contrast` (axe) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-a3fc1dbe** `color-contrast` (axe) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-ddd58dd1** `region` (axe) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-24ea8a3a** `region` (axe) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-ff4691d1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-3291365f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-acc41101** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-4b77538a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-792cca60** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-c9a686ad** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-d0e5037f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-d8b208f6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-fd5dfa8c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-a1717504** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-133e3bb1** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-40130f61** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-cccd35ef** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-d4bd083b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-350ade48** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-d59d320a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-592ff1d5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-80961374** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-bbcdfd9f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-9459e0e4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-e5fed5e4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-fad4806f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-7e2ee0d0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-720ee350** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-4b788f9a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-1c3a660c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-e78219d1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-8242a501** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-b6caf1ef** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-af5f2126** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-d3e38779** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-fe4f6086** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-1cc6646c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-7e081010** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-70a48cc7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-c234818f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-7f4f12eb** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-77303ae5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-31a92394** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-582e2b8d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-5e2d1de7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-6b69712d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-e43a4011** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-3d93f458** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-f46f1b27** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-b72df23a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-5020c507** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-dd2a9bef** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-4b205b11** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-bcae9814** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-572d5440** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-8ef2f603** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-d86ec492** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-08f2044e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-750fec3a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-5447282b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-afab8f75** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-52f664a8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-e3d35ef5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-d4a8a4a1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-e9be8942** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-c4b78cb6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-5054ef1f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-beb38039** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-86d0cf57** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-8a2ae22f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-c0c86e33** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-541ebd33** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-74c34633** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-536a3a4f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-14208b20** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-ef8a509a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-1e812537** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-3d81076b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-5d317dec** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-547674b6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-12d992cc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-2d6406fd** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-c14eac58** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-ee6d6e5c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-205e5680** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-147aedc4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-b886d19c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-5920d99c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-9ee6c85a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-9ff3ae6e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-244be9ca** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-524a998e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-fe757d16** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-29c073e9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-ba5aeaa1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-5721bedf** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-4dbdb083** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-6176b8f5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-5e59fdd0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-ad83b496** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-abb62f32** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-df581d92** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-8f61f387** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-a14bcbf0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-c1ebbef8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-852a1f3b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-7c329332** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-19d530b6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-be530b81** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-32be86a9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-e742f84b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-02f79464** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-248404c3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-d6b3be43** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-4b5ca28f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-1cacd231** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-22378bc7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-04152b0d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-3bba2d14** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-893fc5cd** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-3423c337** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-ed3811ac** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-f39e9986** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-4828d5da** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-531894fa** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-28b4534c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-52f57cbe** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-8122cf2e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-879c13af** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-2ac0bae1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-385a6c57** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-2bef44e4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-b2d6a858** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-9e931438** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-a953cfda** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-fc8d960b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-f6f8dc75** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-dd30b630** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-f6ec943a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-8d12cc86** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-d79a31b0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-3006082c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-64aa3fd1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-d9079ecd** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-abd8a47e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-c70a2314** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-e13c74cb** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-2a00d42e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-ec392437** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-10af4d85** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-3bd2b8f9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-2de355df** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-c6f2e450** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-a6788f73** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-74b08b12** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-72299f2a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-3debcc32** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-c0c94586** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-d55821f4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-946027eb** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-1c4558b7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-475afe7c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-01e18fed** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-af199fb5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-d32677a5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-74dc1cd1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-3e07c4ad** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-3f6a7cf2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-15e2c302** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-b70317f3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-fc5f8c6d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-38619f67** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-8c786d08** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-1eff924c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-cb93f1b3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-472ea5fa** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-ffa04dcb** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-108f8fd9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-ec6c9b36** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-05f7e2aa** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-49d1cc95** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-139f9123** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-8fb14ea4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-348be871** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-6a7996a7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-5f55154a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-dd9d7232** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-213968bd** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-324125a8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-9d61a1f2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-4b25d165** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-f98729df** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-a2b60f95** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-1d33457c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-2aaeb86d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-a2e2f006** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-74707805** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-c9acc5bc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-85eed9b9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-1f9769af** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-e73d5bb5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-ed049513** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-8de3ded7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-1c724e8e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-fcf23dcc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-e6aafbb0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-c5893fa2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-13d84b9e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-79882ebb** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-e4267329** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-d6e092f5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-d44f347f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-f9b269a4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-15351b4a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-811d7a08** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-201b3c0d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-9bdb5461** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-fd70c0b8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-417d142e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-ed3dfb43** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-e259fafa** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-ac479ebe** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-8123a471** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-104a718c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-ab9c46f5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-90fe069d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-594e4115** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-18e816e3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-e268e394** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-d74c6cea** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-551460b4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-9edd5a67** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-1f5e6e03** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-368962c5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-6c9dcc97** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-b4f7daec** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-7514b16f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-39bdc557** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-09f76193** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-b5a9e186** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-04c98f13** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-873eab46** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-fec570c4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-4e75f26f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-54fef511** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-8acdd205** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-d99551a7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-377049e2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-b53642af** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-d4f1ad43** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-e9990fe1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-3ceb6307** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-7aa700cb** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-7b525b84** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-d1806386** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-424ac0f4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-a164db7c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-15cad447** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-3a280a88** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-a74aff9a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-45b51058** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-bf9954d6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-92e40e28** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-98a8c798** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-cabff0dd** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-27fd5918** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-152ac4ea** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-125200eb** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-78a794fa** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-ce1389da** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-3002d441** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-21a29224** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-23450ede** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-be77ff3c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-f7944997** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-91b95276** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-98add339** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-b70a58b0** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-68d86a9b** `https://alfa.siteimprove.com/rules/sia-r87` (alfa) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-7a50e7ce** `aria-landmarks` (semantica11y) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-bd5279a5** `missing-form-labels` (semantica11y) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-db3b2b8d** `missing-form-labels` (semantica11y) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-4cd755e0** `missing-form-labels` (semantica11y) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-0480bc8a** `missing-form-labels` (semantica11y) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-8639cac1** `missing-form-labels` (semantica11y) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-20c614ef** `aria-modal` (semantica11y) — https://www.wirral.gov.uk/ — last seen 2026-12-28
- **A11Y-e0f11f1e** `heading-order` (axe) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-5f15b2dd** `label-content-name-mismatch` (axe) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-477edf22** `region` (axe) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-e26b8c8d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-392203a7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-01cf5078** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-c2847e42** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-588d0569** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-e1518c36** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-c619f9a9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-0c0898bf** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-447b8425** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-4377cd61** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-1d9be610** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-7cd2a318** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-c8a7b7df** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-d98de779** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-f88db001** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-7d344996** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-b896452b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-c3283225** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-41a16491** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-84df5a9d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-9c0cc39f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-38dfde81** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-674aaec2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-78449a06** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-f13e1455** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-59a770b7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-0bbb9f3f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-051e9f19** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-6a4b52f0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-fde75490** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-088a9a17** `https://alfa.siteimprove.com/rules/sia-r18` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-7af72825** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-1c9de0cc** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-6c1e7616** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-95dd6269** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-45cbc7fc** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-4e769ca7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-5aea8a39** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-e22b4e3c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-3c282915** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-21b32f5a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-cec4a4f8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-925d18ae** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-9779000e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-a9486b35** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-0c733cf4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-b84e43c3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-7034ba23** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-8628e2ac** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-965c4570** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-d3676d82** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-a89dce4e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-ff308426** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-20684ff3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-3bd0ec6d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-d643dbd7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-e58a9e50** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-fa9eb3b7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-768d79d9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-467707d6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-6ab0e3d2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-a993c392** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-1ed2b5b4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-0bd59c8b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-a268a594** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-c3c68818** `https://alfa.siteimprove.com/rules/sia-r87` (alfa) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-024b948d** `missing-form-labels` (semantica11y) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-7ace59a3** `heading-hierarchy` (semantica11y) — https://www.wokingham.gov.uk/ — last seen 2026-12-28
- **A11Y-1f3e7126** `landmark-one-main` (axe) — https://southhams.gov.uk/ — last seen 2026-12-28
- **A11Y-a458540f** `region` (axe) — https://southhams.gov.uk/ — last seen 2026-12-28
- **A11Y-244f8898** `region` (axe) — https://southhams.gov.uk/ — last seen 2026-12-28
- **A11Y-72f74c8e** `region` (axe) — https://southhams.gov.uk/ — last seen 2026-12-28
- **A11Y-7047d9a7** `region` (axe) — https://southhams.gov.uk/ — last seen 2026-12-28
- **A11Y-4e1e5907** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://southhams.gov.uk/ — last seen 2026-12-28
- **A11Y-02272fad** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://southhams.gov.uk/ — last seen 2026-12-28
- **A11Y-b1088405** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://southhams.gov.uk/ — last seen 2026-12-28
- **A11Y-b33252db** `https://alfa.siteimprove.com/rules/sia-r87` (alfa) — https://southhams.gov.uk/ — last seen 2026-12-28
- **A11Y-e9ce4248** `missing-key-landmark` (semantica11y) — https://southhams.gov.uk/ — last seen 2026-12-28
- **A11Y-14b36c73** `landmark-one-main` (axe) — https://westdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-bea9c3a2** `region` (axe) — https://westdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-01d08eaa** `region` (axe) — https://westdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-e33a7da5** `region` (axe) — https://westdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-8f5062ef** `region` (axe) — https://westdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-7cc83694** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://westdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-024849f0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://westdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-4dfd371b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://westdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-73209604** `https://alfa.siteimprove.com/rules/sia-r87` (alfa) — https://westdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-22983e36** `missing-key-landmark` (semantica11y) — https://westdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-b6d66864** `region` (axe) — https://www.northdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-535ef918** `region` (axe) — https://www.northdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-e819aa74** `region` (axe) — https://www.northdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-d5ef4fbc** `region` (axe) — https://www.northdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-f02325dd** `region` (axe) — https://www.northdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-801422d0** `region` (axe) — https://www.northdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-2ca80668** `region` (axe) — https://www.northdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-8d0332f2** `region` (axe) — https://www.northdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-a6841884** `region` (axe) — https://www.northdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-94dd9c0a** `https://alfa.siteimprove.com/rules/sia-r1` (alfa) — https://www.northdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-f5dc5045** `https://alfa.siteimprove.com/rules/sia-r59` (alfa) — https://www.northdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-7f3f95df** `https://alfa.siteimprove.com/rules/sia-r87` (alfa) — https://www.northdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-76ec3470** `aria-actions` (semantica11y) — https://www.northdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-bf155d95** `aria-modal` (semantica11y) — https://www.northdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-df981963** `missing-role-action` (semantica11y) — https://www.northdevon.gov.uk/ — last seen 2026-12-28
- **A11Y-f3b0a4b9** `html-has-lang` (axe) — https://www.southkesteven.gov.uk/ — last seen 2026-12-28
- **A11Y-99b5f97f** `landmark-one-main` (axe) — https://www.southkesteven.gov.uk/ — last seen 2026-12-28
- **A11Y-f9079be7** `region` (axe) — https://www.southkesteven.gov.uk/ — last seen 2026-12-28
- **A11Y-f57b07dd** `region` (axe) — https://www.southkesteven.gov.uk/ — last seen 2026-12-28
- **A11Y-e2644d7b** `region` (axe) — https://www.southkesteven.gov.uk/ — last seen 2026-12-28
- **A11Y-b1aac09f** `https://alfa.siteimprove.com/rules/sia-r4` (alfa) — https://www.southkesteven.gov.uk/ — last seen 2026-12-28
- **A11Y-151d2c4f** `https://alfa.siteimprove.com/rules/sia-r79` (alfa) — https://www.southkesteven.gov.uk/ — last seen 2026-12-28
- **A11Y-5f786130** `https://alfa.siteimprove.com/rules/sia-r87` (alfa) — https://www.southkesteven.gov.uk/ — last seen 2026-12-28
- **A11Y-b9ad7e5b** `missing-key-landmark` (semantica11y) — https://www.southkesteven.gov.uk/ — last seen 2026-12-28
- **A11Y-e85e2926** `aria-dialog-name` (axe) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-4f2eb679** `color-contrast` (axe) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-3650c154** `meta-viewport-large` (axe) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-7a74dc00** `region` (axe) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-10f9c9f1** `region` (axe) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-90164659** `region` (axe) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-413fd04d** `region` (axe) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-aff5cdc9** `region` (axe) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-be53a54c** `region` (axe) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-3508d3b5** `https://alfa.siteimprove.com/rules/sia-r18` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-5b9956bd** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-b73c1d8e** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-12900894** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-12edf275** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-2f9281f8** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-0f561409** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-48f0a9df** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-ad65c3e4** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-bce20e85** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-3a085b7a** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-f93f6ed6** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-8e600a6a** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-ffd2aebc** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-442d526c** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-b8489360** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-87390dc0** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-6e0712de** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-772ca4c1** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-16c77a51** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-bc062c61** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-090b1151** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-b84f9261** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-ca87dcb4** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-303e8e25** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-1a10ed8d** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-df8dfafd** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-7b0314fc** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-48ea3a55** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-7ad7b4f2** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-6bba906d** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-bc18bb19** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-9b036faa** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-4c1819d1** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-90fa9ad7** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-7abcf3fe** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-2ffc6cee** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-4468f640** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-890fcafc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-24e0a999** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-e98c7db4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-562d240f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-7f221496** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-b9317e0e** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-10df4118** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-2452d7c2** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-964f146c** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-0896ffac** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-a1bb133d** `aria-landmarks` (semantica11y) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-985453fd** `aria-landmarks` (semantica11y) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-8fb1c362** `missing-form-labels` (semantica11y) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-838d8425** `missing-form-labels` (semantica11y) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-d77d7e16** `missing-form-labels` (semantica11y) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-65f30659** `missing-form-labels` (semantica11y) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-fc63777a** `missing-form-labels` (semantica11y) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-dea730f9** `missing-form-labels` (semantica11y) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-2c7a37a1** `missing-form-labels` (semantica11y) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-08bc66c2** `aria-modal` (semantica11y) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-27cdd842** `missing-role-action` (semantica11y) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-da732ab6** `missing-role-action` (semantica11y) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-60dfc1b1** `missing-role-action` (semantica11y) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-7dec42ce** `missing-role-action` (semantica11y) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-43cd1014** `missing-role-action` (semantica11y) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-1d942dd9** `native-label` (semantica11y) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-d43f7705** `native-label` (semantica11y) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-603c8a4c** `native-label` (semantica11y) — https://www.sstaffs.gov.uk/ — last seen 2026-12-28
- **A11Y-d9d09f2e** `empty-heading` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-b6b2e9b1** `label-content-name-mismatch` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-2cf7216b** `label-content-name-mismatch` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-2e900bd0** `label-content-name-mismatch` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-dfbb3aac** `label-content-name-mismatch` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-00d8c449** `landmark-no-duplicate-contentinfo` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-883a185d** `link-name` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-88f3951f** `link-name` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-4168ec65** `link-name` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-e5d5720e** `link-name` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-e75fd904** `link-name` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-32ff2118** `region` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-83c601c3** `region` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-9297f846** `region` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-f9bcfe5f** `region` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-fe7212b3** `region` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-44274cd7** `region` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-86ba534b** `region` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-67d7bda9** `role-img-alt` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-d3f3c83a** `role-img-alt` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-2dcb206e** `role-img-alt` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-f4f43692** `role-img-alt` (axe) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-68fbbba3** `https://alfa.siteimprove.com/rules/sia-r11` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-14443306** `https://alfa.siteimprove.com/rules/sia-r11` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-5e7a4b60** `https://alfa.siteimprove.com/rules/sia-r11` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-64117cc4** `https://alfa.siteimprove.com/rules/sia-r11` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-18760bda** `https://alfa.siteimprove.com/rules/sia-r11` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-378b618c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-ef1e03ac** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-18711153** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-e2b78030** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-b8b0e254** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-b5b1e9ab** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-4bc91aac** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-cd35c16c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-dc6d5f64** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-37f772fc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-c0034b3d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-ef3163ef** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-b7ef3abc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-f3b68d2a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-6c5ec345** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-6c2edc1a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-6fe5e901** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-a29f1a23** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-25c1ec1d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-9ba79143** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-20584446** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-61d3dc13** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-fcf4e590** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-4c90a151** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-60834700** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-774f30f1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-f19d9029** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-60bd1553** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-1a29dedc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-1e2a804b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-6af78d33** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-4523b1a6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-2723724f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-6716c2f9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-14d5b6b6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-28b0d38b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-d68bbef7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-34166972** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-cb0dd0c2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-7f7ad879** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-f2c677ba** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-721b485a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-8117d2f3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-327d6c00** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-cdee3daf** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-d1320873** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-81604134** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-39cdb6fb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-0f7571f0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-3dbbf2d8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-f36ba286** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-6ada259b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-75a3c4db** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-0fbdf62f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-2ec1d824** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-b8e47eb5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-c73574cd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-b06081b0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-558855a4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-e6ab4688** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-37987831** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-68ffcfcb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-67902e2c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-c2323a81** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-783e4a35** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-a1dfd2c9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-ad62f4b2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-bc1759cc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-b42bcfc4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-eea32656** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-b94e4d3f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-6ba79560** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-2c019cef** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-3245c3ef** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-422555bd** `https://alfa.siteimprove.com/rules/sia-r14` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-c70bda6d** `https://alfa.siteimprove.com/rules/sia-r14` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-e6581b42** `https://alfa.siteimprove.com/rules/sia-r14` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-851cd157** `https://alfa.siteimprove.com/rules/sia-r14` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-b97f7bf0** `https://alfa.siteimprove.com/rules/sia-r2` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-f7d6d309** `https://alfa.siteimprove.com/rules/sia-r2` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-39209de4** `https://alfa.siteimprove.com/rules/sia-r2` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-fc9b102b** `https://alfa.siteimprove.com/rules/sia-r2` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-5c4c862d** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-e71d6806** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-4e5af135** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-ccab36c2** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-889acdba** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-64efc8d2** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-a08bae68** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-8f46d92e** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-32c06ca6** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-c4b9e938** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-842e6ae6** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-c7a4882f** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-45352676** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-5cc89c4e** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-c3b0f7d7** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-f7deee91** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-e9c15a9c** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-2e47c0f0** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-f51becfe** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-6db10d7e** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-4f05f890** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-5a4f8a58** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-c314d78a** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-c8cc26ac** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-b36f32a9** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-c7dbe57c** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-7c7389b4** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-83aca136** `https://alfa.siteimprove.com/rules/sia-r64` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-98805d0a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-641b42c3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-a2860aa5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-e89b42cf** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-80dbd1e6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-ef6066df** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-9590b4f3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-60e7cb32** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-c8cd4142** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-4bcf9a9a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-2acc0dcc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-2b58bc6e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-2bca8da3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-fd869564** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-07d1220f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-ab645fcf** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-55c6267a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-d59b68b9** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-d10b18f7** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-f65c2773** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-a197a883** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-178e7644** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-c429dd7a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-b1964017** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-7b6633bd** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-de6cee7d** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-9921fb51** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-106b915e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-90f22f91** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-a292b0fd** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-d383ac55** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-ac2ebdf3** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-19cab188** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-0a027676** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-ffb140df** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-9227532d** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-7f97e828** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-dd34d129** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-a50d9171** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-2daf6aa8** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-4bf2c555** `aria-landmarks` (semantica11y) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-dad35f21** `missing-form-labels` (semantica11y) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-ad0578e6** `missing-form-labels` (semantica11y) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-206ff224** `missing-form-labels` (semantica11y) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-4d54d820** `missing-form-labels` (semantica11y) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-4de1a349** `aria-actions` (semantica11y) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-cba976a5** `native-label` (semantica11y) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-4f497082** `native-label` (semantica11y) — https://www.knowsley.gov.uk/ — last seen 2026-12-28
- **A11Y-9bc0453a** `aria-allowed-role` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-377625b2** `color-contrast` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-13ace535** `frame-title` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-d6856cb0** `label-content-name-mismatch` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-18ded3f1** `region` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-cb1f13a1** `region` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-ef48bce9** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-f3c58df9** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-fdd4a753** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-fbb60fca** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-d9329025** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-daf97e33** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-cef05ac4** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-b92ed855** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-3bf411ab** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-7373ad71** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-9a6a6aa2** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-abab6b4c** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-e36753ae** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-0ceaa35a** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-5bd38e71** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-5c5d6bec** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-aa380b70** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-e421741f** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-48e02b4a** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-93f0f8fe** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-148a21db** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-d9f68fc0** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-b5709b01** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-249bfdaa** `svg-img-alt` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-216683e5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-51eaf182** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-967f3019** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-a49767e0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-53316607** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-23f5b78d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-77266bf9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-57a9c050** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-f193102a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-8d2bd719** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-354ff207** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-3bfa6c2c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-db023509** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-16806c91** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-56ddffd4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-ae87e320** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-558cc622** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-09ffe441** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-0c59a6d5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-535385f0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-f7e02d2a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-73976ff5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-aee1ed9a** `https://alfa.siteimprove.com/rules/sia-r18` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-0387b52a** `https://alfa.siteimprove.com/rules/sia-r40` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-ef716bcc** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-116ef40a** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-0751793a** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-d42b10bd** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-edc9a963** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-4da0a0c3** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-594b59cd** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-9efa3017** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-f1281aae** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-828abceb** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-39a41814** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-d408309f** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-39f9c228** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-c9cfcf6e** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-22c80182** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-1fc53999** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-4b1fb202** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-8cb27177** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-618d4414** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-127d9d3e** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-b87f6e9f** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-7939219c** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-a786d99d** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-83ed5258** `https://alfa.siteimprove.com/rules/sia-r43` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-5799edfc** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-a979e4ac** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-2d454b97** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-e271870e** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-9321831a** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-baf60374** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-60ebc66b** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-b254dc54** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-0d77df97** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-8466cdba** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-2182cf1e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-ba708bbc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-955dbc50** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-e768a0e3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-d917fd7b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-d36863cf** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-b14c9b31** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-19c8c02e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-71b50e26** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-9e4eb4ba** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-c53875b0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-dabc6703** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-f2563325** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-0d369a59** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-dae48217** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-0c0f0c5a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-2b147226** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-33393461** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-37aecf94** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-6f84c26f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-f5aa7636** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-78d22d23** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-20768b4d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-88dbbaf7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-47bcb664** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-daadfea3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-ca12bdc0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-1f4aa9b0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-678cf36f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-7ba463af** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-fe6aa541** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-fe00009b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-b606de3b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-75ec350b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-917ab4ed** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-b972d247** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-00aa92fc** `https://alfa.siteimprove.com/rules/sia-r87` (alfa) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-7ad5e1df** `aria-landmarks` (semantica11y) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-3f4667fd** `missing-form-labels` (semantica11y) — https://new.calderdale.gov.uk/ — last seen 2026-12-28
- **A11Y-050523b9** `landmark-banner-is-top-level` (axe) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-257a2c63** `landmark-banner-is-top-level` (axe) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-e8617706** `landmark-banner-is-top-level` (axe) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-c23b3739** `landmark-banner-is-top-level` (axe) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-f8b8a26b** `landmark-banner-is-top-level` (axe) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-08a42585** `landmark-banner-is-top-level` (axe) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-5dd69363** `landmark-no-duplicate-banner` (axe) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-ddb5af23** `landmark-unique` (axe) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-3a9cf725** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-99b18027** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-ad0f01f9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-00bafa19** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-7bf03b86** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-d7669f15** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-13d5e990** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-bc604cff** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-58bfaa2a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-9b271f92** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-805340af** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-b0780787** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-aed51bc7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-3ccc95b5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-56a3c593** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-f07746cd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-2d932816** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-153ac3d1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-02400856** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-cd2cbd91** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-7ffcd7c8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-72ab261e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-65a85a45** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-1ade4c7d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-41190f26** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-532a3c05** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-56523694** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-bd6e72e1** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-7a8cb99c** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-04ba1b0c** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-ea413b99** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-03983de5** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-cd4b189b** `aria-landmarks` (semantica11y) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-4c871b5b** `aria-landmarks` (semantica11y) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-a2e4b210** `aria-landmarks` (semantica11y) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-6233eafb** `aria-landmarks` (semantica11y) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-896b5bd9** `aria-landmarks` (semantica11y) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-41c85cf3** `aria-landmarks` (semantica11y) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-4ad0841f** `aria-landmarks` (semantica11y) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-2f05b2d7** `aria-landmarks` (semantica11y) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-8384fb0f** `aria-landmarks` (semantica11y) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-a8978605** `aria-landmarks` (semantica11y) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-1415470f** `missing-form-labels` (semantica11y) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-73c9f897** `missing-form-labels` (semantica11y) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-2dc5ef19** `missing-form-labels` (semantica11y) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-4f667c42** `native-label` (semantica11y) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-000187ad** `aria-allowed-role` (axe) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-23a2c452** `aria-dialog-name` (axe) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-f0b54a66** `heading-order` (axe) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-b01f3262** `region` (axe) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-2447cbf8** `region` (axe) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-88ba4621** `region` (axe) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-075027fa** `region` (axe) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-43142a25** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-c6da84f5** `https://alfa.siteimprove.com/rules/sia-r18` (alfa) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-1599225a** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-6c923a83** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-ab88209e** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-fd00ea71** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-b0d3ce40** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-9becec78** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-92a8b074** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-65960694** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-a3df94b3** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-4e5d1b73** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-638b8a3a** `aria-landmarks` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-5f39d812** `missing-form-labels` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-c07e53a4** `missing-form-labels` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-2b056029** `missing-form-labels` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-0f98fdaf** `heading-hierarchy` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-c24e9203** `aria-actions` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-730ede4f** `aria-modal` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-76f79601** `aria-structure` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-655bf405** `aria-structure` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-9cbf9e36** `aria-structure` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-3a25ffed** `aria-structure` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-bc66e242** `aria-structure` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-354c3ba1** `aria-structure` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-5a5c8347** `aria-structure` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-51c98f46** `aria-structure` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-8c61ad5c** `aria-structure` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-fd2b6b7c** `aria-structure` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-c1f6768e** `missing-role-action` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-e801656a** `missing-role-action` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-470a3f8e** `native-label` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-bb5e8afd** `native-label` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-9483a23c** `native-label` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-abf08407** `native-label` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-56a152ae** `native-label` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-112be3c0** `native-label` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-dbe1557a** `native-label` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-d9dd0cc8** `native-label` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-af45def7** `native-label` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-3be8e1fb** `native-label` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-f40b91fb** `native-label` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-db993c1c** `native-label` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-28
- **A11Y-ba1174e2** `html-has-lang` (axe) — https://www.lbbd.gov.uk/ — last seen 2026-12-28
- **A11Y-2903f974** `landmark-one-main` (axe) — https://www.lbbd.gov.uk/ — last seen 2026-12-28
- **A11Y-22ab18ff** `region` (axe) — https://www.lbbd.gov.uk/ — last seen 2026-12-28
- **A11Y-b00f20c9** `https://alfa.siteimprove.com/rules/sia-r4` (alfa) — https://www.lbbd.gov.uk/ — last seen 2026-12-28
- **A11Y-7212fb7e** `https://alfa.siteimprove.com/rules/sia-r70` (alfa) — https://www.lbbd.gov.uk/ — last seen 2026-12-28
- **A11Y-e6bf6980** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.lbbd.gov.uk/ — last seen 2026-12-28
- **A11Y-c8047387** `https://alfa.siteimprove.com/rules/sia-r87` (alfa) — https://www.lbbd.gov.uk/ — last seen 2026-12-28
- **A11Y-69a8fc3e** `missing-key-landmark` (semantica11y) — https://www.lbbd.gov.uk/ — last seen 2026-12-28
- **A11Y-8c7208bf** `meta-refresh` (axe) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-fbe5eeec** `meta-refresh` (axe) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-588f216f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-0969ce37** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-d0bfec0f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-81d035ba** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-0606c261** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-3e762454** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-76eb55ed** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-78e93985** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-47bcba04** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-776071c8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-cf8a02b8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-cb088d8d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-d0449598** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-714a40e6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-3e09acbf** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-45170df3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-79bebeda** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-fefa5096** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-a1d180bc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-ab42e625** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-33c93277** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-6d20f508** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-2aee9e71** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-c1821780** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-70ee791e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-c7d9ed64** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-5e4c4162** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-74f8e3d0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-96cdfecb** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-d0a12db0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-bee8e180** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-d0855006** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-c0aa445a** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-4f9ac1a5** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-25b7bbfd** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-472f879e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-7efe280b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-ee125823** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-5a939f2c** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-832ce198** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-f9f2e617** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-232cec99** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-f6aa9256** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-96a6669a** `aria-landmarks` (semantica11y) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-ff5d1941** `aria-landmarks` (semantica11y) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-b9cdf867** `missing-key-landmark` (semantica11y) — https://www.rbkc.gov.uk/ — last seen 2026-12-28
- **A11Y-03ad9e5e** `aria-allowed-role` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-8226966a** `aria-allowed-role` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-3ba15488** `aria-allowed-role` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-19e546eb** `aria-required-children` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-44ff28ec** `aria-required-parent` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-1e4a57f5** `aria-required-parent` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-f2cda396** `button-name` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-dfa6d3ea** `button-name` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-bef8dc99** `button-name` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-d74dfc31** `button-name` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-d52d114d** `button-name` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-cd559a57** `button-name` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-1688d2ed** `button-name` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-9da36de0** `color-contrast` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-b037bb42** `color-contrast` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-8e934d2d** `color-contrast` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-49a26baf** `list` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-93ccfea6** `list` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-12968936** `region` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-501a696c** `region` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-b1f9d0da** `region` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-905500c5** `region` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-b7d8d63e** `region` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-42451336** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-91c07a51** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-062018ed** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-ba6b2173** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-f2bf189d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-91046e66** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-f4f345d7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-1bf179b7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-e93300b1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-2c421eee** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-cac5ee03** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-499fec5c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-93f8cb85** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-7ae26928** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-f6e44b3a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-0d4c7215** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-d40b85fc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-f32b65e4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-b970decb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-6548a329** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-9c08c95e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-e482b943** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-e60c8de8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-292fe11a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-72e889d4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-a6a16c5c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-b56856d9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-a589ba64** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-f666be4e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-48595b45** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-b5bdf05c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-fcbe64e6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-fa919218** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-c1bf69ab** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-9c76a80a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-252e048d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-def7eb0f** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-09ca3bb4** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-ee09d6e1** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-587406fe** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-aba1c4de** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-9b2fdbfa** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-d6834241** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-5140787c** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-7e7daa7a** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-62f256ae** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-f6c29f9f** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-390603a7** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-c6ad1418** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-e617fad2** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-47289190** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-e4fbd1df** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-2ff373d6** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-abc6b1bd** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-43266dbf** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-f944846e** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-ae70e6e9** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-ff5d245a** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-c75ae2bc** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-ee37c722** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-4bf628fd** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-5dad0d3d** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-65babd9a** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-9978ef4d** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-000a174b** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-b7af8154** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-a0d25365** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-3e31dda5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-ed60d64d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-3286ea65** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-2f5f3144** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-b469d925** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-9d7cdf99** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-5ac4db7f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-a8d78343** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-295dbee5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-07dfd0b3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-b6e8114e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-b1ad6306** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-2edd515c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-36cc2825** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-563f17dc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-5ee371da** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-95c2ce0e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-5e95ef52** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-620a5628** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-26f9148c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-15bb97d4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-0ddaf780** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-972b3f88** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-12649602** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-6a617cf4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-6c0d5a74** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-45ba5a29** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-519653d5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-86d4c6f9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-23d6d819** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-8e370b87** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-cd041ff4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-ccf14534** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-a1fe731b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-02dbf249** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-d782c60b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-1998639a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-cc208b6d** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-71fadb6e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-c5efec3a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-2327f9fb** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-d56082d2** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-1fa82800** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-5097ff2d** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-6102040e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-ca8845c1** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-57e8576f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-cba20981** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-ebaf9dc1** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-e19d2ac8** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-4c8de5d4** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-ea30dfbe** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-30bf1f60** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-2eb6432c** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-22485ea0** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-64f419a9** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-16607fda** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-148473ce** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-fa7064e3** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-14adedce** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-21105d19** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-d5fcc3fc** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-527401d3** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-44027a77** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-796a40eb** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-133f6c19** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-4db875a5** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-40b5a8be** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-99d3805b** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-2cbeb45f** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-6438433f** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-b1b5b5c8** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-e4c2a65e** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-33e4e17d** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-e9ace0ce** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-8009cbf7** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-4ebe9af5** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-0964626d** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-5f57e94d** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-a05a728e** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-935d0fb9** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-2b3aed55** `missing-form-labels` (semantica11y) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-60514d11** `aria-modal` (semantica11y) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-d3614ccc** `aria-structure` (semantica11y) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-fdfffba8** `aria-structure` (semantica11y) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-341d1334** `aria-structure` (semantica11y) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-df977ef6** `aria-structure` (semantica11y) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-a1a2ed4d** `missing-role-action` (semantica11y) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-92a91d0a** `missing-role-action` (semantica11y) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-f76baef3** `native-label` (semantica11y) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-f31370d8** `native-label` (semantica11y) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-e5f0bda8** `native-label` (semantica11y) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-f19e2fea** `native-label` (semantica11y) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-28
- **A11Y-52a63306** `html-has-lang` (axe) — https://www.redcar-cleveland.gov.uk/ — last seen 2026-12-28
- **A11Y-8c38ca02** `landmark-one-main` (axe) — https://www.redcar-cleveland.gov.uk/ — last seen 2026-12-28
- **A11Y-f28d5ac6** `region` (axe) — https://www.redcar-cleveland.gov.uk/ — last seen 2026-12-28
- **A11Y-0186ca2b** `https://alfa.siteimprove.com/rules/sia-r4` (alfa) — https://www.redcar-cleveland.gov.uk/ — last seen 2026-12-28
- **A11Y-daa656be** `https://alfa.siteimprove.com/rules/sia-r70` (alfa) — https://www.redcar-cleveland.gov.uk/ — last seen 2026-12-28
- **A11Y-d5c8046e** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.redcar-cleveland.gov.uk/ — last seen 2026-12-28
- **A11Y-79cf3034** `https://alfa.siteimprove.com/rules/sia-r87` (alfa) — https://www.redcar-cleveland.gov.uk/ — last seen 2026-12-28
- **A11Y-64b3eb8e** `missing-key-landmark` (semantica11y) — https://www.redcar-cleveland.gov.uk/ — last seen 2026-12-28
- **A11Y-85e8e3cc** `label-content-name-mismatch` (axe) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-5edb42b5** `region` (axe) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-87960b22** `region` (axe) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-533c5abc** `region` (axe) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-189039ff** `region` (axe) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-478b9459** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-c6a89677** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-d9d81ab6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-b955405b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-fbb2ca92** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-6cdf2c59** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-be47395c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-e66f3ab4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-f14e82bb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-b1a1afae** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-163bb914** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-c72bc558** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-cf9a3d19** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-5fef9daa** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-e1bb358e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-2ddad3fc** `https://alfa.siteimprove.com/rules/sia-r14` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-285588f8** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-29897115** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-d2c9fcab** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-5989cca3** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-f377a5fb** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-2960ad74** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-6b2742dc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-0a327391** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-cc068dd1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-bb065144** `aria-landmarks` (semantica11y) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-9f1a6af6** `missing-form-labels` (semantica11y) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-5cf97ff7** `aria-modal` (semantica11y) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-9ef834a9** `native-label` (semantica11y) — https://www.sheffield.gov.uk/ — last seen 2026-12-28
- **A11Y-8a6022f8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-82731f06** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-f583d946** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-0e7645ea** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-a36de329** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-f64919a8** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-0cbe4458** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-9e900490** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-09e8e4fa** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-4a29b6cf** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-c15c7bfc** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-2e4181c4** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-dea37ad4** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-9addd06a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-7fe49e9b** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-af730a71** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-75c31248** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-750cbdd5** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-16825459** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-2004f884** `https://alfa.siteimprove.com/rules/sia-r87` (alfa) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-a459035c** `aria-landmarks` (semantica11y) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-9901a569** `missing-form-labels` (semantica11y) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-3be8e509** `aria-modal` (semantica11y) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-df77b789** `native-label` (semantica11y) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-c4a5700c** `native-label` (semantica11y) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-a0b63593** `native-label` (semantica11y) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-28
- **A11Y-49352bf4** `tabindex` (axe) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-a1425327** `tabindex` (axe) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-c2cf818b** `tabindex` (axe) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-3bab84ce** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-a5fa0beb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-4661d9d9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-d8d31f6c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-0969b28e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-229fd70a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-6fcf06f1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-944ed0e6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-e4bab08e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-d9c2acf0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-b1425877** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-8fb22b7c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-b69cdaef** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-1c526c79** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-86f64d14** `missing-form-labels` (semantica11y) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-7ac1d1f8** `aria-actions` (semantica11y) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-361bfa9b** `aria-actions` (semantica11y) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-7fb0dcd8** `aria-actions` (semantica11y) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-c3afae78** `aria-actions` (semantica11y) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-32769597** `aria-modal` (semantica11y) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-3a5962ba** `aria-structure` (semantica11y) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-c66c4406** `missing-role-action` (semantica11y) — https://www.bracknell-forest.gov.uk/ — last seen 2026-12-28
- **A11Y-84e9d48e** `label-content-name-mismatch` (axe) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-2bbb884d** `label-content-name-mismatch` (axe) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-a2883764** `landmark-no-duplicate-contentinfo` (axe) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-8cf3e102** `landmark-unique` (axe) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-fc0284ec** `region` (axe) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-7d1e6356** `region` (axe) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-e021e0f8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-5a5a13f1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-5fc72844** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-ba9e3097** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-ae7078e4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-e9ba5af3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-f8601b74** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-22e5d70f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-d6ad83ad** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-99ba375e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-049c203b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-38f99d08** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-efcbd751** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-f1a2a248** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-1fef101b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-e2bedb87** `https://alfa.siteimprove.com/rules/sia-r14` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-12f8f979** `https://alfa.siteimprove.com/rules/sia-r14` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-c9b5986b** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-33d0a8cb** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-643701d1** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-3eb16d67** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-e8d86202** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-960b9971** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-83905792** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-b99bae11** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-62666732** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-2e621937** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-59e747ec** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-b001b686** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-329eb82e** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-99f77129** `aria-landmarks` (semantica11y) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-d21a2850** `aria-landmarks` (semantica11y) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-9ae837e8** `missing-form-labels` (semantica11y) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-d0499ebf** `missing-form-labels` (semantica11y) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-eb38946c** `missing-form-labels` (semantica11y) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-7626f4ab** `native-label` (semantica11y) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-65787f1c** `native-label` (semantica11y) — https://www.croydon.gov.uk/ — last seen 2026-12-28
- **A11Y-129a5fbe** `label-content-name-mismatch` (axe) — https://www.walthamforest.gov.uk/ — last seen 2026-12-28
- **A11Y-2395d282** `region` (axe) — https://www.walthamforest.gov.uk/ — last seen 2026-12-28
- **A11Y-c9be4f6f** `https://alfa.siteimprove.com/rules/sia-r14` (alfa) — https://www.walthamforest.gov.uk/ — last seen 2026-12-28
- **A11Y-8360b661** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.walthamforest.gov.uk/ — last seen 2026-12-28
- **A11Y-15440dd7** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.walthamforest.gov.uk/ — last seen 2026-12-28
- **A11Y-dc7a00b7** `native-label` (semantica11y) — https://www.walthamforest.gov.uk/ — last seen 2026-12-28
- **A11Y-42ffcc2c** `label-content-name-mismatch` (axe) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-f6fe31ac** `region` (axe) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-51bc665a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-cfd62164** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-d1bb9a83** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-31d1ad2f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-5d45c9cd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-be64c6e3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-49bb487b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-26ed852e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-e9e55561** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-a3472805** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-29018de5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-225876bf** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-e11c81f1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-396a153e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-de123096** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-cef0278b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-c28fe7ec** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-6a6402c9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-b8439559** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-f4b16092** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-27a27ea3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-abc5569c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-ed3f1f8e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-f1748ca3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-290d3ca4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-11538315** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-88857bb9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-8e01dfd3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-05b23c66** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-f67f4f12** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-6a42c151** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-3602cec6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-01e775e7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-20425aa5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-6091ec7d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-e62b11e1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-6cdf3855** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-71e416e0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-4e1f5095** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-90e78178** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-b268e708** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-5033e7d4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-c4a9e3b5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-46ee03d1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-8c74c559** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-934e906d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-088035ea** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-20326cb8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-367cce30** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-a6f8ce4b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-39f1bf52** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-5a82f0e8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-339e73dd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-8a0b3010** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-c5df42c7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-a04a2d89** `https://alfa.siteimprove.com/rules/sia-r14` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-3e503170** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-e7505e0a** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-1b55dbba** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-97277af4** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-428b7286** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-77558cdd** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-d5047ac6** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-811b916a** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-5e15df5d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-6ddb075b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-12278181** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-c24d2523** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-9dcaf366** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-02ae9dcf** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-bf8ee03e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-822e14d0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-07bcaa7d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-6e7e48d6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-56f5738a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-215e22a0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-8eb9dad3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-c13352c4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-c41cb54a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-9dd543e0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-361dddc5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-daab019f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-62b76fe4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-a23f5ea8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-b61440b6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-a61ebb68** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-a438d6d7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-4ff80c00** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-be4df446** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-5605efee** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-e9f4a65c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-75fdee84** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-e4789513** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-53cd3860** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-eac40fbc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-c67a83a6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-4a3668b4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-35908942** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-f9e4989d** `https://alfa.siteimprove.com/rules/sia-r87` (alfa) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-4b201ee0** `aria-actions` (semantica11y) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-9f2fbff2** `aria-actions` (semantica11y) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-415d4ff7** `native-label` (semantica11y) — https://www.westminster.gov.uk/ — last seen 2026-12-28
- **A11Y-fe7d4a80** `label-content-name-mismatch` (axe) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-7c42d1c5** `region` (axe) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-be01bf96** `region` (axe) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-b4a18fb0** `region` (axe) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-a3e8dad0** `region` (axe) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-70735380** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-62072446** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-6323f929** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-64163c4f** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-6979a006** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-442d3be5** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-df9a9271** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-98e0bbb4** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-b24a10c3** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-3d6d5f47** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-4baadcce** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-095525fe** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-a9bc6668** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-f8384c50** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-149052cf** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-827faf44** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-baa953f8** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-02fc786a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-679f7b92** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-91700b40** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-7f876ab8** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-55a28496** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-af8d4704** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-9f457fae** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-3c09176c** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-f399e4cb** `missing-form-labels` (semantica11y) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-64797c51** `native-label` (semantica11y) — https://www.westnorthants.gov.uk/ — last seen 2026-12-28
- **A11Y-daaf041b** `color-contrast` (axe) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-28
- **A11Y-36e6c578** `document-title` (axe) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-28
- **A11Y-8a07c94e** `frame-title` (axe) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-28
- **A11Y-13b87c39** `html-has-lang` (axe) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-28
- **A11Y-15feaf6a** `landmark-one-main` (axe) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-28
- **A11Y-e150acd4** `landmark-one-main` (axe) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-28
- **A11Y-20fcda5c** `page-has-heading-one` (axe) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-28
- **A11Y-658f8a29** `page-has-heading-one` (axe) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-28
- **A11Y-590e3c05** `region` (axe) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-28
- **A11Y-9d8c0c43** `https://alfa.siteimprove.com/rules/sia-r1` (alfa) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-28
- **A11Y-a70f77a6** `https://alfa.siteimprove.com/rules/sia-r13` (alfa) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-28
- **A11Y-4f46426a** `https://alfa.siteimprove.com/rules/sia-r4` (alfa) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-28
- **A11Y-5a55d541** `https://alfa.siteimprove.com/rules/sia-r59` (alfa) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-28
- **A11Y-4bdd3d9a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-28
- **A11Y-38e71817** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-28
- **A11Y-f2e9ea06** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-28
- **A11Y-ad2660df** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-28
- **A11Y-9722c8b3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-28
- **A11Y-a917f92f** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-28
- **A11Y-32f5f31a** `heading-hierarchy` (semantica11y) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-28
- **A11Y-c8ee314d** `missing-key-landmark` (semantica11y) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-28
- **A11Y-4fcdbcd9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-c9a72689** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-9818ebb4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-c1ca8a0b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-bb35ed00** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-52f3a7c1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-6e10d7c0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-d6c43300** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-7c1abd9a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-3bf3abde** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-e225afc7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-25c50695** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-3417d605** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-25e37b8b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-7249128f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-db425526** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-70334373** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-6e384573** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-cd828615** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-5652c03c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-bd3d1542** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-73f6d8e6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-4b97ccbf** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-52acc78a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-c8657174** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-13ccaf5b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-e17c8702** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-72ddd354** `aria-landmarks` (semantica11y) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-ec3d6b77** `aria-landmarks` (semantica11y) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-7e69e2be** `aria-actions` (semantica11y) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-13841e36** `aria-modal` (semantica11y) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-ca882576** `aria-modal` (semantica11y) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-ea13b2d3** `missing-role-action` (semantica11y) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-359f9672** `native-label` (semantica11y) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-b5cdefdb** `native-label` (semantica11y) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-ff70e264** `native-label` (semantica11y) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-a67577ea** `native-label` (semantica11y) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-c23ad7e3** `native-label` (semantica11y) — https://www.lambeth.gov.uk/ — last seen 2026-12-28
- **A11Y-76e4c4bb** `native-label` (semantica11y) — https://www.lambeth.gov.uk/ — last seen 2026-12-28

## 📝 Duplicate Page Titles

Pages should have a descriptive, unique `<title>` so users can tell them apart in browser tabs, history, and bookmarks ([WCAG 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)).

- **"ERROR: The request could not be satisfied"** — 5 pages:
  - https://www.erewash.gov.uk/
  - https://www.northtyneside.gov.uk/
  - https://www.londoncouncils.gov.uk/
  - https://www.royalgreenwich.gov.uk/
  - https://www.hart.gov.uk/
- **"403 Forbidden"** — 2 pages:
  - https://www.woking.gov.uk/
  - https://www.eastcambs.gov.uk/
- **"Just a moment..."** — 2 pages:
  - https://www.dumfriesandgalloway.gov.uk/
  - https://www.newport.gov.uk/

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | ALFA Errors | Total Unique | Page Title |
|---|---:|---:|---:|---|
| [View Page](https://www.leeds.gov.uk/) | 0 | 163 | **163** | Welcome to Leeds \| Leeds.gov.uk |
| [View Page](https://www.gedling.gov.uk/) | 3 | 110 | **113** | Welcome to Gedling \| Gedling Borough Council |
| [View Page](https://www.southwark.gov.uk/) | 4 | 109 | **113** | Hello, welcome to Southwark \| Southwark Council |
| [View Page](https://www.clarecoco.ie/) | 7 | 105 | **112** | Homepage \| Clare County Council |
| [View Page](https://www.merton.gov.uk/) | 2 | 95 | **97** | Welcome to Merton \| Merton Council |
| [View Page](https://carlow.ie/) | 2 | 91 | **93** | Welcome to Carlow County Council |
| [View Page](https://www.easthants.gov.uk/) | 8 | 68 | **76** | Homepage \| East Hampshire District Council |
| [View Page](https://www.galway.ie/en) | 6 | 64 | **70** | Galway County Council \| Galway County Council |
| [View Page](https://www.canterbury.gov.uk/) | 8 | 62 | **70** | How can we help? \| Canterbury City Council |
| [View Page](https://www.northumberland.gov.uk/) | 10 | 53 | **63** | Northumberland County Council \| Northumberland County Council |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://www.luton.gov.uk/) | failed | Horizontal overflow detected: 12px of content overflowed the viewport at 320px width | Luton Borough Council \| Luton Borough Council |
| [View Page](https://www.kingston.gov.uk/) | failed | Horizontal overflow detected: 34px of content overflowed the viewport at 320px width | Homepage \| Royal Borough of Kingston upon Thames |
| [View Page](https://www.erewash.gov.uk/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | ERROR: The request could not be satisfied |
| [View Page](https://www.northtyneside.gov.uk/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | ERROR: The request could not be satisfied |
| [View Page](https://www.galway.ie/en) | failed | Horizontal overflow detected: 32px of content overflowed the viewport at 320px width | Galway County Council \| Galway County Council |
| [View Page](https://www.londoncouncils.gov.uk/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | ERROR: The request could not be satisfied |
| [View Page](https://laois.ie/) | failed | Horizontal overflow detected: 26px of content overflowed the viewport at 320px width | Homepage \| Laois County Council |
| [View Page](https://www.royalgreenwich.gov.uk/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | ERROR: The request could not be satisfied |
| [View Page](https://www.northumberland.gov.uk/) | failed | Horizontal overflow detected: 17px of content overflowed the viewport at 320px width | Northumberland County Council \| Northumberland County Council |
| [View Page](https://www.argyll-bute.gov.uk/) | failed | Horizontal overflow detected: 8px of content overflowed the viewport at 320px width | Welcome to Argyll &amp; Bute Council \| Argyll and Bute Council |
| [View Page](https://www.cumberland.gov.uk/) | failed | Horizontal overflow detected: 24px of content overflowed the viewport at 320px width | Welcome to Cumberland \| Cumberland Council |
| [View Page](https://www.hart.gov.uk/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | ERROR: The request could not be satisfied |

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://www.clarecoco.ie/) | 4 | 5 | 0 | - | Homepage \| Clare County Council |
| [View Page](https://www.leicester.gov.uk/) | 10 | 2 | 0 | - | Homepage \| Leicester City Council |
| [View Page](https://www.luton.gov.uk/) | 6 | 72 | 0 | - | Luton Borough Council \| Luton Borough Council |
| [View Page](https://www.staffordshire.gov.uk/) | 12 | 9 | 0 | - | Home \| Staffordshire County Council |
| [View Page](https://www.newark-sherwooddc.gov.uk/) | 1 | 3 | 0 | - | Homepage \| Newark and Sherwood District Council |
| [View Page](https://www.leeds.gov.uk/) | 2 | 4 | 0 | - | Welcome to Leeds \| Leeds.gov.uk |
| [View Page](https://www.merton.gov.uk/) | 1 | 34 | 0 | - | Welcome to Merton \| Merton Council |
| [View Page](https://www.dumfriesandgalloway.gov.uk/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.solihull.gov.uk/) | 6 | 27 | 0 | - | Checking your browser |
| [View Page](https://www.kingston.gov.uk/) | 7 | 20 | 0 | - | Homepage \| Royal Borough of Kingston upon Thames |
| [View Page](https://www.galway.ie/en) | 1 | 1 | 0 | - | Galway County Council \| Galway County Council |
| [View Page](https://www.gedling.gov.uk/) | 2 | 1 | 0 | - | Welcome to Gedling \| Gedling Borough Council |
| [View Page](https://haringey.gov.uk/) | 20 | 56 | 0 | - | Welcome to Haringey Council \| Haringey Council |
| [View Page](https://www.newport.gov.uk/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://carlow.ie/) | 3 | 27 | 0 | - | Welcome to Carlow County Council |
| [View Page](https://www.rbwm.gov.uk/) | 8 | 1 | 0 | - | https://www.rbwm.gov.uk/ |
| [View Page](https://schools.essex.gov.uk/) | 3 | 2 | 0 | - | Essex Schools InfoLink \| Essex Schools Infolink |
| [View Page](https://laois.ie/) | 1 | 17 | 0 | - | Homepage \| Laois County Council |
| [View Page](https://www.southwark.gov.uk/) | 12 | 4 | 0 | - | Hello, welcome to Southwark \| Southwark Council |
| [View Page](https://www.northumberland.gov.uk/) | 3 | 3 | 0 | - | Northumberland County Council \| Northumberland County Council |
| [View Page](https://www.galwaycity.ie/) | 4 | 45 | 0 | - | Welcome to Galway City Council |
| [View Page](https://www.ipswich.gov.uk/) | 0 | 4 | 0 | - | Ipswich homepage \| ipswich.gov.uk |
| [View Page](https://www.tamworth.gov.uk/) | 1 | 1 | 0 | - | Home \| Tamworth Borough Council |
| [View Page](https://www.argyll-bute.gov.uk/) | 1 | 2 | 0 | - | Welcome to Argyll &amp; Bute Council \| Argyll and Bute Council |
| [View Page](https://www.canterbury.gov.uk/) | 7 | 2 | 0 | - | How can we help? \| Canterbury City Council |
| [View Page](https://www.cumberland.gov.uk/) | 3 | 4 | 0 | - | Welcome to Cumberland \| Cumberland Council |
| [View Page](https://www.easthants.gov.uk/) | 1 | 3 | 0 | - | Homepage \| East Hampshire District Council |
| [View Page](https://www.essex.gov.uk/) | 3 | 1 | 0 | - | Welcome to Essex \| Essex County Council |
| [View Page](https://www.lbhf.gov.uk/) | 2030 | 71 | 0 | - | https://www.lbhf.gov.uk/ |
| [View Page](https://www.havant.gov.uk/) | 4 | 2 | 0 | - | Homepage \| Havant Borough Council |
| [View Page](https://www.n-kesteven.gov.uk/) | 2 | 4 | 0 | - | Welcome to North Kesteven District Council |
| [View Page](https://www.northyorks.gov.uk/) | 2 | 4 | 0 | - | Home \| North Yorkshire Council |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| [SIA-R111](https://alfa.siteimprove.com/rules/sia-r111): Interactive elements have a sufficient target size | **28** of 41 | [View Rule](https://alfa.siteimprove.com/rules/sia-r111) |
| [SIA-R61](https://alfa.siteimprove.com/rules/sia-r61): The first heading in the document is a level 1 heading | **23** of 41 | [View Rule](https://alfa.siteimprove.com/rules/sia-r61) |
| [SIA-R87](https://alfa.siteimprove.com/rules/sia-r87): The first focusable element on the page is a skip link to the main content | **23** of 41 | [View Rule](https://alfa.siteimprove.com/rules/sia-r87) |
| [SIA-R57](https://alfa.siteimprove.com/rules/sia-r57): Visible text content on the page is contained within a landmark region | **21** of 41 | [View Rule](https://alfa.siteimprove.com/rules/sia-r57) |
| [SIA-R66](https://alfa.siteimprove.com/rules/sia-r66): Text has enhanced contrast with its background | **19** of 41 | [View Rule](https://alfa.siteimprove.com/rules/sia-r66) |
| [SIA-R73](https://alfa.siteimprove.com/rules/sia-r73): Paragraphs of text have a line height that is not too small | **16** of 41 | [View Rule](https://alfa.siteimprove.com/rules/sia-r73) |
| [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74) | **11** of 41 | [View Rule](https://alfa.siteimprove.com/rules/sia-r74) |
| [SIA-R69](https://alfa.siteimprove.com/rules/sia-r69): Text has sufficient contrast with its background | **8** of 41 | [View Rule](https://alfa.siteimprove.com/rules/sia-r69) |
| [SIA-R78](https://alfa.siteimprove.com/rules/sia-r78): Headings of the same level are not immediately adjacent without intervening content | **8** of 41 | [View Rule](https://alfa.siteimprove.com/rules/sia-r78) |
| [SIA-R4](https://alfa.siteimprove.com/rules/sia-r4): The html element has a non-empty lang attribute | **7** of 41 | [View Rule](https://alfa.siteimprove.com/rules/sia-r4) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue.


## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| region | **31** of 41 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/region) |
| html-has-lang | **7** of 41 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/html-has-lang) |
| landmark-one-main | **7** of 41 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/landmark-one-main) |
| color-contrast | **6** of 41 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/color-contrast) |
| label-content-name-mismatch | **5** of 41 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/label-content-name-mismatch) |
| aria-allowed-role | **3** of 41 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/aria-allowed-role) |
| target-size | **3** of 41 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/target-size) |
| landmark-no-duplicate-contentinfo | **3** of 41 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/landmark-no-duplicate-contentinfo) |
| label-title-only | **3** of 41 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/label-title-only) |
| link-name | **2** of 41 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/link-name) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

### 🎯 Top Patterns to Fix (Highest Impact)

#### Pattern 1: Affects 13 page(s) - 13 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<a href="#main-content" class="visually-hidden focusable skip-link">
      Skip to main content
    </a>
```

**XPath** (use in browser DevTools):
```
.focusable
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.focusable')`
5. The element will be highlighted

**Affected Pages**:
- https://beta.luton.gov.uk/
- https://www.staffordshire.gov.uk/
- https://www.solihull.gov.uk/
- https://carlow.ie/
- https://schools.essex.gov.uk/
- *...and 8 more page(s)*

---

#### Pattern 2: Affects 7 page(s) - 7 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<div class="banner__image">
```

**XPath** (use in browser DevTools):
```
.banner--primary > .banner__image
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.banner--primary > .banner__image')`
5. The element will be highlighted

**Affected Pages**:
- https://beta.luton.gov.uk/
- https://www.solihull.gov.uk/
- https://www.galway.ie/
- https://schools.essex.gov.uk/
- https://laois.ie/
- *...and 2 more page(s)*

---

#### Pattern 3: Affects 6 page(s) - 6 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<div class="localgov-alert-banner__content">
```

**XPath** (use in browser DevTools):
```
.localgov-alert-banner__content
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.localgov-alert-banner__content')`
5. The element will be highlighted

**Affected Pages**:
- https://beta.luton.gov.uk/
- https://www.solihull.gov.uk/
- https://www.gedling.gov.uk
- https://www.rbwm.gov.uk/
- https://www.canterbury.gov.uk/
- *...and 1 more page(s)*

---

#### Pattern 4: Affects 5 page(s) - 5 occurrence(s)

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
- https://www.erewash.gov.uk/
- https://www.northtyneside.gov.uk/
- https://www.londoncouncils.gov.uk/
- https://www.royalgreenwich.gov.uk/
- https://www.hart.gov.uk/

---

#### Pattern 5: Affects 5 page(s) - 5 occurrence(s)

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
- https://www.erewash.gov.uk/
- https://www.northtyneside.gov.uk/
- https://www.londoncouncils.gov.uk/
- https://www.royalgreenwich.gov.uk/
- https://www.hart.gov.uk/

---

#### Pattern 6: Affects 5 page(s) - 5 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<h1>403 ERROR</h1>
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
- https://www.erewash.gov.uk/
- https://www.northtyneside.gov.uk/
- https://www.londoncouncils.gov.uk/
- https://www.royalgreenwich.gov.uk/
- https://www.hart.gov.uk/

---

#### Pattern 7: Affects 5 page(s) - 5 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<h2>The request could not be satisfied.</h2>
```

**XPath** (use in browser DevTools):
```
h2
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('h2')`
5. The element will be highlighted

**Affected Pages**:
- https://www.erewash.gov.uk/
- https://www.northtyneside.gov.uk/
- https://www.londoncouncils.gov.uk/
- https://www.royalgreenwich.gov.uk/
- https://www.hart.gov.uk/

---

#### Pattern 8: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [landmark-no-duplicate-contentinfo](https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-contentinfo?application=playwright)
**Impact**: moderate
**Issue**: Document should not have more than one contentinfo landmark

**HTML Pattern**:
```html
<div class="eu-cookie-compliance-banner eu-cookie-compliance-banner-info eu-cookie-compliance-banner--categories cookies-notice" role="contentinfo" aria-label="cookienotice" aria-hidden="false">
```

**XPath** (use in browser DevTools):
```
.eu-cookie-compliance-banner
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.eu-cookie-compliance-banner')`
5. The element will be highlighted

**Affected Pages**:
- https://schools.essex.gov.uk/
- https://www.canterbury.gov.uk/
- https://www.essex.gov.uk/

---

#### Pattern 9: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<div class="lgd-region lgd-region--banner region region-banner">
```

**XPath** (use in browser DevTools):
```
.lgd-region--banner
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.lgd-region--banner')`
5. The element will be highlighted

**Affected Pages**:
- https://galwaycity.ie/
- https://www.ipswich.gov.uk/
- https://www.tamworth.gov.uk

---

#### Pattern 10: Affects 2 page(s) - 4 occurrence(s)

**Scanner**: axe
**Rule**: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**Issue**: Delayed refresh under 20 hours must not be used

**HTML Pattern**:
```html
<meta http-equiv="refresh" content="360">
```

**XPath** (use in browser DevTools):
```
meta[http-equiv="refresh"]
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('meta[http-equiv="refresh"]')`
5. The element will be highlighted

**Affected Pages**:
- https://www.dumfriesandgalloway.gov.uk/
- https://www.newport.gov.uk/

---

#### Pattern 11: Affects 2 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<div class="field field--name-field-landing-banner field--type-entity-reference field--label-hidden field__item">
```

**XPath** (use in browser DevTools):
```
.field--name-field-landing-banner
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.field--name-field-landing-banner')`
5. The element will be highlighted

**Affected Pages**:
- https://www.easthants.gov.uk/
- https://www.havant.gov.uk/

---

#### Pattern 12: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<div class="js-form-item form-item js-form-type-textfield form-item-s js-form-item-s">
```

**XPath** (use in browser DevTools):
```
.js-form-type-textfield
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.js-form-type-textfield')`
5. The element will be highlighted

**Affected Pages**:
- https://www.solihull.gov.uk/
- https://laois.ie/

---

#### Pattern 13: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**Issue**: <html> element must have a lang attribute

**HTML Pattern**:
```html
<html><head><title>403 Forbidden</title></head>
<body>
<center><h1>403 Forbidden</h1></center>








</body></html>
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
- https://www.woking.gov.uk/
- https://www.eastcambs.gov.uk

---

#### Pattern 14: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate
**Issue**: Document should have one main landmark

**HTML Pattern**:
```html
<html><head><title>403 Forbidden</title></head>
<body>
<center><h1>403 Forbidden</h1></center>








</body></html>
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
- https://www.woking.gov.uk/
- https://www.eastcambs.gov.uk

---

#### Pattern 15: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<center><h1>403 Forbidden</h1></center>
```

**XPath** (use in browser DevTools):
```
center
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('center')`
5. The element will be highlighted

**Affected Pages**:
- https://www.woking.gov.uk/
- https://www.eastcambs.gov.uk

---

> 💡 **Pro Tip**: These patterns likely come from shared components or templates in your codebase. Fix them in the component/template source, and the fix will propagate to all affected pages.

## Rejected URLs

- https://www.rutland.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://www.surreyheath.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://www.tipperarycoco.ie/ - hostname could not be resolved: DNS lookup timed out
- https://westmorlandandfurness.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://www.wirral.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://www.wokingham.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://southhams.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://westdevon.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://www.northdevon.gov.uk - hostname could not be resolved: DNS lookup timed out
- https://www.southkesteven.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://www.sstaffs.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://www.knowsley.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://new.calderdale.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://www.elmbridge.gov.uk - hostname could not be resolved: DNS lookup timed out
- https://www.bedford.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://www.lbbd.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://www.blackburn.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://www.rbkc.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://www.milton-keynes.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://www.redcar-cleveland.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://www.sheffield.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://www.west-lindsey.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://www.bracknell-forest.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://www.croydon.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://www.walthamforest.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://www.westminster.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://www.westnorthants.gov.uk - hostname could not be resolved: DNS lookup timed out
- https://www.brighton-hove.gov.uk/ - hostname could not be resolved: DNS lookup timed out
- https://www.lambeth.gov.uk/ - hostname could not be resolved: DNS lookup timed out

## 🧭 Pattern and Container Inventory

**2172 unique patterns** across 39 page(s) and 4473 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 1996 pattern(s) with selectors, 0 mixed, 164 HTML-only, 12 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Header/banner | 23 | 23 | 11 |
| Buttons | 139 | 197 | 29 |
| Complementary content | 2 | 2 | 2 |
| Footer | 212 | 212 | 21 |
| Dialogs | 22 | 22 | 13 |
| Document/page-level | 139 | 155 | 29 |
| Forms | 11 | 11 | 9 |
| Form controls | 68 | 72 | 24 |
| Frames and embeds | 1 | 1 | 1 |
| Headings | 61 | 61 | 25 |
| Images | 2 | 2 | 2 |
| Links | 170 | 2203 | 28 |
| Lists | 43 | 71 | 3 |
| Live regions | 2 | 3 | 2 |
| Main content | 679 | 679 | 30 |
| Navigation | 383 | 383 | 27 |
| Search | 1 | 1 | 1 |
| Unassigned | 214 | 375 | 37 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Links (link) | native-label | Semantica11y | 1093 | 1 | A11Y-PAT-81D98A6C8625 |
| Links (link) | native-label | Semantica11y | 930 | 1 | A11Y-PAT-F2C01F450F32 |
| Unassigned | aria-structure | Semantica11y | 46 | 1 | A11Y-PAT-E2CDD252538F |
| Unassigned | aria-structure | Semantica11y | 39 | 1 | A11Y-PAT-722FF335B0A2 |
| Unassigned | aria-structure | Semantica11y | 33 | 1 | A11Y-PAT-7269AD625A08 |
| Unassigned | aria-structure | Semantica11y | 23 | 1 | A11Y-PAT-0E9729D531D5 |
| Lists (list) | aria-structure | Semantica11y | 18 | 1 | A11Y-PAT-12E3FE698550 |
| Buttons (button) | aria-actions | Semantica11y | 14 | 1 | A11Y-PAT-0BEB0A4A926D |
| Buttons (button) | aria-actions | Semantica11y | 14 | 1 | A11Y-PAT-B236B773D91B |
| Unassigned | aria-structure | Semantica11y | 11 | 1 | A11Y-PAT-38FE3E38F279 |
| Buttons (button) | aria-actions | Semantica11y | 11 | 1 | A11Y-PAT-E148ED0BF116 |
| Lists (list) | aria-structure | Semantica11y | 9 | 1 | A11Y-PAT-F51746F63CC9 |
| Buttons (button) | aria-actions | Semantica11y | 8 | 1 | A11Y-PAT-32F74E2E52A5 |
| Links (link) | native-label | Semantica11y | 8 | 1 | A11Y-PAT-770A9AF41F00 |
| Unassigned | aria-structure | Semantica11y | 7 | 1 | A11Y-PAT-D984D8385112 |
| Links (link) | native-label | Semantica11y | 5 | 1 | A11Y-PAT-5C6B5F9FD0FD |
| Buttons (button) | aria-actions | Semantica11y | 4 | 1 | A11Y-PAT-2E31139F0A54 |
| Buttons (button) | aria-actions | Semantica11y | 4 | 1 | A11Y-PAT-DEE688F23CC3 |
| Buttons (button) | aria-actions | Semantica11y | 3 | 1 | A11Y-PAT-1C96BCD2D607 |
| Lists (list) | aria-structure | Semantica11y | 3 | 1 | A11Y-PAT-29D86694EED9 |

_Showing the first 20 of 2172 patterns; see `patterns.csv` for all rows._

## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://www.clarecoco.ie | https://www.clarecoco.ie/ | OK | 200 | no | 20302 | 7 | 105 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R18 (ARIA states and properties are allowed for the element on which they are specified), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74, SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast |
| https://www.leicester.gov.uk | https://www.leicester.gov.uk/ | OK | 200 | no | 16984 | 0 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74 |
| https://beta.luton.gov.uk/ | https://www.luton.gov.uk/ | OK | 200 | yes | 21945 | 5 | 50 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R84, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
| https://www.staffordshire.gov.uk/ | https://www.staffordshire.gov.uk/ | OK | 200 | no | 30600 | 13 | 43 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R42 (Elements with an explicit ARIA role have the required parent element), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R68 (Elements with an explicit ARIA role have the required owned/child elements), SIA-R69 (Text has sufficient contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-role, aria-command-name, aria-required-parent, color-contrast, link-name, list, region |
| https://www.newark-sherwooddc.gov.uk/ | https://www.newark-sherwooddc.gov.uk/ | OK | 200 | no | 28971 | 0 | 15 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background) |
| https://leeds.gov.uk | https://www.leeds.gov.uk/ | OK | 200 | yes | 43748 | 0 | 163 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R113, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
| https://www.merton.gov.uk | https://www.merton.gov.uk/ | OK | 200 | no | 20170 | 2 | 95 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74, SIA-R78 (Headings of the same level are not immediately adjacent without intervening content), SIA-R80 (Line heights of paragraphs of text are not defined using absolute units) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
| https://www.dumfriesandgalloway.gov.uk/ | https://www.dumfriesandgalloway.gov.uk/ | FAIL | 403 | no | 37072 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://www.solihull.gov.uk/ | https://www.solihull.gov.uk/ | FAIL | 503 | no | 20629 | 5 | 50 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
| https://www.woking.gov.uk/ | https://www.woking.gov.uk/ | FAIL | 403 | no | 17550 | 3 | 4 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R70, SIA-R78 (Headings of the same level are not immediately adjacent without intervening content), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
| https://www.kingston.gov.uk | https://www.kingston.gov.uk/ | OK | 200 | no | 22901 | 0 | 43 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R14 (The visible label text of an element is included in its accessible name), SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74, SIA-R80 (Line heights of paragraphs of text are not defined using absolute units), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
| https://www.erewash.gov.uk/ | https://www.erewash.gov.uk/ | FAIL | 403 | no | 15980 | 5 | 3 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R79, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
| https://www.northtyneside.gov.uk/ | https://www.northtyneside.gov.uk/ | FAIL | 403 | no | 16105 | 5 | 3 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R79, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
| https://www.spelthorne.gov.uk/ | https://www.spelthorne.gov.uk/ | FAIL | - | no | 10643 | 0 | 0 | 0 | 0 | 0 | fetch failed |
| https://www.galway.ie/ | https://www.galway.ie/en | OK | 200 | yes | 22725 | 6 | 64 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R14 (The visible label text of an element is included in its accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region, scrollable-region-focusable |
| https://www.gedling.gov.uk | https://www.gedling.gov.uk/ | OK | 200 | no | 22937 | 3 | 110 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R14 (The visible label text of an element is included in its accessible name), SIA-R18 (ARIA states and properties are allowed for the element on which they are specified), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region, target-size |
| https://haringey.gov.uk/ | https://haringey.gov.uk/ | OK | 200 | no | 25940 | 3 | 42 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R84, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-no-duplicate-banner, landmark-unique, region |
| https://www.newport.gov.uk/ | https://www.newport.gov.uk/ | FAIL | 403 | no | 38256 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://carlow.ie/ | https://carlow.ie/ | OK | 200 | no | 25664 | 2 | 91 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R53 (Headings do not skip heading levels in the document outline), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, region |
| https://www.londoncouncils.gov.uk/ | https://www.londoncouncils.gov.uk/ | FAIL | 403 | no | 15984 | 5 | 3 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R79, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
| https://www.rbwm.gov.uk/ | https://www.rbwm.gov.uk/ | OK | 202 | no | 18567 | 7 | 3 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R1 (The document has a non-empty <title> element), SIA-R59 (Document has at least one heading to identify its main content), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region |
| https://schools.essex.gov.uk/ | https://schools.essex.gov.uk/ | OK | 200 | no | 22039 | 6 | 30 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R40, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, landmark-no-duplicate-contentinfo, region |
| https://laois.ie/ | https://laois.ie/ | OK | 200 | no | 25218 | 10 | 46 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, region |
| https://southwark.gov.uk | https://www.southwark.gov.uk/ | OK | 200 | yes | 25173 | 4 | 109 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R14 (The visible label text of an element is included in its accessible name), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region, target-size |
| https://www.royalgreenwich.gov.uk/ | https://www.royalgreenwich.gov.uk/ | FAIL | 403 | no | 15933 | 5 | 3 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R79, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
| https://northumberland.gov.uk/ | https://www.northumberland.gov.uk/ | OK | 200 | yes | 26511 | 10 | 53 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, region |
| https://galwaycity.ie/ | https://www.galwaycity.ie/ | OK | 200 | yes | 27822 | 3 | 28 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: page-has-heading-one, region |
| https://www.ipswich.gov.uk/ | https://www.ipswich.gov.uk/ | OK | 200 | no | 30498 | 1 | 32 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
| https://www.eastcambs.gov.uk | https://www.eastcambs.gov.uk/ | FAIL | 403 | no | 17318 | 3 | 4 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R70, SIA-R78 (Headings of the same level are not immediately adjacent without intervening content), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
| https://www.tamworth.gov.uk | https://www.tamworth.gov.uk/ | OK | 200 | no | 24859 | 3 | 29 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R18 (ARIA states and properties are allowed for the element on which they are specified), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: page-has-heading-one, region |
| https://argyll-bute.gov.uk/ | https://www.argyll-bute.gov.uk/ | OK | 200 | yes | 31286 | 3 | 47 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R11 (Link elements have an accessible name), SIA-R111 (Interactive elements have a sufficient target size), SIA-R2 (Images have an accessible name or are marked as decorative), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R68 (Elements with an explicit ARIA role have the required owned/child elements), SIA-R74 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: image-alt, link-name, region |
| https://www.canterbury.gov.uk/ | https://www.canterbury.gov.uk/ | OK | 200 | no | 24416 | 8 | 62 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-title-only, landmark-no-duplicate-contentinfo, region |
| https://cumberland.gov.uk/ | https://www.cumberland.gov.uk/ | OK | 200 | yes | 25950 | 2 | 58 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
| https://www.easthants.gov.uk/ | https://www.easthants.gov.uk/ | OK | 200 | no | 28857 | 8 | 68 | 0 | 0 | 2 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-role, region |
| https://www.eaststaffsbc.gov.uk/ | https://www.eaststaffsbc.gov.uk/ | FAIL | - | no | 10670 | 0 | 0 | 0 | 0 | 0 | fetch failed |
| https://www.essex.gov.uk/ | https://www.essex.gov.uk/ | OK | 200 | no | 20373 | 6 | 37 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R40, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-title-only, landmark-no-duplicate-contentinfo, region |
| https://www.lbhf.gov.uk/ | https://www.lbhf.gov.uk/ | OK | 202 | no | 33417 | 52 | 3 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R1 (The document has a non-empty <title> element), SIA-R59 (Document has at least one heading to identify its main content), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, landmark-unique, region, target-size |
| https://www.hart.gov.uk/ | https://www.hart.gov.uk/ | FAIL | 403 | no | 16156 | 5 | 3 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R79, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
| https://www.havant.gov.uk/ | https://www.havant.gov.uk/ | OK | 200 | no | 26467 | 10 | 46 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-role, aria-dialog-name, color-contrast, region |
| https://www.n-kesteven.gov.uk/ | https://www.n-kesteven.gov.uk/ | OK | 200 | no | 25721 | 0 | 21 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74, SIA-R78 (Headings of the same level are not immediately adjacent without intervening content), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
| https://www.northyorks.gov.uk/ | https://www.northyorks.gov.uk/ | OK | 200 | no | 24311 | 4 | 33 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R74 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-title-only, region |

## Detailed Failure Information (ALFA)

### https://www.clarecoco.ie

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[4]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[5]/button[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[3]/button[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[3]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[3]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 24 more failures for this rule*

#### Rule: [SIA-R18: ARIA states and properties are allowed for the element on which they are specified](https://alfa.siteimprove.com/rules/sia-r18)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The attribute is prohibited for the element on which it is specified
- XPath: `/html[1]/body[1]/div[1]/div[1]/@aria-labelledby`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.92:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.92:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.92:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[3]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.92:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[4]/a[1]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.92:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/text()[1]`

*... and 35 more failures for this rule*

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.48:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.48:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/h2[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.48:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[2]/h2[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.48:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[3]/h2[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.48:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[3]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[3]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[4]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/a[1]/div[3]/p[1]`

*... and 8 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[3]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[4]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/a[1]/div[3]/p[1]`

*... and 8 more failures for this rule*

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/article[1]/div[1]/a[1]/div[2]/div[1]/h2[1]`

### https://www.leicester.gov.uk

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/ul[1]/li[2]/a[1]`

*... and 7 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.85:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/a[1]/div[2]/div[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.85:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/a[1]/div[2]/div[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.85:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[3]/div[1]/div[1]/a[1]/div[2]/div[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]/div[2]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/a[1]/div[2]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/p[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/form[1]/div[2]/p[1]`

### https://beta.luton.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[2]/button[2]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]/a[1]`

*... and 30 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[2]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 1.43:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[2]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.89:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 1.43:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[2]/a[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R84](https://alfa.siteimprove.com/rules/sia-r84)

**Failure 1:**
- First identified: 2026-12-28
- Message: The scrollable element is not reachable through keyboard navigation
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.staffordshire.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/button[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[1]/div[1]/div[1]/button[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[2]/div[1]/div[1]/button[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[3]/div[1]/div[1]/button[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/button[1]`

*... and 6 more failures for this rule*

#### Rule: [SIA-R42: Elements with an explicit ARIA role have the required parent element](https://alfa.siteimprove.com/rules/sia-r42)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/button[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h1[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/form[1]/div[1]/label[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.18:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.36:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[1]/div[2]/p[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.36:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[2]/div[2]/p[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.18:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[3]/div[2]/p[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.95:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/p[1]/text()[1]`

*... and 4 more failures for this rule*

#### Rule: [SIA-R68: Elements with an explicit ARIA role have the required owned/child elements](https://alfa.siteimprove.com/rules/sia-r68)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]`

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.36:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[1]/div[2]/p[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.36:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[2]/div[2]/p[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.95:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/p[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/button[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[1]/div[1]/label[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[2]/div[1]/label[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[3]/div[1]/label[1]/p[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/button[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[1]/div[2]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[2]/div[2]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[3]/div[2]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.newark-sherwooddc.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[2]/a[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/button[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/button[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.59:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.59:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[2]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.59:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/article[1]/div[1]/div[2]/a[1]/text()[1]`

*... and 2 more failures for this rule*

### https://leeds.gov.uk

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/div[1]/div[1]/button[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/nav[1]/ul[1]/li[1]/div[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/nav[1]/ul[1]/li[1]/div[2]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/nav[1]/ul[1]/li[1]/div[2]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/nav[1]/ul[1]/li[1]/div[2]/ul[1]/li[3]/a[1]`

*... and 87 more failures for this rule*

#### Rule: [SIA-R113](https://alfa.siteimprove.com/rules/sia-r113)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size and spacing
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/div[1]/div[1]/button[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.76:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/nav[1]/ul[1]/li[1]/div[2]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.76:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/nav[1]/ul[1]/li[1]/div[2]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.76:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/nav[1]/ul[1]/li[1]/div[2]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.76:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/nav[1]/ul[1]/li[1]/div[2]/ul[1]/li[4]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.76:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/nav[1]/ul[1]/li[2]/div[2]/ul[1]/li[1]/a[1]/text()[1]`

*... and 60 more failures for this rule*

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.48:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.48:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.merton.gov.uk

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[3]/div[1]/button[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[3]/div[1]/button[2]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[3]/div[1]/button[3]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[3]/header[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 21 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/h1[1]/strong[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.66:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]/span[1]/span[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.97:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]/span[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.66:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[1]/label[1]/span[2]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.66:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[1]/div[1]/p[1]/span[1]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.66:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[2]/div[1]/p[1]/span[1]/span[1]/text()[1]`

*... and 23 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[2]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[3]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[2]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[3]/div[1]/p[1]`

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[3]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]/h2[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[3]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/a[1]/h2[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[3]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/a[1]/h2[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[3]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/a[1]/h2[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[3]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[5]/div[1]/a[1]/h2[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R80: Line heights of paragraphs of text are not defined using absolute units](https://alfa.siteimprove.com/rules/sia-r80)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[2]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[3]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

*... and 2 more failures for this rule*

### https://www.dumfriesandgalloway.gov.uk/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-28
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-28
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.solihull.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/article[1]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/article[1]/h3[1]/a[1]`

*... and 20 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/button[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/a[1]/text()[1]`

*... and 5 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.56:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/span[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.56:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.6:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[9]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[9]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/div[2]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[9]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[2]/div[2]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[9]/div[1]/div[1]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/p[1]`

*... and 5 more failures for this rule*

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.woking.gov.uk/

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R70](https://alfa.siteimprove.com/rules/sia-r70)

**Failure 1:**
- First identified: 2026-12-28
- Message: The document contains deprecated elements
- XPath: `/`

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/center[1]/h1[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://www.kingston.gov.uk

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/div[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/div[4]/div[2]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/div[4]/div[3]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/div[5]`

#### Rule: [SIA-R14: The visible label text of an element is included in its accessible name](https://alfa.siteimprove.com/rules/sia-r14)
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/form[1]/div[1]/button[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: Some `contentinfo` have the same name.
- XPath: `/html[1]/body[1]/div[3]/footer[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.42:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.42:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/div[2]/div[1]/div[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.42:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[3]/button[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.42:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.42:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[6]/div[2]/div[1]/div[1]/div[3]/a[1]/text()[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[5]/div[2]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[5]/div[2]/div[1]/div[2]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[5]/div[2]/div[1]/div[2]/div[1]/div[1]/p[3]`

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[4]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/div[4]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[4]/div[2]/div[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[3]/p[1]`

*... and 7 more failures for this rule*

#### Rule: [SIA-R80: Line heights of paragraphs of text are not defined using absolute units](https://alfa.siteimprove.com/rules/sia-r80)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[4]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/div[4]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[4]/div[2]/div[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[3]/p[1]`

*... and 7 more failures for this rule*

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.erewash.gov.uk/

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R79](https://alfa.siteimprove.com/rules/sia-r79)

**Failure 1:**
- First identified: 2026-12-28
- Message: The element has no <figure> ancestor and has text which not inside a <code>, <kbd> or <samp> element.
- XPath: `/html[1]/body[1]/pre[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://www.northtyneside.gov.uk/

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R79](https://alfa.siteimprove.com/rules/sia-r79)

**Failure 1:**
- First identified: 2026-12-28
- Message: The element has no <figure> ancestor and has text which not inside a <code>, <kbd> or <samp> element.
- XPath: `/html[1]/body[1]/pre[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://www.galway.ie/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[2]/div[1]/ul[1]/li[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[4]/a[1]`

*... and 44 more failures for this rule*

#### Rule: [SIA-R14: The visible label text of an element is included in its accessible name](https://alfa.siteimprove.com/rules/sia-r14)
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[2]/button[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/h1[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/h1[1]/a[1]/div[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/label[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[2]/button[1]/span[2]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[6]/div[1]/div[1]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[7]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[2]/div[2]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[7]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[2]/div[2]/div[1]/p[2]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[7]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[2]/div[2]/div[1]/p[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]`

### https://www.gedling.gov.uk

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/form[1]/div[2]/button[1]`

*... and 35 more failures for this rule*

#### Rule: [SIA-R14: The visible label text of an element is included in its accessible name](https://alfa.siteimprove.com/rules/sia-r14)
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/button[1]`

#### Rule: [SIA-R18: ARIA states and properties are allowed for the element on which they are specified](https://alfa.siteimprove.com/rules/sia-r18)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The attribute is prohibited for the element on which it is specified
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/ul[1]/li[1]/a[1]/span[1]/@aria-label`

**Failure 2:**
- First identified: 2026-12-28
- Message: The attribute is prohibited for the element on which it is specified
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/ul[1]/li[2]/a[1]/span[1]/@aria-label`

**Failure 3:**
- First identified: 2026-12-28
- Message: The attribute is prohibited for the element on which it is specified
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/ul[1]/li[3]/a[1]/span[1]/@aria-label`

**Failure 4:**
- First identified: 2026-12-28
- Message: The attribute is prohibited for the element on which it is specified
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/ul[1]/li[4]/a[1]/span[1]/@aria-label`

**Failure 5:**
- First identified: 2026-12-28
- Message: The attribute is prohibited for the element on which it is specified
- XPath: `/html[1]/body[1]/div[3]/div[1]/@aria-labelledby`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]/div[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.84:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.84:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.84:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.84:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/form[1]/div[2]/button[1]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.59:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

*... and 28 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[2]/article[1]/div[1]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[3]/article[1]/div[1]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[4]/article[1]/div[1]/div[1]/p[1]`

*... and 21 more failures for this rule*

### https://haringey.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[1]/button[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[4]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[2]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

*... and 30 more failures for this rule*

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: Some `search` have the same name.
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/header[1]/div[1]/div[2]/div[1]/div[1]/div[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/section[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.91:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[5]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]/a[1]/text()[1]`

#### Rule: [SIA-R84](https://alfa.siteimprove.com/rules/sia-r84)

**Failure 1:**
- First identified: 2026-12-28
- Message: The scrollable element is not reachable through keyboard navigation
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.newport.gov.uk/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-28
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-28
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://carlow.ie/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/article[1]/h3[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/article[1]/h3[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/article[1]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[3]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 46 more failures for this rule*

#### Rule: [SIA-R53: Headings do not skip heading levels in the document outline](https://alfa.siteimprove.com/rules/sia-r53)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The heading skips one or more levels
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/article[1]/h3[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/button[1]/span[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[3]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[2]/div[2]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[3]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/article[1]/div[2]/div[2]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[3]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/article[1]/div[2]/div[2]/p[2]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[3]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[3]/article[1]/div[2]/div[2]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[3]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[4]/article[1]/div[2]/div[2]/p[1]`

*... and 29 more failures for this rule*

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/h1[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.londoncouncils.gov.uk/

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R79](https://alfa.siteimprove.com/rules/sia-r79)

**Failure 1:**
- First identified: 2026-12-28
- Message: The element has no <figure> ancestor and has text which not inside a <code>, <kbd> or <samp> element.
- XPath: `/html[1]/body[1]/pre[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://www.rbwm.gov.uk/

#### Rule: [SIA-R1: The document has a non-empty <title> element](https://alfa.siteimprove.com/rules/sia-r1)
**WCAG**: [SC 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The first `<title>` element has no text content
- XPath: `/`

#### Rule: [SIA-R59: Document has at least one heading to identify its main content](https://alfa.siteimprove.com/rules/sia-r59)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not have a heading element
- XPath: `/`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://schools.essex.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/h3[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/h3[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/h3[1]/a[1]`

*... and 12 more failures for this rule*

#### Rule: [SIA-R40](https://alfa.siteimprove.com/rules/sia-r40)

**Failure 1:**
- First identified: 2026-12-28
- Message: The region does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/section[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/h1[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/section[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/form[1]/div[1]/label[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.46:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.46:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.46:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.46:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.46:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.46:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.46:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://laois.ie/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]`

*... and 34 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/h1[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/label[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/h2[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]`

### https://southwark.gov.uk

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[4]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[5]/a[1]`

*... and 37 more failures for this rule*

#### Rule: [SIA-R14: The visible label text of an element is included in its accessible name](https://alfa.siteimprove.com/rules/sia-r14)
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.58:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.58:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[3]/button[1]/span[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.83:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h1[1]/span[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.58:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.58:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/a[1]/text()[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[1]/a[1]/div[2]/div[3]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[2]/article[1]/div[1]/a[1]/div[2]/div[3]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[1]/a[1]/div[2]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/article[1]/div[1]/a[1]/div[2]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[3]/article[1]/div[1]/a[1]/div[2]/p[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[1]/a[1]/div[2]/div[3]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[2]/article[1]/div[1]/a[1]/div[2]/div[3]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[1]/a[1]/div[2]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/article[1]/div[1]/a[1]/div[2]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[3]/article[1]/div[1]/a[1]/div[2]/p[1]`

*... and 17 more failures for this rule*

### https://www.royalgreenwich.gov.uk/

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R79](https://alfa.siteimprove.com/rules/sia-r79)

**Failure 1:**
- First identified: 2026-12-28
- Message: The element has no <figure> ancestor and has text which not inside a <code>, <kbd> or <samp> element.
- XPath: `/html[1]/body[1]/pre[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://northumberland.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/form[1]/div[1]/button[2]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/footer[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/footer[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/footer[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/footer[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 18 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[3]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/button[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/button[1]/span[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/h1[1]/span[1]/text()[1]`

*... and 5 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.73:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/a[1]/div[2]/span[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.73:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/a[1]/div[2]/span[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.73:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/article[1]/a[1]/div[2]/span[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.73:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/a[1]/div[2]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.73:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/a[1]/div[2]/span[1]/text()[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.73:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/a[1]/div[2]/span[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.73:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/a[1]/div[2]/span[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.73:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/article[1]/a[1]/div[2]/span[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.73:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/a[1]/div[2]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.73:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/a[1]/div[2]/span[1]/text()[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/section[1]/div[1]/a[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/section[1]/div[1]/a[2]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/section[1]/div[1]/a[3]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[4]/div[1]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[4]/div[2]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://galwaycity.ie/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/article[1]/div[2]/h3[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/article[1]/div[2]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/article[1]/div[2]/h3[1]/a[1]`

*... and 21 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

### https://www.ipswich.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/h3[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/h3[1]/a[1]`

*... and 20 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[2]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[2]`

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/p[3]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.eastcambs.gov.uk

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R70](https://alfa.siteimprove.com/rules/sia-r70)

**Failure 1:**
- First identified: 2026-12-28
- Message: The document contains deprecated elements
- XPath: `/`

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/center[1]/h1[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://www.tamworth.gov.uk

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]`

*... and 6 more failures for this rule*

#### Rule: [SIA-R18: ARIA states and properties are allowed for the element on which they are specified](https://alfa.siteimprove.com/rules/sia-r18)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The attribute is prohibited for the element on which it is specified
- XPath: `/html[1]/body[1]/div[2]/div[1]/@aria-labelledby`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.69:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/button[1]/span[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.69:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.69:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.69:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.69:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]/span[1]/text()[1]`

*... and 11 more failures for this rule*

### https://argyll-bute.gov.uk/

#### Rule: [SIA-R11: Link elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r11)
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 2.4.9](https://www.w3.org/TR/WCAG22/), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/a[1]`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[4]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]/div[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/h2[1]/div[1]/a[1]`

*... and 28 more failures for this rule*

#### Rule: [SIA-R2: Images have an accessible name or are marked as decorative](https://alfa.siteimprove.com/rules/sia-r2)
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/a[1]/img[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R68: Elements with an explicit ARIA role have the required owned/child elements](https://alfa.siteimprove.com/rules/sia-r68)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/ul[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[2]/ul[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[1]/div[2]/div[1]/ul[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[1]/div[2]/div[2]/ul[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[1]/div[3]/div[1]/ul[1]`

*... and 1 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[4]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/div[4]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[5]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[6]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

### https://www.canterbury.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/li[3]/a[1]`

*... and 47 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]/text()[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://cumberland.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[4]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/button[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/h2[1]/a[1]`

*... and 40 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/h1[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/form[1]/div[1]/label[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.74:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/button[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.74:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/button[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.75:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/button[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.74:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/p[1]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.4:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[3]/div[1]/div[1]/div[1]/h3[1]/text()[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.4:1 which is         below the required contrast of 3:1
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[3]/div[1]/div[1]/div[1]/h3[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.4:1 which is         below the required contrast of 3:1
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[3]/div[1]/div[1]/div[2]/h3[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.4:1 which is         below the required contrast of 3:1
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[3]/div[1]/div[1]/div[3]/h3[1]/text()[1]`

### https://www.easthants.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/p[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/p[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/p[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[1]/div[1]/div[1]/p[1]/a[1]`

*... and 36 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/h2[1]/div[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/strong[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[3]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[4]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[2]/div[1]/div[2]/div[1]/p[1]`

*... and 1 more failures for this rule*

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.essex.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[4]/div[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/h3[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/h3[1]/a[1]`

*... and 16 more failures for this rule*

#### Rule: [SIA-R40](https://alfa.siteimprove.com/rules/sia-r40)

**Failure 1:**
- First identified: 2026-12-28
- Message: The region does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/section[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/h1[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/section[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/button[1]/span[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.82:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/button[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.82:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[3]/div[2]/button[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.06:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/section[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/h1[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.06:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/section[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.82:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/section[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/form[1]/div[1]/div[1]/label[1]/text()[1]`

*... and 4 more failures for this rule*

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.lbhf.gov.uk/

#### Rule: [SIA-R1: The document has a non-empty <title> element](https://alfa.siteimprove.com/rules/sia-r1)
**WCAG**: [SC 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The first `<title>` element has no text content
- XPath: `/`

#### Rule: [SIA-R59: Document has at least one heading to identify its main content](https://alfa.siteimprove.com/rules/sia-r59)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not have a heading element
- XPath: `/`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://www.hart.gov.uk/

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R79](https://alfa.siteimprove.com/rules/sia-r79)

**Failure 1:**
- First identified: 2026-12-28
- Message: The element has no <figure> ancestor and has text which not inside a <code>, <kbd> or <samp> element.
- XPath: `/html[1]/body[1]/pre[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://www.havant.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[5]/div[2]/div[1]/div[1]/button[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[5]/div[2]/div[1]/div[2]/div[3]/button[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[5]/div[2]/div[1]/div[2]/div[3]/button[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/h2[1]/div[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[2]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[2]/text()[1]`

*... and 5 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.73:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.73:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.73:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.68:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[4]/button[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.42:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/text()[1]`

*... and 16 more failures for this rule*

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.42:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/a[1]/div[1]/article[1]/div[2]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.42:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/a[1]/div[1]/article[1]/div[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.42:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[3]/a[1]/div[1]/article[1]/div[2]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.42:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.42:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[10]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/div[1]/div[2]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[5]/div[2]/div[1]/div[2]/p[1]`

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/div[1]/div[2]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[5]/div[2]/div[1]/div[2]/p[1]`

### https://www.n-kesteven.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[5]/div[1]/div[1]/div[1]/div[2]/div[1]/button[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[4]/a[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.5:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[5]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/span[1]/div[1]/div[1]/time[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.5:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[5]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/span[1]/div[1]/div[1]/time[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.5:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[5]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/div[1]/span[1]/div[1]/div[1]/time[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.5:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[5]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[4]/div[1]/span[1]/div[1]/div[1]/time[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[5]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/span[1]/div[1]/div[2]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[5]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/span[1]/div[1]/div[2]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/a[1]/div[2]/h2[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/a[1]/div[2]/h2[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.northyorks.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/h2[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[2]/div[1]/div[1]/div[3]/div[1]/h2[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[2]/div[1]/div[1]/div[4]/div[1]/h2[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[3]/div[1]/div[1]/div[2]/div[1]/h2[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[3]/div[1]/div[1]/div[3]/div[1]/h2[1]/a[1]`

*... and 12 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[3]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[4]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[5]/a[1]/text()[1]`

*... and 6 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[3]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[3]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[3]/div[3]/div[1]/p[1]`

## Detailed Failure Information (axe)

### https://www.clarecoco.ie

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<h2>Clare County Council</h2>`
- XPath: `#block-bbd-localgov-clarecountycouncil > h2`

**Failure 2:**
- First identified: 2026-12-28
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<h2 id="block-bbd-localgov-quicklinks-menu">Quicklinks</h2>`
- XPath: `#block-bbd-localgov-quicklinks-menu`

**Failure 3:**
- First identified: 2026-12-28
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<h2 id="block-bbd-localgov-help-menu">Help</h2>`
- XPath: `#block-bbd-localgov-help-menu`

**Failure 4:**
- First identified: 2026-12-28
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<h2 id="block-bbd-localgov-terms-menu">Terms</h2>`
- XPath: `#block-bbd-localgov-terms-menu`

**Failure 5:**
- First identified: 2026-12-28
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<h2>Google translate</h2>`
- XPath: `#block-bbd-localgov-gtranslate-block > h2`

*... and 2 more failures for this rule*

### https://beta.luton.gov.uk/

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner__content`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="banner__image">`
- XPath: `.banner--primary > .banner__image`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-localgov-title field--type-string field--label-hidden field__item">How can we help?</div>`
- XPath: `.field--name-localgov-title`

**Failure 5:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<input data-drupal-selector="edit-s" data-search-api-auto...="localgov_sitewide_se..." class="form-autocomplete fo..." data-autocomplete-pa...="/search_api_autocomp..." placeholder="Search" type="text" id="edit-s" name="s" value="" size="30" maxlength="128" required="required" ...>`
- XPath: `.beta-search-box > .views-exposed-form.block-localgov-search.block-localgov-sitewide-search-block > form > .js-form-item.form-item.js-form-type-search-api-autocomplete > .form-autocomplete.form-text.required`

### https://www.staffordshire.gov.uk/

#### Rule: [aria-allowed-role](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-12
- Message: ARIA role should be appropriate for the element
- HTML: `<button role="listitem" class="qc-cmp2-list-item-header" aria-label="Opt-Outs" aria-live="polite">`
- XPath: `.qc-cmp2-list-item-header`

#### Rule: [aria-command-name](https://dequeuniversity.com/rules/axe/4.14/aria-command-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: ARIA commands must have an accessible name
- HTML: `<div id="cbb" class="cbb" tabindex="0" role="button">`
- XPath: `#google_ads_iframe_\/31781941\/can_staffordshirecc_0`

#### Rule: [aria-required-parent](https://dequeuniversity.com/rules/axe/4.14/aria-required-parent?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Certain ARIA roles must be contained by particular parents
- HTML: `<button role="listitem" class="qc-cmp2-list-item-header" aria-label="Opt-Outs" aria-live="polite">`
- XPath: `.qc-cmp2-list-item-header`

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p class="css-jg567y">Opted In</p>`
- XPath: `div:nth-child(2) > .css-cf00qb > .css-jg567y`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p class="css-jg567y">Opted In</p>`
- XPath: `div:nth-child(3) > .css-cf00qb > .css-jg567y`

**Failure 3:**
- First identified: 2026-12-28
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p class="css-zg2wiq">We received a Global Privacy Control (GPC) signal from your browser and have applied your opt-out preferences.</p>`
- XPath: `.css-zg2wiq`

#### Rule: [link-name](https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a id="aw0" target="_blank" href="https://googleads.g...." onfocus="ss('aw0')" onmousedown="st('aw0')" onmouseover="ss('aw0')" onclick="ha('aw0')">`
- XPath: `#google_ads_iframe_\/31781941\/can_staffordshirecc_0`

#### Rule: [list](https://dequeuniversity.com/rules/axe/4.14/list?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <ul> and <ol> must only directly contain <li>, <script> or <template> elements
- HTML: `<ul class="qc-cmp2-consent-list css-12exy1k">`
- XPath: `.css-12exy1k`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h1>Welcome to Staffordshire</h1>`
- XPath: `h1`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="js-form-item form-item js-form-type-search-api-autocomplete form-item-s js-form-item-s">`
- XPath: `form[data-drupal-form-fields="edit-s--6,edit-type--6"] > .js-form-type-search-api-autocomplete.form-item-s.js-form-item-s`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-localgov-image field--type-entity-reference field--label-hidden field__item">`
- XPath: `.field--name-localgov-image`

**Failure 5:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div style="padding-right: 5px; font-size: 0.8em;">Advertisement</div>`
- XPath: `#div-gpt-ad-staffordshirecc-leaderboard-1-parent > div:nth-child(2)`

### https://www.merton.gov.uk

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<div class="lgd-region lgd-region--content-title region region-content-title">`
- XPath: `.lgd-region--content-title`

**Failure 2:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<div class="lgd-region lgd-region--content-title region region-content-title">`
- XPath: `.lgd-region--content-title`

### https://www.dumfriesandgalloway.gov.uk/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.solihull.gov.uk/

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-21
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner__content`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="banner__content-inner">`
- XPath: `.banner__content-inner`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="js-form-item form-item js-form-type-textfield form-item-s js-form-item-s">`
- XPath: `.js-form-type-textfield`

**Failure 5:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="banner__image">`
- XPath: `.banner__image`

### https://www.woking.gov.uk/

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <html> element must have a lang attribute
- HTML: `<html><head><title>403 Forbidden</title></head> <body> <center><h1>403 Forbidden</h1></center>         </body></html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should have one main landmark
- HTML: `<html><head><title>403 Forbidden</title></head> <body> <center><h1>403 Forbidden</h1></center>         </body></html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<center><h1>403 Forbidden</h1></center>`
- XPath: `center`

### https://www.erewash.gov.uk/

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-28
- Message: Document should have one main landmark
- HTML: `<html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<h1>403 ERROR</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<h2>The request could not be satisfied.</h2>`
- XPath: `h2`

**Failure 3:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<pre>Generated by cloudfront (CloudFront) Request ID: tRfKZKKmaCwAvzzEzUb7iwrUqZ4-f_D2TlDL-vkGwTst2FJk_3jhLg== </pre>`
- XPath: `pre`

### https://www.northtyneside.gov.uk/

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should have one main landmark
- HTML: `<html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h1>403 ERROR</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h2>The request could not be satisfied.</h2>`
- XPath: `h2`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<pre>Generated by cloudfront (CloudFront) Request ID: P159fjTqQIfgQHLpL8yGuyQdl_sgi3OdSZmG9Pko5R7v23toey41Qg== </pre>`
- XPath: `pre`

### https://www.galway.ie/

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button aria-label="Open accessibility overlay" class="reciteme__trigger">   Accessibility tools </button>`
- XPath: `.reciteme__trigger`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="banner__image">`
- XPath: `.banner__image`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h1>`
- XPath: `h1`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div data-drupal-wrapper-selector="edit-s" class="js-form-item form-item js-form-type-textfield form-item-s js-form-item-s">`
- XPath: `.js-form-item`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a aria-label="Back to top" class="back-to-top" data-min-content-viewport-ratio="1.5" href="#main-content" hidden="" data-once="back-to-top">`
- XPath: `.back-to-top`

#### Rule: [scrollable-region-focusable](https://dequeuniversity.com/rules/axe/4.14/scrollable-region-focusable?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.1.1](https://www.w3.org/WAI/WCAG22/Understanding/keyboard), [SC 2.1.3](https://www.w3.org/WAI/WCAG22/Understanding/keyboard-no-exception) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Scrollable region must have keyboard access
- HTML: `<div id="uc-cmp-description" class="overflow">`
- XPath: `#usercentrics-cmp-ui,#uc-cmp-description`

### https://www.gedling.gov.uk

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button type="submit" class="bbd-translation-go notranslate" aria-label="Submit translation request">Go</button>`
- XPath: `.bbd-translation-go`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner__content`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="/translation-disclaimer">Translation disclaimer</a>`
- XPath: `a[href$="translation-disclaimer"]`

### https://haringey.gov.uk/

#### Rule: [landmark-no-duplicate-banner](https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should not have more than one banner landmark
- HTML: `<header class="lgd-header" data-once="allStickyHeaders">`
- XPath: `.lgd-header`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<div class="search-block-form block block-search block-search-form-block" data-drupal-selector="search-block-form" id="block-searchform" role="search">`
- XPath: `#block-searchform`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">   Skip to main content </a>`
- XPath: `.focusable`

### https://www.newport.gov.uk/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://carlow.ie/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Heading levels should only increase by one
- HTML: `<h3 class="box-link__title">     <a class="box-link__link" href="/planning-and-building/development-management/planning-permission">               Online Planning     </a>   </h3>`
- XPath: `.box-links-listing__list-item.lgd-row__one-quarter:nth-child(1) > .box-link.paragraph--type--localgov-box-link > .box-link__title`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

### https://www.londoncouncils.gov.uk/

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-28
- Message: Document should have one main landmark
- HTML: `<html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<h1>403 ERROR</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<h2>The request could not be satisfied.</h2>`
- XPath: `h2`

**Failure 3:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<pre>Generated by cloudfront (CloudFront) Request ID: JoV2MHklc_IDbTue96eCDEOQpsGsvennBs4UZx3ZVsSivK2hxUXNxg== </pre>`
- XPath: `pre`

### https://www.rbwm.gov.uk/

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://mailchi.mp/rbwm.gov.uk/residentnewsletter" class="field-group-link feature-card ext" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener noreferrer" title="(opens in a new window)">`
- XPath: `.field__item:nth-child(1) > .paragraph--type--feature-card.bg-colour-purple.paragraph > .feature-card.ext[title="(opens in a new window)"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://rbwm.moderngov.co.uk/mgMemberIndex.aspx?bcr=1" class="field-group-link feature-card ext" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener noreferrer" title="(opens in a new window)">`
- XPath: `.field__item:nth-child(3) > .paragraph--type--feature-card.bg-colour-purple.paragraph > .feature-card.ext[title="(opens in a new window)"]`

**Failure 3:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://rbwm.moderngov.co.uk/uuCoverPage.aspx?bcr=1" class="field-group-link feature-card ext" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener noreferrer" title="(opens in a new window)">`
- XPath: `.field__item:nth-child(4) > .paragraph--type--feature-card.bg-colour-purple.paragraph > .feature-card.ext[title="(opens in a new window)"]`

**Failure 4:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://rbwm.moderngov.co.uk/mgEPetitionListDisplay.aspx?bcr=1" class="field-group-link feature-card ext" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener noreferrer" title="(opens in a new window)">`
- XPath: `.field__item:nth-child(5) > .paragraph--type--feature-card.bg-colour-purple.paragraph > .feature-card.ext[title="(opens in a new window)"]`

**Failure 5:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://rbwm.moderngov.co.uk/mgParishCouncilDetails.aspx?bcr=1" class="field-group-link feature-card ext" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener noreferrer" title="(opens in a new window)">`
- XPath: `.field__item:nth-child(6) > .paragraph--type--feature-card.bg-colour-purple.paragraph > .feature-card.ext[title="(opens in a new window)"]`

*... and 1 more failures for this rule*

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner__content`

### https://schools.essex.gov.uk/

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<a href="https://eur02.safeli..." class="ext" data-extlink="" target="_blank" rel="noopener noreferrer" title="(opens in a new wind...">`
- XPath: `p > a[data-extlink=""][rel="noopener noreferrer"][title="(opens in a new window)"]`

#### Rule: [landmark-no-duplicate-contentinfo](https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-contentinfo?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should not have more than one contentinfo landmark
- HTML: `<div class="eu-cookie-compliance-banner eu-cookie-compliance-banner-info eu-cookie-compliance-banner--categories cookies-notice" role="contentinfo" aria-label="cookienotice" aria-hidden="false">`
- XPath: `.eu-cookie-compliance-banner`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="banner__image">`
- XPath: `.banner__image`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h1 class="page-title">Essex Schools InfoLink</h1>`
- XPath: `h1`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<input data-drupal-selector="edit-s" placeholder="Search" type="text" id="edit-s" name="s" value="" size="30" maxlength="128" class="form-text required" required="required" data-once="essex-search-tooltip">`
- XPath: `#edit-s`

### https://laois.ie/

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p>Your links to community and updates!</p>`
- XPath: `.lgd-page-section--bg-colour-6.lgd-page-section--padding-top-largest.lgd-page-section--padding-bottom-medium > .padding-horizontal.lgd-container > .layout--onecol.layout.lgd-row > .layout__region--content.lgd-row__full.layout__region > .text > .field--name-localgov-text.field--type-text-long.field--label-hidden > p`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span>Notification of Temporary Traffic Management at the following location R433 Ballacolla Road, Co. Laois</span>`
- XPath: `.views-row:nth-child(1) > .lgd-teaser.lgd-teaser--localgov-news-article.node--type-localgov-news-article > .lgd-teaser__content.lgd-teaser__content--localgov-news-article > h3 > a[rel="bookmark"] > span`

**Failure 3:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span>Notification of Temporary Traffic Management at the following location The Hermitage, Portlaoise, Co. Laois.</span>`
- XPath: `.views-row:nth-child(2) > .lgd-teaser.lgd-teaser--localgov-news-article.node--type-localgov-news-article > .lgd-teaser__content.lgd-teaser__content--localgov-news-article > h3 > a[rel="bookmark"] > span`

**Failure 4:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span>Notification for Temporary Traffic Management Arrangements on the N80 at Tonduff, Abbeyleix, Co. Laois.</span>`
- XPath: `.views-row:nth-child(3) > .lgd-teaser.lgd-teaser--localgov-news-article.node--type-localgov-news-article > .lgd-teaser__content.lgd-teaser__content--localgov-news-article > h3 > a[rel="bookmark"] > span`

**Failure 5:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span>Fógra go mbeidh Bainistíocht Tráchta Sealadach ar an L-71764 Béal Locha,&nbsp;Cúil an tSúdaire, Co. Laoise</span>`
- XPath: `.views-row:nth-child(4) > .lgd-teaser.lgd-teaser--localgov-news-article.node--type-localgov-news-article > .lgd-teaser__content.lgd-teaser__content--localgov-news-article > h3 > a[rel="bookmark"] > span`

*... and 1 more failures for this rule*

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="banner__image">`
- XPath: `.banner__image`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-field-banner-text field--type-text-long field--label-hidden field__item"><h2>Welcome to</h2><h1>Laois County Council</h1><p>How can we help you?</p></div>`
- XPath: `.field--name-field-banner-text`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="js-form-item form-item js-form-type-textfield form-item-s js-form-item-s">`
- XPath: `.js-form-item`

### https://southwark.gov.uk

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://services.southwark.gov.uk/mysouthwark/" class="ext" data-extlink="" target="_blank" rel="noopener noreferrer" title="(opens in a new window)" aria-label="(opens in a new window)">`
- XPath: `.menu--main > .menu-item > a[aria-label="(opens in a new window)"][title="(opens in a new window)"][data-extlink=""]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://moderngov.southwark.gov.uk/mgMemberIndex.aspx?bcr=1" class="ext" data-extlink="" target="_blank" rel="noopener noreferrer" title="(opens in a new window)" aria-label="(opens in a new window)">`
- XPath: `.menu-item:nth-child(3) > a[aria-label="(opens in a new window)"][title="(opens in a new window)"][data-extlink=""]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a target="_blank" href="https://translate.google.com/" class="google-translate-icon ext" aria-label="powered by Google Translate" data-extlink="" rel="noopener noreferrer" title="(opens in a new window)">`
- XPath: `.google-translate-icon`

### https://www.royalgreenwich.gov.uk/

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should have one main landmark
- HTML: `<html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h1>403 ERROR</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h2>The request could not be satisfied.</h2>`
- XPath: `h2`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<pre>Generated by cloudfront (CloudFront) Request ID: 7Aq9bTMmT9l2C043_7KVv1ZvNVLiwK2tqMtCjvVPC3lJov1Jl8Sgng== </pre>`
- XPath: `pre`

### https://northumberland.gov.uk/

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span class="date">26 November 2026</span>`
- XPath: `.view-ncc-homepage-news-featured-items-with-image > .view-content > .views-row:nth-child(1) > article > .card-item-link > .content > .date`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span class="date">15 November 2026</span>`
- XPath: `a[href$="consultations-and-events"] > .content > .date`

**Failure 3:**
- First identified: 2026-12-28
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span class="date">21 December 2026</span>`
- XPath: `a[href$="beware-cons-christmas-1"] > .content > .date`

**Failure 4:**
- First identified: 2026-12-21
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span class="date">23 December 2026</span>`
- XPath: `.view-ncc-homepage-news-items-with-image > .view-content > .views-row:nth-child(1) > article > .card-item-link > .content > .date`

**Failure 5:**
- First identified: 2026-12-21
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span class="date">22 December 2026</span>`
- XPath: `.view-ncc-homepage-news-items-with-image > .view-content > .views-row:nth-child(2) > article > .card-item-link > .content > .date`

*... and 2 more failures for this rule*

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div id="silktide-banner" class="bottomRight">`
- XPath: `#silktide-banner`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="hero__overlay">`
- XPath: `.hero__overlay`

### https://galwaycity.ie/

#### Rule: [page-has-heading-one](https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Page should contain a level-one heading
- HTML: `<html lang="en" dir="ltr" class="sticky-header-html js" style="--lgd-sticky-header-position: 0px; --lgd-sticky-header-height: 100px;">`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="lgd-region lgd-region--banner region region-banner">`
- XPath: `.lgd-region--banner`

### https://www.ipswich.gov.uk/

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="lgd-region lgd-region--banner region region-banner">`
- XPath: `.lgd-region--banner`

### https://www.eastcambs.gov.uk

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-21
- Message: <html> element must have a lang attribute
- HTML: `<html><head><title>403 Forbidden</title></head> <body> <center><h1>403 Forbidden</h1></center>         </body></html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-21
- Message: Document should have one main landmark
- HTML: `<html><head><title>403 Forbidden</title></head> <body> <center><h1>403 Forbidden</h1></center>         </body></html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-21
- Message: All page content should be contained by landmarks
- HTML: `<center><h1>403 Forbidden</h1></center>`
- XPath: `center`

### https://www.tamworth.gov.uk

#### Rule: [page-has-heading-one](https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Page should contain a level-one heading
- HTML: `<html lang="en" dir="ltr" class="sticky-header-html js" style="--lgd-sticky-header-position: 0px; --lgd-sticky-header-height: 116px;">`
- XPath: `html`

**Failure 2:**
- First identified: 2026-12-15
- Message: Page should contain a level-one heading
- HTML: `<html lang="en" class="overflow-hidden h-full w-full">`
- XPath: `#connect-frame`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-15
- Message: All page content should be contained by landmarks
- HTML: `<div class="lgd-region lgd-region--banner region region-banner">`
- XPath: `.lgd-region--banner`

### https://argyll-bute.gov.uk/

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: Images must have alternative text
- HTML: `<img loading="lazy" src="/sites/default/files/styles/localgov_newsroom_teaser/public/migrated_files/hands-g151312231_1920_0.jpg?itok=trMDB2K-" width="360" height="200" data-once="allImages">`
- XPath: `.views-row:nth-child(3) > .views-field-field-media-image.views-field > .field-content > a[hreflang="en"] > img[width="360"][loading="lazy"][height="200"]`

#### Rule: [link-name](https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: Links must have discernible text
- HTML: `<a href="/news/2026/dec/financial-help-and-energy-advice-households-argyll-and-bute" hreflang="en"><img loading="lazy" src="/sites/default/files/styles/localgov_newsroom_teaser/public/migrated_files/hands-g151312231_1920_0.jpg?itok=trMDB2K-" width="360" height="200" data-once="allImages">  </a>`
- XPath: `.views-row:nth-child(3) > .views-field-field-media-image.views-field > .field-content > a[hreflang="en"]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

### https://www.canterbury.gov.uk/

#### Rule: [label-title-only](https://dequeuniversity.com/rules/axe/4.14/label-title-only?application=playwright)
**Impact**: serious

**Failure 1:**
- First identified: 2026-12-28
- Message: Form elements should have a visible label
- HTML: `<input title="Search" autocomplete="off" data-drupal-selector="edit-search-query" type="text" id="edit-search-query--5" name="search_query" value="" size="60" maxlength="128" placeholder="Search" class="form-text required" required="required" aria-required="true">`
- XPath: `#edit-search-query--5`

**Failure 2:**
- First identified: 2026-12-28
- Message: Form elements should have a visible label
- HTML: `<input title="Search" autocomplete="off" data-drupal-selector="edit-search-query" type="text" id="edit-search-query--6" name="search_query" value="" size="60" maxlength="128" placeholder="Search" class="form-text required" required="required" aria-required="true">`
- XPath: `#edit-search-query--6`

#### Rule: [landmark-no-duplicate-contentinfo](https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-contentinfo?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should not have more than one contentinfo landmark
- HTML: `<div class="eu-cookie-compliance-banner eu-cookie-compliance-banner-info eu-cookie-compliance-banner--categories cookies-notice" role="contentinfo" aria-label="cookienotice" aria-hidden="false">`
- XPath: `.eu-cookie-compliance-banner`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner__content`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="banner__image">`
- XPath: `.banner__image`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-localgov-title field--type-string field--label-above field__item"> 	<h1>Welcome to 		<span class="banner-title-name">Canterbury</span> 	</h1></div>`
- XPath: `.field--name-localgov-title`

**Failure 5:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<div class="js-form-item form-item js-form-type-textfield form-item-search-query js-form-item-search-query form-no-label">`
- XPath: `#batch-job-form--6 > .js-form-item.form-item.js-form-type-textfield`

### https://cumberland.gov.uk/

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h1>Welcome to Cumberland</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div data-drupal-wrapper-selector="edit-s" class="js-form-item form-item js-form-type-textfield form-item-s js-form-item-s">`
- XPath: `.js-form-type-textfield`

### https://www.easthants.gov.uk/

#### Rule: [aria-allowed-role](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-21
- Message: ARIA role should be appropriate for the element
- HTML: `<article class="js-localgov-alert-banner localgov-alert-banner localgov-alert-banner--announcement localgov-alert-banner--homepage localgov-alert-banner--has-link" data-dismiss-alert-token="alert-116--2ea30a700ce9bbabeacab8c5fa82f7cd5ab069e6" role="alert" data-once="allAlertBanners">`
- XPath: `.js-localgov-alert-banner`

**Failure 2:**
- First identified: 2026-12-21
- Message: ARIA role should be appropriate for the element
- HTML: `<article class="js-localgov-alert-banner localgov-alert-banner localgov-alert-banner--announcement localgov-alert-banner--homepage localgov-alert-banner--has-link" data-dismiss-alert-token="alert-116--2ea30a700ce9bbabeacab8c5fa82f7cd5ab069e6" role="alert" data-once="allAlertBanners">`
- XPath: `.js-localgov-alert-banner`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-field-landing-banner field--type-entity-reference field--label-hidden field__item">`
- XPath: `.field--name-field-landing-banner`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div id="block-ehdc-theme-homepagebannercontent" class="block block-block-content block-block-content11a73b7a-c7d1-4bc7-9f28-d2a74be1554b">`
- XPath: `#block-ehdc-theme-homepagebannercontent`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<input placeholder="Search" data-drupal-selector="edit-s" data-search-api-auto...="localgov_sitewide_se..." class="form-autocomplete fo..." data-autocomplete-pa...="/search_api_autocomp..." type="text" id="edit-s" name="s" value="" size="30" maxlength="128" required="required" ...>`
- XPath: `#edit-s`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-field-landing-banner field--type-entity-reference field--label-hidden field__item">`
- XPath: `.field--name-field-landing-banner`

### https://www.essex.gov.uk/

#### Rule: [label-title-only](https://dequeuniversity.com/rules/axe/4.14/label-title-only?application=playwright)
**Impact**: serious

**Failure 1:**
- First identified: 2026-12-12
- Message: Form elements should have a visible label
- HTML: `<input title="Enter the terms you ..." autocomplete="off" placeholder="Search Essex County ..." onfocus="this.placeholder = '..." onblur="this.placeholder = '..." data-drupal-selector="edit-search-keys" type="text" id="edit-search-keys" name="search_keys" value="" size="60" maxlength="128" ...>`
- XPath: `#edit-search-keys`

#### Rule: [landmark-no-duplicate-contentinfo](https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-contentinfo?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should not have more than one contentinfo landmark
- HTML: `<div class="eu-cookie-compliance-banner eu-cookie-compliance-banner-info eu-cookie-compliance-banner--categories cookies-notice" role="contentinfo" aria-label="cookienotice" aria-hidden="false">`
- XPath: `.eu-cookie-compliance-banner`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="banner__image">`
- XPath: `.banner__image`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h1 class="page-title">Welcome to Essex</h1>`
- XPath: `h1`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h2>Search</h2>`
- XPath: `#block-ecc-theme-gov-cludosearchblock > h2`

### https://www.lbhf.gov.uk/

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button class="lgd-header__toggle lgd-header__toggle--primary" data-target="lgd-header__nav--primary" aria-controls="lgd-header__nav--primary" aria-expanded="false" aria-label="Toggle Primary Navigation" data-header-aside-menu="">`
- XPath: `.lgd-header__toggle--primary`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<div data-parent-id="our-services-id" class="lgd-header__nav lbhf-header-drawer-item lbhf-header-drawer-item__sm" id="our-services-drawer" tabindex="-1" aria-labelledby="our-services-id" role="region">`
- XPath: `#our-services-drawer`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<button class="lbhf-menu-horizontal-header__link lbhf-menu-horizontal-header__link--chevron closed">                 <span>Menu</span>               </button>`
- XPath: `.lbhf-menu-horizontal-header__link`

**Failure 2:**
- First identified: 2026-12-12
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="/apply-it" data-drupal-link-system-path="node/6440">Apply for it</a>`
- XPath: `#our-services-drawer > .navigation--lbhf-do-it-online.block-menu[aria-labelledby="block-doitonline-menu"] > .menu--lbhf_do_it_online.menu > .menu-item:nth-child(1) > a[href$="apply-it"][data-drupal-link-system-path="node/6440"]`

**Failure 3:**
- First identified: 2026-12-12
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="/book-it" data-drupal-link-system-path="node/6437">Book it</a>`
- XPath: `#our-services-drawer > .navigation--lbhf-do-it-online.block-menu[aria-labelledby="block-doitonline-menu"] > .menu--lbhf_do_it_online.menu > .menu-item:nth-child(2) > a[href$="book-it"][data-drupal-link-system-path="node/6437"]`

**Failure 4:**
- First identified: 2026-12-12
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="/check-it" data-drupal-link-system-path="node/6439">Check it</a>`
- XPath: `#our-services-drawer > .navigation--lbhf-do-it-online.block-menu[aria-labelledby="block-doitonline-menu"] > .menu--lbhf_do_it_online.menu > .menu-item:nth-child(3) > a[href$="check-it"][data-drupal-link-system-path="node/6439"]`

**Failure 5:**
- First identified: 2026-12-12
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="/secure-online-payments" data-drupal-link-system-path="node/6423">Pay it</a>`
- XPath: `#our-services-drawer > .navigation--lbhf-do-it-online.block-menu[aria-labelledby="block-doitonline-menu"] > .menu--lbhf_do_it_online.menu > .menu-item:nth-child(4) > a[href$="secure-online-payments"][data-drupal-link-system-path="node/6423"]`

*... and 44 more failures for this rule*

### https://www.hart.gov.uk/

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-21
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-21
- Message: Document should have one main landmark
- HTML: `<html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-21
- Message: All page content should be contained by landmarks
- HTML: `<h1>403 ERROR</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-21
- Message: All page content should be contained by landmarks
- HTML: `<h2>The request could not be satisfied.</h2>`
- XPath: `h2`

**Failure 3:**
- First identified: 2026-12-21
- Message: All page content should be contained by landmarks
- HTML: `<pre>Generated by cloudfront (CloudFront) Request ID: qSNBW2CsaX96TX9XObLYCeElMWOoZQtfmjDqFEX4VmX1CFU0rWDnlw== </pre>`
- XPath: `pre`

### https://www.havant.gov.uk/

#### Rule: [aria-allowed-role](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-28
- Message: ARIA role should be appropriate for the element
- HTML: `<article class="js-localgov-alert-banner localgov-alert-banner localgov-alert-banner--announcement localgov-alert-banner--homepage localgov-alert-banner--no-link" data-dismiss-alert-token="alert-54--90978e288b56cdd6c986856a9ffdb218abdb5a96" role="alert" data-once="allAlertBanners">`
- XPath: `.js-localgov-alert-banner`

#### Rule: [aria-dialog-name](https://dequeuniversity.com/rules/axe/4.14/aria-dialog-name?application=playwright)
**Impact**: serious

**Failure 1:**
- First identified: 2026-12-12
- Message: ARIA dialog and alertdialog nodes should have an accessible name
- HTML: `<div id="prefix-overlay-outer" tabindex="0" role="dialog" aria-labelledby="#prefix-overlay-header" aria-describedby="#prefix-overlay-step1" style="height: 349px;">`
- XPath: `#prefix-overlay-outer`

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<div class="field field--name-localgov-news-date field--type-datetime field--label-hidden field__item">23 December 2026</div>`
- XPath: `.views-row:nth-child(1) > a[rel="bookmark"] > .wlgd-news-card > .node--type-localgov-news-article.node--view-mode-news-list.node > .field--name-localgov-news-date.field--type-datetime.field--label-hidden`

**Failure 2:**
- First identified: 2026-12-28
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<div class="field field--name-localgov-news-date field--type-datetime field--label-hidden field__item">17 December 2026</div>`
- XPath: `.views-row:nth-child(2) > a[rel="bookmark"] > .wlgd-news-card > .node--type-localgov-news-article.node--view-mode-news-list.node > .field--name-localgov-news-date.field--type-datetime.field--label-hidden`

**Failure 3:**
- First identified: 2026-12-28
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<div class="field field--name-localgov-news-date field--type-datetime field--label-hidden field__item">11 December 2026</div>`
- XPath: `.views-row:nth-child(3) > a[rel="bookmark"] > .wlgd-news-card > .node--type-localgov-news-article.node--view-mode-news-list.node > .field--name-localgov-news-date.field--type-datetime.field--label-hidden`

**Failure 4:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<a href="/news">See More News</a>`
- XPath: `a[href$="news"]`

**Failure 5:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<button class="more-services lgd-header__toggle-icon">Show more services</button>`
- XPath: `.more-services`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-field-landing-banner field--type-entity-reference field--label-hidden field__item">`
- XPath: `.field--name-field-landing-banner`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div id="block-havant-theme-homepagebannercontent" class="block block-block-content block-block-content11a73b7a-c7d1-4bc7-9f28-d2a74be1554b">`
- XPath: `#block-havant-theme-homepagebannercontent`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<input placeholder="Search" data-drupal-selector="edit-s" type="text" id="edit-s" name="s" value="" size="30" maxlength="128" class="form-text required" required="required" aria-required="true">`
- XPath: `#edit-s`

### https://www.northyorks.gov.uk/

#### Rule: [label-title-only](https://dequeuniversity.com/rules/axe/4.14/label-title-only?application=playwright)
**Impact**: serious

**Failure 1:**
- First identified: 2026-12-28
- Message: Form elements should have a visible label
- HTML: `<input title="Search" data-drupal-selector="edit-keys" placeholder="Search our website" id="edit-keys--l33ac62A9X0" type="search" name="keys" value="" size="15" maxlength="128" class="form-search" style="background: rgb(255, 255, 255);">`
- XPath: `#edit-keys--l33ac62A9X0`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-21
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.visually-hidden`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div id="block-nyccfrontpagequickactions" class="frontpage-quickactions block block-block-content block-block-contentc440986d-db47-4f2c-9348-b3ac6b93a7d7">`
- XPath: `#block-nyccfrontpagequickactions`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner__content`


## Accessibility assessment coverage

**Automated accessibility findings are evidence, not proof of conformance.** Automated rules evaluate specific conditions and do not establish that a WCAG success criterion is met.

- Catalogue: `wcag-spine-2.2-2026-11-26`
- Conformance target: WCAG 2.2, Level AA
- Criteria with a mapped automated rule: 48 of 86
- Criteria where a rule produced a result: 28 of 86
- Criteria with no mapped automated rule: 38 of 86
- Criteria with a manual procedure: 39 of 86
- Criteria with a recorded human assessment: 0 in this report

No human assessment records are stored in the scan artifacts. The downloadable HTML report contains guided manual procedures and an assessment workspace that stores records in your browser or in a JSON file you export. Manual testing may also have been performed elsewhere and is not recorded here.

Limitations of this scan's automation:

- axe failed on 2 page(s); its results are partial.
- ALFA failed on 2 page(s); its results are partial.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.
- Every accepted page was scanned.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 1845
- Correlated issues (2+ engines, same resolved target): 12
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 12
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 20
- Related but distinct findings: 0
- Target disagreements: 4
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 1797

### Observations per page and engine

| Page | alfa | axe |
|:---|---:---:|---:|
| https://www.leeds.gov.uk/ | 163 | 0 |
| https://www.gedling.gov.uk/ | 110 | 3 |
| https://www.southwark.gov.uk/ | 109 | 4 |
| https://www.clarecoco.ie/ | 105 | 7 |
| https://www.merton.gov.uk/ | 95 | 2 |
| https://carlow.ie/ | 91 | 2 |
| https://www.easthants.gov.uk/ | 68 | 8 |
| https://www.canterbury.gov.uk/ | 62 | 8 |
| https://www.galway.ie/en | 64 | 6 |
| https://www.northumberland.gov.uk/ | 53 | 10 |
| https://www.cumberland.gov.uk/ | 58 | 2 |
| https://laois.ie/ | 46 | 10 |
| https://www.havant.gov.uk/ | 46 | 10 |
| https://www.staffordshire.gov.uk/ | 43 | 13 |
| https://www.lbhf.gov.uk/ | 3 | 52 |
| https://www.luton.gov.uk/ | 50 | 5 |
| https://www.solihull.gov.uk/ | 50 | 5 |
| https://www.argyll-bute.gov.uk/ | 47 | 3 |
| https://haringey.gov.uk/ | 42 | 3 |
| https://www.essex.gov.uk/ | 37 | 6 |
| https://www.kingston.gov.uk/ | 43 | 0 |
| https://www.northyorks.gov.uk/ | 33 | 4 |
| https://schools.essex.gov.uk/ | 30 | 6 |
| https://www.ipswich.gov.uk/ | 32 | 1 |
| https://www.tamworth.gov.uk/ | 29 | 3 |

### Correlated findings

#### ACT bc659a — https://www.dumfriesandgalloway.gov.uk/

- Target: `dom:v1:420576eb169d8a134678b2b7e49c25831b73ca9d1246499b742b402ca771f2b2:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/7/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/7/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/7/alfa/failures/0` |

#### ACT b5c3f8 — https://www.eastcambs.gov.uk/

- Target: `dom:v1:82d3edd2b884067e419a2caab78b38d42a8785821b77aa10064a0044d23d3f0a:/html[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/28/alfa/failures/0` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/28/axe/failures/0` |

#### ACT b5c3f8 — https://www.erewash.gov.uk/

- Target: `dom:v1:b3bb11f0cc83888b7e865617eaa7e5322c0fa8ca7cc641c0c7c458660d0ef662:/html[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/11/alfa/failures/0` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/11/axe/failures/0` |

#### ACT 2ee8b8 — https://www.galway.ie/en

- Target: `dom:v1:6efd0d906c46a28c6cf9726c2d66dc635fe32c4bdb1c697502a556c17d1737ee:/html[1]/body[1]/div[1]/header[1]/div[1]/div[2]/button[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label-content-name-mismatch` | `.reciteme__trigger` | css | `report.json#/results/14/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/div[1]/header[1]/div[1]/div[2]/button[1]` | xpath-absolute | `report.json#/results/14/alfa/failures/49` |

#### ACT 2ee8b8 — https://www.gedling.gov.uk/

- Target: `dom:v1:7cd7384aedd43a2d9e699618e4002cf8863d56cc57654de94a5355d4a34b1056:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/button[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/button[1]` | xpath-absolute | `report.json#/results/15/alfa/failures/40` |
| axe | `label-content-name-mismatch` | `.bbd-translation-go` | css | `report.json#/results/15/axe/failures/0` |

#### ACT b5c3f8 — https://www.hart.gov.uk/

- Target: `dom:v1:6ff49b602cc49f2a758d53186e05debe9d8267f278532b77d4d986bbf88585fa:/html[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/37/alfa/failures/0` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/37/axe/failures/0` |

#### ACT b5c3f8 — https://www.londoncouncils.gov.uk/

- Target: `dom:v1:4d16412aa3c2c19af82320b9ac767a878012d0804dbd7d0e45b0bb274877dcde:/html[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/19/alfa/failures/0` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/19/axe/failures/0` |

#### ACT bc659a — https://www.newport.gov.uk/

- Target: `dom:v1:967e7a0015041abbfe8b9aadf06612e4ae65b5620fcfebb82b543120ecf9c07e:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/17/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/17/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/17/axe/failures/0` |

#### ACT b5c3f8 — https://www.northtyneside.gov.uk/

- Target: `dom:v1:86b4394f241124e79bcdfa95725d3c963510ff1a758bc8ef635b901d1b89ae6e:/html[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `html-has-lang` | `html` | css | `report.json#/results/12/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/12/alfa/failures/0` |

#### ACT b5c3f8 — https://www.royalgreenwich.gov.uk/

- Target: `dom:v1:bd44ce8fd7be503ecdced20ede4f70a91c858df0aa48ef23d1b4da2aa640f6a8:/html[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `html-has-lang` | `html` | css | `report.json#/results/24/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/24/alfa/failures/0` |

#### ACT ff89c9 — https://www.staffordshire.gov.uk/

- Target: `dom:v1:5dd777a9e1d939d31184e3a50bbeee141d752c17b4220327179fc03e4521ba7e:/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/button[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: ff89c9
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `aria-required-parent` | `.qc-cmp2-list-item-header` | css | `report.json#/results/3/axe/failures/2` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r42` | `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/button[1]` | xpath-absolute | `report.json#/results/3/alfa/failures/11` |

#### ACT b5c3f8 — https://www.woking.gov.uk/

- Target: `dom:v1:82d3edd2b884067e419a2caab78b38d42a8785821b77aa10064a0044d23d3f0a:/html[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/9/alfa/failures/0` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/9/axe/failures/0` |

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT 09o5cg — https://www.clarecoco.ie/
  - Target: `dom:v1:9e243d0de59185ce1d1c812d2bd35bc77a9b86f03bd8816e2cf1e1ae4d2683dc:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 09o5cg — https://www.clarecoco.ie/
  - Target: `dom:v1:9e243d0de59185ce1d1c812d2bd35bc77a9b86f03bd8816e2cf1e1ae4d2683dc:/html[1]/body[1]/div[3]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 09o5cg — https://www.staffordshire.gov.uk/
  - Target: `dom:v1:5dd777a9e1d939d31184e3a50bbeee141d752c17b4220327179fc03e4521ba7e:/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/p[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 09o5cg — https://www.northumberland.gov.uk/
  - Target: `dom:v1:343a612bd4edb9c5a46bc5a8287fcc479ecc83ef26b36ef15d6de67d0c447f8d:/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/article[1]/a[1]/div[2]/span[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 09o5cg — https://www.clarecoco.ie/
  - Target: `dom:v1:9e243d0de59185ce1d1c812d2bd35bc77a9b86f03bd8816e2cf1e1ae4d2683dc:/html[1]/body[1]/div[3]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/h2[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 09o5cg — https://laois.ie/
  - Target: `dom:v1:527b670058b5ab7d2bae3a0fe418918dccadd63a45bd24440f55493f281ab719:/html[1]/body[1]/div[4]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[7]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/p[1]/a[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 09o5cg — https://www.northumberland.gov.uk/
  - Target: `dom:v1:343a612bd4edb9c5a46bc5a8287fcc479ecc83ef26b36ef15d6de67d0c447f8d:/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/a[1]/div[2]/span[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 09o5cg — https://www.clarecoco.ie/
  - Target: `dom:v1:9e243d0de59185ce1d1c812d2bd35bc77a9b86f03bd8816e2cf1e1ae4d2683dc:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[3]/h2[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 09o5cg — https://www.clarecoco.ie/
  - Target: `dom:v1:9e243d0de59185ce1d1c812d2bd35bc77a9b86f03bd8816e2cf1e1ae4d2683dc:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/h2[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 2ee8b8 — https://www.kingston.gov.uk/
  - Target: `dom:v1:f34affaeb12e43823d9ae8b8bd89ec26a1d9e807ef97320cd954bb789701e608:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/form[1]/div[1]/button[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r14)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 09o5cg — https://www.havant.gov.uk/
  - Target: `dom:v1:233f3561ffb2f78715392838a6ac54495012285e0c7f1bc739bf1b9c1d161e9c:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/a[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 2ee8b8 — https://www.rbwm.gov.uk/
  - Target: `dom:v1:769cf6888df8e3ea66171a9a0f661c5c0d25896c40e8445a149df9433cb14b60:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/span[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT bisz58 — https://www.newport.gov.uk/
  - Target: `dom:v1:967e7a0015041abbfe8b9aadf06612e4ae65b5620fcfebb82b543120ecf9c07e:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bc4a75 — https://www.staffordshire.gov.uk/
  - Target: `dom:v1:5dd777a9e1d939d31184e3a50bbeee141d752c17b4220327179fc03e4521ba7e:/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r68)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access, AccessLint.
- ACT 09o5cg — https://www.havant.gov.uk/
  - Target: `dom:v1:233f3561ffb2f78715392838a6ac54495012285e0c7f1bc739bf1b9c1d161e9c:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[10]/div[1]/button[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 2ee8b8 — https://www.lbhf.gov.uk/
  - Target: `dom:v1:b687e8eb2ae16fe002c59382ccb2ccb5cae64441893042e4a2ee8f4c9b0bbc1e:/html[1]/body[1]/div[2]/div[1]/div[1]/header[1]/div[1]/div[3]/div[2]/button[2]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 09o5cg — https://laois.ie/
  - Target: `dom:v1:527b670058b5ab7d2bae3a0fe418918dccadd63a45bd24440f55493f281ab719:/html[1]/body[1]/div[4]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT bisz58 — https://www.dumfriesandgalloway.gov.uk/
  - Target: `dom:v1:420576eb169d8a134678b2b7e49c25831b73ca9d1246499b742b402ca771f2b2:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 09o5cg — https://www.clarecoco.ie/
  - Target: `dom:v1:9e243d0de59185ce1d1c812d2bd35bc77a9b86f03bd8816e2cf1e1ae4d2683dc:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[2]/h2[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 09o5cg — https://www.clarecoco.ie/
  - Target: `dom:v1:9e243d0de59185ce1d1c812d2bd35bc77a9b86f03bd8816e2cf1e1ae4d2683dc:/html[1]/body[1]/div[3]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/h2[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r111` | 816 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r66` | 288 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r73` | 160 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r57` | 111 |
| axe | `region` | 81 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r74` | 73 |
| axe | `target-size` | 51 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r69` | 31 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r78` | 31 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r61` | 23 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r87` | 23 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r80` | 19 |
| axe | `landmark-one-main` | 7 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r79` | 5 |
| axe | `aria-allowed-role` | 4 |
| … | 15 more engine/rule pairs | |

### Target disagreements

- act:09o5cg on https://www.clarecoco.ie/: 7 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:09o5cg on https://www.northumberland.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:09o5cg on https://laois.ie/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:09o5cg on https://www.havant.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.

### Related but distinct

No target had two different failure mechanisms reported.

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [09o5cg — Text has enhanced contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/)

- W3C ACT rule: [09o5cg](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/) (proposed)
- WCAG: 1.4.6
- Engines mapped: axe, accesslint
- Engines reporting: axe
- Findings: 29 across 14 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified), `color-contrast-enhanced` (verified) | 29 |
| accesslint | `distinguishable/color-contrast-enhanced` (verified) | 0 |

### [afw4f7 — Text has minimum contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/)

- W3C ACT rule: [afw4f7](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/) (proposed)
- WCAG: 1.4.3
- Engines mapped: axe, equalAccess, accesslint
- Engines reporting: axe
- Findings: 29 across 14 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified) | 29 |
| equalAccess | `text_contrast_sufficient` (verified) | 0 |
| accesslint | `distinguishable/color-contrast` (verified) | 0 |

### [2ee8b8](https://www.w3.org/WAI/standards-guidelines/act/rules/2ee8b8/)

- W3C ACT rule: [2ee8b8](https://www.w3.org/WAI/standards-guidelines/act/rules/2ee8b8/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: axe, alfa
- Findings: 16 across 5 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `label-content-name-mismatch` (verified) | 11 |
| alfa | `sia-r14` (verified) | 5 |
| equalAccess | `label_name_visible` (verified) | 0 |

### [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)

- W3C ACT rule: [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa
- Findings: 14 across 6 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `html-has-lang` (verified) | 7 |
| alfa | `sia-r4` (verified) | 7 |
| equalAccess | `html_lang_exists` (verified) | 0 |
| accesslint | `readable/html-has-lang` (verified) | 0 |
| sa11y | `META_LANG` (verified) | 0 |

### [5c01ea](https://www.w3.org/WAI/standards-guidelines/act/rules/5c01ea/)

- W3C ACT rule: [5c01ea](https://www.w3.org/WAI/standards-guidelines/act/rules/5c01ea/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: alfa
- Findings: 7 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-allowed-attr` (verified), `aria-prohibited-attr` (verified) | 0 |
| alfa | `sia-r18` (verified) | 7 |
| equalAccess | `aria_attribute_valid` (verified) | 0 |

### [bc4a75](https://www.w3.org/WAI/standards-guidelines/act/rules/bc4a75/)

- W3C ACT rule: [bc4a75](https://www.w3.org/WAI/standards-guidelines/act/rules/bc4a75/)
- Engines mapped: axe, alfa
- Engines reporting: alfa
- Findings: 7 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-required-children` (verified) | 0 |
| alfa | `sia-r68` (verified) | 7 |

### [kb1m8s](https://www.w3.org/WAI/standards-guidelines/act/rules/kb1m8s/)

- W3C ACT rule: [kb1m8s](https://www.w3.org/WAI/standards-guidelines/act/rules/kb1m8s/)
- Engines mapped: alfa
- Engines reporting: alfa
- Findings: 7 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| alfa | `sia-r18` (verified) | 7 |

### [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)

- W3C ACT rule: [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa
- Findings: 6 across 2 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-refresh` (verified) | 4 |
| alfa | `sia-r9` (verified) | 2 |
| equalAccess | `meta_refresh_delay` (verified) | 0 |
| accesslint | `enough-time/meta-refresh` (verified) | 0 |
| sa11y | `META_REFRESH` (verified) | 0 |

### [bisz58](https://www.w3.org/WAI/standards-guidelines/act/rules/bisz58/)

- W3C ACT rule: [bisz58](https://www.w3.org/WAI/standards-guidelines/act/rules/bisz58/)
- Engines mapped: axe, alfa, accesslint, sa11y
- Engines reporting: axe, alfa
- Findings: 6 across 2 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-refresh` (verified), `meta-refresh-no-exceptions` (verified) | 4 |
| alfa | `sia-r96` (verified) | 2 |
| accesslint | `enough-time/meta-refresh-no-exception` (verified) | 0 |
| sa11y | `META_REFRESH` (verified) | 0 |

### [c487ae — Link has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/)

- W3C ACT rule: [c487ae](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/) (proposed)
- WCAG: 1.1.1, 2.4.4, 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa
- Findings: 3 across 0 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `area-alt` (verified), `link-name` (verified) | 2 |
| alfa | `sia-r11` (verified) | 1 |
| equalAccess | `a_text_purpose` (verified) | 0 |
| accesslint | `navigable/link-name` (verified) | 0 |
| sa11y | `LINK_EMPTY` (verified), `LINK_EMPTY_LABELLEDBY` (verified), `LINK_EMPTY_NO_LABEL` (verified), `LINK_IMAGE_NO_ALT_TEXT` (verified), `LINK_UNPRONOUNCEABLE` (verified) | 0 |

### [23a2a8 — Image has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/)

- W3C ACT rule: [23a2a8](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/) (proposed)
- WCAG: 1.1.1
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa
- Findings: 2 across 0 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `image-alt` (verified), `role-img-alt` (verified) | 1 |
| alfa | `sia-r2` (verified) | 1 |
| equalAccess | `img_alt_valid` (verified) | 0 |
| accesslint | `text-alternatives/img-alt` (verified) | 0 |
| sa11y | `ALT_UNPRONOUNCEABLE` (verified), `LINK_ALT_UNPRONOUNCEABLE` (verified), `MISSING_ALT` (verified), `MISSING_ALT_LINK` (verified), `MISSING_ALT_LINK_HAS_TEXT` (verified) | 0 |

### [2779a5 — HTML page has non-empty title](https://www.w3.org/WAI/standards-guidelines/act/rules/2779a5/)

- W3C ACT rule: [2779a5](https://www.w3.org/WAI/standards-guidelines/act/rules/2779a5/)
- WCAG: 2.4.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: alfa
- Findings: 2 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `document-title` (verified) | 0 |
| alfa | `sia-r1` (verified) | 2 |
| equalAccess | `page_title_exists` (verified) | 0 |
| accesslint | `navigable/document-title` (verified) | 0 |
| sa11y | `META_TITLE` (verified) | 0 |

### [ff89c9](https://www.w3.org/WAI/standards-guidelines/act/rules/ff89c9/)

- W3C ACT rule: [ff89c9](https://www.w3.org/WAI/standards-guidelines/act/rules/ff89c9/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: axe, alfa
- Findings: 2 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-required-children` (verified), `aria-required-parent` (verified) | 1 |
| alfa | `sia-r42` (verified) | 1 |
| equalAccess | `aria_parent_required` (verified) | 0 |

### [0ssw9k](https://www.w3.org/WAI/standards-guidelines/act/rules/0ssw9k/)

- W3C ACT rule: [0ssw9k](https://www.w3.org/WAI/standards-guidelines/act/rules/0ssw9k/)
- Engines mapped: axe, accesslint
- Engines reporting: axe
- Findings: 1 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `scrollable-region-focusable` (verified) | 1 |
| accesslint | `keyboard-accessible/scrollable-region` (verified) | 0 |

### [97a4e1 — Button has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)

- W3C ACT rule: [97a4e1](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe
- Findings: 1 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-command-name` (verified), `button-name` (verified) | 1 |
| alfa | `sia-r12` (verified) | 0 |
| equalAccess | `input_label_exists` (verified) | 0 |
| accesslint | `labels-and-names/button-name` (verified) | 0 |
| sa11y | `BTN_EMPTY` (verified), `BTN_EMPTY_LABELLEDBY` (verified) | 0 |

## 🕓 Changes since the previous comparable run

- Comparability: comparable-with-unknown-conditions
- Condition uncertainty: one execution has no recorded scan context
- Condition uncertainty: engine versions are not recorded in both executions

- Previous correlated issues: 35
- Current correlated issues: 12
- Persisting: 11
- Changed evidence (same page element, document changed): 1
- Newly observed: 0
- Not observed in this run: 23 (this is not the same as fixed)

### Not observed in this run

These findings were correlated previously and are absent now. Absence can come from a page change, an engine change, a mapping change or an execution-condition change; it does not by itself mean the problem was fixed.

- act:b5c3f8 — https://www.brighton-hove.gov.uk/ (`dom:v1:e41cf9548fb9c69d89065fabde58890c2d80b7e9f2fc6271c65e884b7f8594d9:/html[1]`)
- act:cae760 — https://www.brighton-hove.gov.uk/ (`dom:v1:e41cf9548fb9c69d89065fabde58890c2d80b7e9f2fc6271c65e884b7f8594d9:/html[1]/body[1]/iframe[1]`)
- act:2ee8b8 — https://www.croydon.gov.uk/ (`dom:v1:03cf0bffb111fde387a459f85025a091edd295c57da979af4634b7619112ce98:/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/button[1]`)
- act:2ee8b8 — https://www.croydon.gov.uk/ (`dom:v1:03cf0bffb111fde387a459f85025a091edd295c57da979af4634b7619112ce98:/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/button[1]`)
- act:23a2a8 — https://www.knowsley.gov.uk/ (`dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[7]/a[1]/span[1]`)
- act:2ee8b8 — https://www.knowsley.gov.uk/ (`dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[7]/a[1]`)
- act:c487ae — https://www.knowsley.gov.uk/ (`dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`)
- act:c487ae — https://www.knowsley.gov.uk/ (`dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`)
- act:c487ae — https://www.knowsley.gov.uk/ (`dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`)
- act:c487ae — https://www.knowsley.gov.uk/ (`dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`)
- act:c487ae — https://www.knowsley.gov.uk/ (`dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]`)
- act:ffd0e9 — https://www.knowsley.gov.uk/ (`dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/h2[1]`)
- act:b5c3f8 — https://www.lbbd.gov.uk/ (`dom:v1:82d3edd2b884067e419a2caab78b38d42a8785821b77aa10064a0044d23d3f0a:/html[1]`)
- act:b5c3f8 — https://www.redcar-cleveland.gov.uk/ (`dom:v1:82d3edd2b884067e419a2caab78b38d42a8785821b77aa10064a0044d23d3f0a:/html[1]`)
- act:c487ae — https://www.rutland.gov.uk/ (`dom:v1:886988b7a8e616216042905d47a34e4eb6a0f959fce26ac4dbde5b896c9cf002:/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`)
- act:c487ae — https://www.rutland.gov.uk/ (`dom:v1:886988b7a8e616216042905d47a34e4eb6a0f959fce26ac4dbde5b896c9cf002:/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`)
- act:c487ae — https://www.rutland.gov.uk/ (`dom:v1:886988b7a8e616216042905d47a34e4eb6a0f959fce26ac4dbde5b896c9cf002:/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`)
- act:c487ae — https://www.rutland.gov.uk/ (`dom:v1:886988b7a8e616216042905d47a34e4eb6a0f959fce26ac4dbde5b896c9cf002:/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`)
- act:c487ae — https://www.rutland.gov.uk/ (`dom:v1:886988b7a8e616216042905d47a34e4eb6a0f959fce26ac4dbde5b896c9cf002:/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]`)
- act:b5c3f8 — https://www.southkesteven.gov.uk/ (`dom:v1:0d6ffcfcc555e5bef7561c3324ac4ffd60f420f45d74becde0a035d238b5cea3:/html[1]`)
- act:bc659a — https://www.tipperarycoco.ie/ (`dom:v1:65767473656f589d254feb676be556414e5fb4ba1b969436fb8f30dc3959f2dc:/html[1]/head[1]/meta[6]`)
- act:2ee8b8 — https://www.walthamforest.gov.uk/ (`dom:v1:9130d5f7368f6af6546a81767ce0020f7b4eaf2d11faba2a24959d80f0ec7086:/html[1]/body[1]/div[2]/div[1]/header[1]/div[1]/div[1]/div[2]/div[2]/button[2]`)
- act:2ee8b8 — https://www.westminster.gov.uk/ (`dom:v1:4f3df39c3bcc6c1310e74fd0c344248a2aaaaee0e69b36531d5baa25daeeef65:/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/button[1]`)

### Same element, changed evidence

- act:2ee8b8 — https://www.gedling.gov.uk/: source-page-change
