# Scan Report: LocalGov Drupal

- Issue: https://github.com/mgifford/open-scans/issues/38
- Submitted by: scheduled-scan
- Scanned at: 2026-12-21T07:06:02.179Z
- Engines requested: axe, AccessLint
- Engines executed: axe, AccessLint
- ⚠️ axe failed on 3 page(s): Skipped because initial URL fetch failed
- ⚠️ AccessLint failed on 7 page(s): page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-LDvhtqU57MWBdUURxCka6L' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-KqJA1m/a7A+KctYBKJR75bChscDI9FIV+NeO58+zJmA='), or a no
- Observed engine versions: axe 4.14.0, AccessLint 0.17.0
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 9320
- Unique reported occurrences: 9294
- Unique remediation opportunities: 73
- Reported potential failures: 9320
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 9110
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

- Scan duration: 42.5 minutes
- Total URLs submitted: 70
- Accepted public URLs: 70
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 **Dark mode:** 12 of 70 URLs (17%) support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 48 of 70 URLs (69%) support `prefers-reduced-motion: reduce`
  - 🔍 **High contrast:** 8 of 70 URLs (11%) support `prefers-contrast: more`
  - 🖥️ **Forced colors:** 9 of 70 URLs (13%) support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 0 passed, 0 failed, 0 cantTell, 0 inapplicable
- axe outcomes: 60254 passed, 394 failed, 545 cantTell, 3907 inapplicable
- Equal Access outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- AccessLint outcomes: 6011 passed, 8926 failed (8903 unique, 23 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 warnings, 0 cantTell, 0 inapplicable
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 16 failed, 0 potential, 51 passed, 0 cantTell, 3 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 2242 errors, 1907 warnings, 44 suggestions, 3 not executed
- Repeated observations within one engine: 26 (never merged across engines)
- Raw engine observations retained: 9320
- Observations with unresolved or ambiguous targets: 32
- Correlated issues (2+ engines, same resolved target): 10 (0 ACT-verified, 0 inferred)
- Single-engine findings: 164; target disagreements: 20
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **148 new unique issue(s)** detected for the first time in this scan
- ✅ **156 previously-tracked issue(s)** not detected in this scan (not necessarily resolved — see below)

### 🆕 New Issues

- **A11Y-5da1e330** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.clarecoco.ie/
- **A11Y-4e1e35c8** `rule:aria-landmarks|light` (semantica11y) — https://www.clarecoco.ie/
- **A11Y-9dff894d** `rule:missing-form-labels|light` (semantica11y) — https://www.clarecoco.ie/
- **A11Y-6461935e** `rule:reflow-risk|light` (reflowRisk) — https://www.luton.gov.uk/
- **A11Y-af570dd7** `rule:aria-expanded|light` (semantica11y) — https://www.newark-sherwooddc.gov.uk/
- **A11Y-eb9a1365** `rule:aria-landmarks|light` (semantica11y) — https://www.dumfriesandgalloway.gov.uk/
- **A11Y-dcc3f88c** `rule:region|light` (axe) — https://www.solihull.gov.uk/
- **A11Y-b64b3fa7** `rule:aria/aria-hidden-focus|light` (accesslint) — https://www.kingston.gov.uk/
- **A11Y-edf36da9** `rule:reflow-risk|light` (reflowRisk) — https://www.kingston.gov.uk/
- **A11Y-255cb980** `rule:reflow-risk|light` (reflowRisk) — https://www.northtyneside.gov.uk/
- **A11Y-e9b55378** `rule:reflow-risk|light` (reflowRisk) — https://www.galway.ie/en
- **A11Y-a77d054e** `rule:region|light` (axe) — https://www.gedling.gov.uk/
- **A11Y-f498d16e** `rule:aria/aria-prohibited-attr|light` (accesslint) — https://www.gedling.gov.uk/
- **A11Y-a127199d** `rule:aria/aria-prohibited-attr|light` (accesslint) — https://www.gedling.gov.uk/
- **A11Y-7ec714e5** `rule:aria/aria-prohibited-attr|light` (accesslint) — https://www.gedling.gov.uk/
- **A11Y-c7c5c4da** `rule:aria-landmarks|light` (semantica11y) — https://www.newport.gov.uk/
- **A11Y-2d84168f** `rule:missing-form-labels|light` (semantica11y) — https://www.londoncouncils.gov.uk/
- **A11Y-831e5387** `rule:missing-form-labels|light` (semantica11y) — https://www.londoncouncils.gov.uk/
- **A11Y-d7227d48** `rule:reflow-risk|light` (reflowRisk) — https://laois.ie/
- **A11Y-056d377a** `rule:reflow-risk|light` (reflowRisk) — https://www.royalgreenwich.gov.uk/
- **A11Y-8dd26816** `wcag:wcag143|light` (axe) — https://www.northumberland.gov.uk/
- **A11Y-748cb8cc** `wcag:wcag143|light` (axe) — https://www.northumberland.gov.uk/
- **A11Y-ed4cf3ca** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.northumberland.gov.uk/
- **A11Y-d7b8b181** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.northumberland.gov.uk/
- **A11Y-d2ff5d60** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.northumberland.gov.uk/
- **A11Y-5f3f8508** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.northumberland.gov.uk/
- **A11Y-a0857e23** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.northumberland.gov.uk/
- **A11Y-33a8161a** `rule:reflow-risk|light` (reflowRisk) — https://www.northumberland.gov.uk/
- **A11Y-3f16458c** `wcag:wcag311|light` (axe) — https://www.eastcambs.gov.uk/
- **A11Y-76517bd0** `rule:landmark-one-main|light` (axe) — https://www.eastcambs.gov.uk/
- **A11Y-b319506c** `rule:region|light` (axe) — https://www.eastcambs.gov.uk/
- **A11Y-eeb9ea78** `rule:landmarks/landmark-main|light` (accesslint) — https://www.eastcambs.gov.uk/
- **A11Y-5f8034db** `rule:landmarks/region|light` (accesslint) — https://www.eastcambs.gov.uk/
- **A11Y-d39e7dda** `rule:readable/html-has-lang|light` (accesslint) — https://www.eastcambs.gov.uk/
- **A11Y-c642005e** `rule:missing-key-landmark|light` (semantica11y) — https://www.eastcambs.gov.uk/
- **A11Y-082a9e24** `wcag:wcag111|light` (axe) — https://www.argyll-bute.gov.uk/
- **A11Y-8372b89b** `wcag:wcag244+wcag412|light` (axe) — https://www.argyll-bute.gov.uk/
- **A11Y-5d49a1d3** `rule:text-alternatives/img-alt|light` (accesslint) — https://www.argyll-bute.gov.uk/
- **A11Y-1ed3f776** `rule:navigable/link-name|light` (accesslint) — https://www.argyll-bute.gov.uk/
- **A11Y-74015d0b** `rule:image-alt|light` (semantica11y) — https://www.argyll-bute.gov.uk/
- **A11Y-b5496143** `rule:reflow-risk|light` (reflowRisk) — https://www.argyll-bute.gov.uk/
- **A11Y-c1d4d6a6** `rule:reflow-risk|light` (reflowRisk) — https://www.cumberland.gov.uk/
- **A11Y-4ac409c5** `rule:aria-allowed-role|light` (axe) — https://www.easthants.gov.uk/
- **A11Y-fbf8f830** `rule:aria-allowed-role|dark` (axe) — https://www.easthants.gov.uk/
- **A11Y-dc97ed5e** `rule:aria/aria-allowed-role|light` (accesslint) — https://www.easthants.gov.uk/
- **A11Y-5090396a** `rule:aria/aria-allowed-role|dark` (accesslint) — https://www.easthants.gov.uk/
- **A11Y-a063bc9e** `rule:adaptable/list-children|light` (accesslint) — https://www.lbhf.gov.uk/
- **A11Y-ecb80757** `rule:adaptable/list-children|light` (accesslint) — https://www.lbhf.gov.uk/
- **A11Y-fb145972** `rule:adaptable/list-children|light` (accesslint) — https://www.lbhf.gov.uk/
- **A11Y-dd7605c1** `rule:adaptable/list-children|light` (accesslint) — https://www.lbhf.gov.uk/
- **A11Y-8af5dc2e** `rule:adaptable/list-children|light` (accesslint) — https://www.lbhf.gov.uk/
- **A11Y-f7d23068** `rule:adaptable/list-children|light` (accesslint) — https://www.lbhf.gov.uk/
- **A11Y-10046b67** `rule:labels-and-names/label-content-mismatch|light` (accesslint) — https://www.lbhf.gov.uk/
- **A11Y-251ee8ee** `rule:labels-and-names/label-content-mismatch|light` (accesslint) — https://www.lbhf.gov.uk/
- **A11Y-4708dc8e** `rule:labels-and-names/label-content-mismatch|light` (accesslint) — https://www.lbhf.gov.uk/
- **A11Y-670c2d86** `rule:labels-and-names/label-content-mismatch|light` (accesslint) — https://www.lbhf.gov.uk/
- **A11Y-c0f165bd** `rule:native-label|light` (semantica11y) — https://www.lbhf.gov.uk/
- **A11Y-08f86743** `wcag:wcag311|light` (axe) — https://www.hart.gov.uk/
- **A11Y-7c658e80** `rule:landmark-one-main|light` (axe) — https://www.hart.gov.uk/
- **A11Y-46db7226** `rule:region|light` (axe) — https://www.hart.gov.uk/
- **A11Y-5a738033** `rule:region|light` (axe) — https://www.hart.gov.uk/
- **A11Y-a7bca905** `rule:region|light` (axe) — https://www.hart.gov.uk/
- **A11Y-b14b02ee** `rule:landmarks/landmark-main|light` (accesslint) — https://www.hart.gov.uk/
- **A11Y-ad336fde** `rule:landmarks/region|light` (accesslint) — https://www.hart.gov.uk/
- **A11Y-8801cc7c** `rule:landmarks/region|light` (accesslint) — https://www.hart.gov.uk/
- **A11Y-b86c06be** `rule:landmarks/region|light` (accesslint) — https://www.hart.gov.uk/
- **A11Y-484929b9** `rule:readable/html-has-lang|light` (accesslint) — https://www.hart.gov.uk/
- **A11Y-921e5451** `rule:missing-key-landmark|light` (semantica11y) — https://www.hart.gov.uk/
- **A11Y-dfcf635b** `rule:reflow-risk|light` (reflowRisk) — https://www.hart.gov.uk/
- **A11Y-43638d95** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.havant.gov.uk/
- **A11Y-8e9d7883** `wcag:wcag311|light` (axe) — https://www.n-kesteven.gov.uk/
- **A11Y-57d51583** `rule:landmark-one-main|light` (axe) — https://www.n-kesteven.gov.uk/
- **A11Y-16067a23** `rule:region|light` (axe) — https://www.n-kesteven.gov.uk/
- **A11Y-f018f41f** `rule:region|light` (axe) — https://www.n-kesteven.gov.uk/
- **A11Y-933e96a2** `rule:region|light` (axe) — https://www.n-kesteven.gov.uk/
- **A11Y-3d426b10** `rule:landmarks/landmark-main|light` (accesslint) — https://www.n-kesteven.gov.uk/
- **A11Y-98fdc813** `rule:landmarks/region|light` (accesslint) — https://www.n-kesteven.gov.uk/
- **A11Y-e914023f** `rule:landmarks/region|light` (accesslint) — https://www.n-kesteven.gov.uk/
- **A11Y-1f673222** `rule:landmarks/region|light` (accesslint) — https://www.n-kesteven.gov.uk/
- **A11Y-407685dd** `rule:readable/html-has-lang|light` (accesslint) — https://www.n-kesteven.gov.uk/
- **A11Y-9944d1ea** `rule:missing-key-landmark|light` (semantica11y) — https://www.n-kesteven.gov.uk/
- **A11Y-cd8afac4** `rule:reflow-risk|light` (reflowRisk) — https://www.n-kesteven.gov.uk/
- **A11Y-1c485515** `rule:label-title-only|light` (axe) — https://www.northyorks.gov.uk/
- **A11Y-7b027504** `rule:region|light` (axe) — https://www.northyorks.gov.uk/
- **A11Y-5693f131** `rule:aria-landmarks|light` (semantica11y) — https://www.northyorks.gov.uk/
- **A11Y-f40ccbba** `rule:missing-form-labels|light` (semantica11y) — https://www.northyorks.gov.uk/
- **A11Y-47b760f1** `rule:missing-form-labels|light` (semantica11y) — https://www.northyorks.gov.uk/
- **A11Y-42b9371f** `rule:aria-modal|light` (semantica11y) — https://www.northyorks.gov.uk/
- **A11Y-725012e2** `wcag:wcag311|light` (axe) — https://www.rutland.gov.uk/
- **A11Y-3932b416** `rule:landmark-one-main|light` (axe) — https://www.rutland.gov.uk/
- **A11Y-ef97a48d** `rule:region|light` (axe) — https://www.rutland.gov.uk/
- **A11Y-802b5092** `rule:region|light` (axe) — https://www.rutland.gov.uk/
- **A11Y-16ee1d2e** `rule:region|light` (axe) — https://www.rutland.gov.uk/
- **A11Y-4128870c** `rule:landmarks/landmark-main|light` (accesslint) — https://www.rutland.gov.uk/
- **A11Y-e4726b1c** `rule:landmarks/region|light` (accesslint) — https://www.rutland.gov.uk/
- **A11Y-b07e54ce** `rule:landmarks/region|light` (accesslint) — https://www.rutland.gov.uk/
- **A11Y-1ac31184** `rule:landmarks/region|light` (accesslint) — https://www.rutland.gov.uk/
- **A11Y-52b87072** `rule:readable/html-has-lang|light` (accesslint) — https://www.rutland.gov.uk/
- **A11Y-0589c121** `rule:missing-key-landmark|light` (semantica11y) — https://www.rutland.gov.uk/
- **A11Y-0d791675** `rule:reflow-risk|light` (reflowRisk) — https://www.rutland.gov.uk/
- **A11Y-b89ec293** `rule:aria-landmarks|light` (semantica11y) — https://www.tipperarycoco.ie/
- **A11Y-dda80613** `rule:native-label|light` (semantica11y) — https://www.westmorlandandfurness.gov.uk/
- **A11Y-149dd79f** `rule:navigable/heading-order|light` (accesslint) — https://www.southkesteven.gov.uk/
- **A11Y-df22665a** `rule:heading-hierarchy|light` (semantica11y) — https://www.southkesteven.gov.uk/
- **A11Y-18ed6d61** `rule:keyboard-accessible/nested-interactive|light` (accesslint) — https://www.sstaffs.gov.uk/
- **A11Y-5dcdab6f** `rule:aria/presentational-children-focusable|light` (accesslint) — https://www.sstaffs.gov.uk/
- **A11Y-88a124ee** `rule:reflow-risk|light` (reflowRisk) — https://www.knowsley.gov.uk/
- **A11Y-1c437dbb** `rule:aria-allowed-role|light` (axe) — https://new.calderdale.gov.uk/
- **A11Y-250a21dd** `rule:aria/aria-allowed-role|light` (accesslint) — https://new.calderdale.gov.uk/
- **A11Y-1194525e** `rule:aria-landmarks|light` (semantica11y) — https://new.calderdale.gov.uk/
- **A11Y-8bdcc148** `rule:landmarks/no-duplicate-banner|light` (accesslint) — https://www.elmbridge.gov.uk/
- **A11Y-c3d65560** `rule:landmarks/no-duplicate-banner|light` (accesslint) — https://www.elmbridge.gov.uk/
- **A11Y-2dc5ef19** `rule:missing-form-labels|light` (semantica11y) — https://www.elmbridge.gov.uk/
- **A11Y-000187ad** `rule:aria-allowed-role|light` (axe) — https://www.bedford.gov.uk/
- **A11Y-66a61324** `rule:aria/aria-allowed-role|light` (accesslint) — https://www.bedford.gov.uk/
- **A11Y-5f39d812** `rule:missing-form-labels|light` (semantica11y) — https://www.bedford.gov.uk/
- **A11Y-4246adbb** `rule:reflow-risk|light` (reflowRisk) — https://www.bedford.gov.uk/
- **A11Y-50d16686** `rule:aria-landmarks|light` (semantica11y) — https://www.rbkc.gov.uk/
- **A11Y-9790b0d4** `wcag:wcag412|light` (axe) — https://www.milton-keynes.gov.uk/
- **A11Y-e9743262** `wcag:wcag412|light` (axe) — https://www.milton-keynes.gov.uk/
- **A11Y-ccee2204** `wcag:wcag412|light` (axe) — https://www.milton-keynes.gov.uk/
- **A11Y-9d955156** `wcag:wcag412|light` (axe) — https://www.milton-keynes.gov.uk/
- **A11Y-164227b2** `wcag:wcag412|light` (axe) — https://www.milton-keynes.gov.uk/
- **A11Y-5765005f** `wcag:wcag412|light` (axe) — https://www.milton-keynes.gov.uk/
- **A11Y-760bba09** `wcag:wcag412|light` (axe) — https://www.milton-keynes.gov.uk/
- **A11Y-aed91a1d** `rule:region|light` (axe) — https://www.sheffield.gov.uk/
- **A11Y-de222e56** `rule:missing-form-labels|light` (semantica11y) — https://www.sheffield.gov.uk/
- **A11Y-60c25366** `wcag:wcag311|light` (axe) — https://www.west-lindsey.gov.uk/
- **A11Y-4873722f** `rule:landmark-one-main|light` (axe) — https://www.west-lindsey.gov.uk/
- **A11Y-a376d64f** `rule:region|light` (axe) — https://www.west-lindsey.gov.uk/
- **A11Y-68d8696a** `rule:region|light` (axe) — https://www.west-lindsey.gov.uk/
- **A11Y-bf01f6e9** `rule:region|light` (axe) — https://www.west-lindsey.gov.uk/
- **A11Y-a1f92cc7** `rule:landmarks/landmark-main|light` (accesslint) — https://www.west-lindsey.gov.uk/
- **A11Y-c20517d7** `rule:landmarks/region|light` (accesslint) — https://www.west-lindsey.gov.uk/
- **A11Y-86ba86de** `rule:landmarks/region|light` (accesslint) — https://www.west-lindsey.gov.uk/
- **A11Y-9a07b685** `rule:landmarks/region|light` (accesslint) — https://www.west-lindsey.gov.uk/
- **A11Y-4a121b98** `rule:readable/html-has-lang|light` (accesslint) — https://www.west-lindsey.gov.uk/
- **A11Y-b3da171d** `rule:missing-key-landmark|light` (semantica11y) — https://www.west-lindsey.gov.uk/
- **A11Y-45706fa6** `rule:reflow-risk|light` (reflowRisk) — https://www.west-lindsey.gov.uk/
- **A11Y-dbc663da** `rule:aria-expanded|light` (semantica11y) — https://www.croydon.gov.uk/
- **A11Y-76be6f0a** `rule:aria-expanded|light` (semantica11y) — https://www.croydon.gov.uk/
- **A11Y-c0586136** `rule:reflow-risk|light` (reflowRisk) — https://www.westnorthants.gov.uk/
- **A11Y-f121f923** `rule:keyboard-accessible/focus-order|light` (accesslint) — https://www.brighton-hove.gov.uk/
- **A11Y-d97065cb** `rule:keyboard-accessible/focus-order|light` (accesslint) — https://www.brighton-hove.gov.uk/
- **A11Y-3ae89481** `rule:landmarks/banner-is-top-level|light` (accesslint) — https://www.brighton-hove.gov.uk/
- **A11Y-3bc9e358** `rule:landmarks/landmark-unique|light` (accesslint) — https://www.brighton-hove.gov.uk/
- **A11Y-58b4ea69** `rule:landmarks/region|light` (accesslint) — https://www.brighton-hove.gov.uk/
- **A11Y-9540ad67** `rule:labels-and-names/label-content-mismatch|light` (accesslint) — https://www.brighton-hove.gov.uk/

### ✅ Not Observed in This Scan

_Absence from this scan is not proof of resolution — the page may not have loaded, the rule may not have run, or the element may have moved. Retest and verify before closing the tracked issue._

- **A11Y-64ce4418** `distinguishable/color-contrast` (accesslint) — https://www.clarecoco.ie/ — last seen 2026-12-16
- **A11Y-284ac6b8** `labels-and-names/multiple-labels` (accesslint) — https://www.clarecoco.ie/ — last seen 2026-12-16
- **A11Y-b62b9b42** `labels-and-names/duplicate-id-aria` (accesslint) — https://www.clarecoco.ie/ — last seen 2026-12-16
- **A11Y-59311555** `aria-landmarks` (semantica11y) — https://www.clarecoco.ie/ — last seen 2026-12-16
- **A11Y-7e53212e** `color-contrast` (axe) — https://www.staffordshire.gov.uk/ — last seen 2026-12-16
- **A11Y-b76d2633** `labels-and-names/label-content-mismatch` (accesslint) — https://www.staffordshire.gov.uk/ — last seen 2026-12-16
- **A11Y-9ecea222** `labels-and-names/label-content-mismatch` (accesslint) — https://www.staffordshire.gov.uk/ — last seen 2026-12-16
- **A11Y-5b3f25d6** `aria-expanded` (semantica11y) — https://www.newark-sherwooddc.gov.uk/ — last seen 2026-12-16
- **A11Y-e60e79ee** `aria-landmarks` (semantica11y) — https://www.dumfriesandgalloway.gov.uk/ — last seen 2026-12-16
- **A11Y-832b35f7** `aria/aria-hidden-focus` (accesslint) — https://www.kingston.gov.uk/ — last seen 2026-12-16
- **A11Y-618ba29a** `aria/aria-hidden-focus` (accesslint) — https://www.kingston.gov.uk/ — last seen 2026-12-16
- **A11Y-440e23e8** `labels-and-names/duplicate-id-aria` (accesslint) — https://www.gedling.gov.uk/ — last seen 2026-12-16
- **A11Y-aba7cb0f** `aria/aria-prohibited-attr` (accesslint) — https://www.gedling.gov.uk/ — last seen 2026-12-16
- **A11Y-34a50cd1** `aria/aria-prohibited-attr` (accesslint) — https://www.gedling.gov.uk/ — last seen 2026-12-16
- **A11Y-ee002dcc** `aria/aria-prohibited-attr` (accesslint) — https://www.gedling.gov.uk/ — last seen 2026-12-16
- **A11Y-4ad18941** `aria/aria-prohibited-attr` (accesslint) — https://www.gedling.gov.uk/ — last seen 2026-12-16
- **A11Y-18820d2d** `aria-landmarks` (semantica11y) — https://www.newport.gov.uk/ — last seen 2026-12-16
- **A11Y-2374c9d1** `missing-form-labels` (semantica11y) — https://www.londoncouncils.gov.uk/ — last seen 2026-12-16
- **A11Y-26271ca5** `missing-form-labels` (semantica11y) — https://www.londoncouncils.gov.uk/ — last seen 2026-12-16
- **A11Y-aec012d3** `region` (axe) — https://www.rbwm.gov.uk/ — last seen 2026-12-16
- **A11Y-610b92a4** `color-contrast` (axe) — https://www.northumberland.gov.uk/ — last seen 2026-12-16
- **A11Y-04891e2e** `color-contrast` (axe) — https://www.northumberland.gov.uk/ — last seen 2026-12-16
- **A11Y-0fbb64fb** `distinguishable/color-contrast` (accesslint) — https://www.northumberland.gov.uk/ — last seen 2026-12-16
- **A11Y-e6534a05** `distinguishable/color-contrast` (accesslint) — https://www.northumberland.gov.uk/ — last seen 2026-12-16
- **A11Y-0c280980** `distinguishable/color-contrast` (accesslint) — https://www.northumberland.gov.uk/ — last seen 2026-12-16
- **A11Y-dbf02f8d** `distinguishable/color-contrast` (accesslint) — https://www.northumberland.gov.uk/ — last seen 2026-12-16
- **A11Y-7f37929a** `distinguishable/color-contrast` (accesslint) — https://www.northumberland.gov.uk/ — last seen 2026-12-16
- **A11Y-61c09143** `text-alternatives/image-alt-words` (accesslint) — https://www.galwaycity.ie/ — last seen 2026-12-16
- **A11Y-a6474a73** `page-has-heading-one` (axe) — https://eastcambs.gov.uk/ — last seen 2026-12-16
- **A11Y-b2764168** `missing-form-labels` (semantica11y) — https://eastcambs.gov.uk/ — last seen 2026-12-16
- **A11Y-a170fc14** `aria-expanded` (semantica11y) — https://eastcambs.gov.uk/ — last seen 2026-12-16
- **A11Y-70b7f168** `native-label` (semantica11y) — https://eastcambs.gov.uk/ — last seen 2026-12-16
- **A11Y-4e8d07c6** `native-label` (semantica11y) — https://eastcambs.gov.uk/ — last seen 2026-12-16
- **A11Y-668f9fbd** `native-label` (semantica11y) — https://eastcambs.gov.uk/ — last seen 2026-12-16
- **A11Y-ae64eaba** `native-label` (semantica11y) — https://eastcambs.gov.uk/ — last seen 2026-12-16
- **A11Y-dd93dd57** `native-label` (semantica11y) — https://eastcambs.gov.uk/ — last seen 2026-12-16
- **A11Y-82815d8a** `native-label` (semantica11y) — https://eastcambs.gov.uk/ — last seen 2026-12-16
- **A11Y-876b891c** `page-has-heading-one` (axe) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-f805e968** `adaptable/list-children` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-09e3a634** `adaptable/list-children` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-765a807a** `adaptable/list-children` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-ccf74353** `adaptable/list-children` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-088fba9a** `adaptable/list-children` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-43364223** `adaptable/list-children` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-d0c6bd5c** `adaptable/list-children` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-d63ed9e1** `adaptable/list-children` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-09ee6543** `adaptable/list-children` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-d466c1d0** `adaptable/list-children` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-ea8a31b0** `adaptable/list-children` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-b8b1b90d** `adaptable/list-children` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-84b4ddc7** `adaptable/list-children` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-42e9e186** `adaptable/list-children` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-660f2497** `adaptable/list-children` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-c5085143** `adaptable/list-children` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-ab7b3f9b** `navigable/page-has-heading-one` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-eb21eb44** `labels-and-names/label-content-mismatch` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-63644f14** `labels-and-names/label-content-mismatch` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-ef246e35** `labels-and-names/label-content-mismatch` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-897e270e** `labels-and-names/label-content-mismatch` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-b78ecb49** `labels-and-names/label-content-mismatch` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-14e32dc5** `labels-and-names/label-content-mismatch` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-5bb11086** `labels-and-names/label-content-mismatch` (accesslint) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-31a0f505** `heading-hierarchy` (semantica11y) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-6aaf4d0e** `aria-expanded` (semantica11y) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-7e16fc98** `aria-expanded` (semantica11y) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-280f6282** `native-label` (semantica11y) — https://www.lbhf.gov.uk/ — last seen 2026-12-16
- **A11Y-b8c7048b** `page-has-heading-one` (axe) — https://www.hart.gov.uk/ — last seen 2026-12-16
- **A11Y-e9b17ee5** `aria-landmarks` (semantica11y) — https://www.hart.gov.uk/ — last seen 2026-12-16
- **A11Y-38d4f632** `missing-form-labels` (semantica11y) — https://www.hart.gov.uk/ — last seen 2026-12-16
- **A11Y-a675312f** `aria-expanded` (semantica11y) — https://www.hart.gov.uk/ — last seen 2026-12-16
- **A11Y-f7d7baa9** `distinguishable/color-contrast` (accesslint) — https://www.havant.gov.uk/ — last seen 2026-12-16
- **A11Y-f708c29c** `labels-and-names/label-content-mismatch` (accesslint) — https://www.n-kesteven.gov.uk/ — last seen 2026-12-16
- **A11Y-78a78b13** `aria-landmarks` (semantica11y) — https://www.n-kesteven.gov.uk/ — last seen 2026-12-16
- **A11Y-68bd035f** `missing-form-labels` (semantica11y) — https://www.n-kesteven.gov.uk/ — last seen 2026-12-16
- **A11Y-d8a94447** `aria-expanded` (semantica11y) — https://www.n-kesteven.gov.uk/ — last seen 2026-12-16
- **A11Y-f45b6155** `aria-expanded` (semantica11y) — https://www.n-kesteven.gov.uk/ — last seen 2026-12-16
- **A11Y-264d3d5a** `aria-expanded` (semantica11y) — https://www.n-kesteven.gov.uk/ — last seen 2026-12-16
- **A11Y-5ebaf2ae** `aria-modal` (semantica11y) — https://www.n-kesteven.gov.uk/ — last seen 2026-12-16
- **A11Y-913107eb** `native-label` (semantica11y) — https://www.n-kesteven.gov.uk/ — last seen 2026-12-16
- **A11Y-836bbf9b** `native-label` (semantica11y) — https://www.n-kesteven.gov.uk/ — last seen 2026-12-16
- **A11Y-94802aa3** `native-label` (semantica11y) — https://www.n-kesteven.gov.uk/ — last seen 2026-12-16
- **A11Y-c9b28aba** `label-title-only` (axe) — https://www.northyorks.gov.uk/ — last seen 2026-12-16
- **A11Y-58968f10** `missing-form-labels` (semantica11y) — https://www.northyorks.gov.uk/ — last seen 2026-12-16
- **A11Y-4e44ecfd** `missing-form-labels` (semantica11y) — https://www.northyorks.gov.uk/ — last seen 2026-12-16
- **A11Y-a126c515** `image-redundant-alt` (axe) — https://www.rutland.gov.uk/ — last seen 2026-12-16
- **A11Y-d2afdf97** `region` (axe) — https://www.rutland.gov.uk/ — last seen 2026-12-16
- **A11Y-f79a3f79** `region` (axe) — https://www.rutland.gov.uk/ — last seen 2026-12-16
- **A11Y-68b18c36** `region` (axe) — https://www.rutland.gov.uk/ — last seen 2026-12-16
- **A11Y-5e85db50** `text-alternatives/image-redundant-alt` (accesslint) — https://www.rutland.gov.uk/ — last seen 2026-12-16
- **A11Y-29e3be43** `labels-and-names/label-content-mismatch` (accesslint) — https://www.rutland.gov.uk/ — last seen 2026-12-16
- **A11Y-5a95fd1d** `aria-landmarks` (semantica11y) — https://www.rutland.gov.uk/ — last seen 2026-12-16
- **A11Y-4a82da29** `missing-form-labels` (semantica11y) — https://www.rutland.gov.uk/ — last seen 2026-12-16
- **A11Y-84682558** `missing-form-labels` (semantica11y) — https://www.rutland.gov.uk/ — last seen 2026-12-16
- **A11Y-138983fa** `aria-expanded` (semantica11y) — https://www.rutland.gov.uk/ — last seen 2026-12-16
- **A11Y-fc066f7d** `aria-expanded` (semantica11y) — https://www.rutland.gov.uk/ — last seen 2026-12-16
- **A11Y-7cbd462d** `aria-expanded` (semantica11y) — https://www.rutland.gov.uk/ — last seen 2026-12-16
- **A11Y-6a912006** `aria-modal` (semantica11y) — https://www.rutland.gov.uk/ — last seen 2026-12-16
- **A11Y-8df80680** `native-label` (semantica11y) — https://www.rutland.gov.uk/ — last seen 2026-12-16
- **A11Y-58527f30** `native-label` (semantica11y) — https://www.rutland.gov.uk/ — last seen 2026-12-16
- **A11Y-16e574c1** `native-label` (semantica11y) — https://www.rutland.gov.uk/ — last seen 2026-12-16
- **A11Y-e6d10201** `aria-landmarks` (semantica11y) — https://www.tipperarycoco.ie/ — last seen 2026-12-16
- **A11Y-d50ce494** `image-alt` (axe) — https://www.wirral.gov.uk/ — last seen 2026-12-16
- **A11Y-fecce996** `region` (axe) — https://www.wirral.gov.uk/ — last seen 2026-12-16
- **A11Y-08243923** `text-alternatives/img-alt` (accesslint) — https://www.wirral.gov.uk/ — last seen 2026-12-16
- **A11Y-91077930** `image-alt` (semantica11y) — https://www.wirral.gov.uk/ — last seen 2026-12-16
- **A11Y-29f18efb** `landmark-contentinfo-is-top-level` (axe) — https://www.wokingham.gov.uk/ — last seen 2026-12-16
- **A11Y-dee645e1** `landmark-no-duplicate-contentinfo` (axe) — https://www.wokingham.gov.uk/ — last seen 2026-12-16
- **A11Y-7f0343e1** `landmark-unique` (axe) — https://www.wokingham.gov.uk/ — last seen 2026-12-16
- **A11Y-b53f243e** `landmarks/contentinfo-is-top-level` (accesslint) — https://www.wokingham.gov.uk/ — last seen 2026-12-16
- **A11Y-45e3a6a8** `aria-landmarks` (semantica11y) — https://www.wokingham.gov.uk/ — last seen 2026-12-16
- **A11Y-29ecae83** `navigable/heading-order` (accesslint) — https://www.southkesteven.gov.uk/ — last seen 2026-12-16
- **A11Y-edf1d9b1** `heading-hierarchy` (semantica11y) — https://www.southkesteven.gov.uk/ — last seen 2026-12-16
- **A11Y-28b6ccca** `keyboard-accessible/nested-interactive` (accesslint) — https://www.sstaffs.gov.uk/ — last seen 2026-12-16
- **A11Y-769b26bf** `aria/presentational-children-focusable` (accesslint) — https://www.sstaffs.gov.uk/ — last seen 2026-12-16
- **A11Y-dc959ebd** `aria-allowed-role` (axe) — https://new.calderdale.gov.uk/ — last seen 2026-12-16
- **A11Y-181cf03b** `aria/aria-allowed-role` (accesslint) — https://new.calderdale.gov.uk/ — last seen 2026-12-16
- **A11Y-ba8e89a1** `aria-landmarks` (semantica11y) — https://new.calderdale.gov.uk/ — last seen 2026-12-16
- **A11Y-a6caf11a** `landmarks/no-duplicate-banner` (accesslint) — https://www.elmbridge.gov.uk/ — last seen 2026-12-16
- **A11Y-37ca9b9c** `landmarks/no-duplicate-banner` (accesslint) — https://www.elmbridge.gov.uk/ — last seen 2026-12-16
- **A11Y-1263a254** `missing-form-labels` (semantica11y) — https://www.bedford.gov.uk/ — last seen 2026-12-16
- **A11Y-6a10405a** `aria-landmarks` (semantica11y) — https://www.rbkc.gov.uk/ — last seen 2026-12-16
- **A11Y-f2cda396** `button-name` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-16
- **A11Y-dfa6d3ea** `button-name` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-16
- **A11Y-bef8dc99** `button-name` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-16
- **A11Y-d74dfc31** `button-name` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-16
- **A11Y-d52d114d** `button-name` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-16
- **A11Y-cd559a57** `button-name` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-16
- **A11Y-1688d2ed** `button-name` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-16
- **A11Y-6da41b23** `color-contrast` (axe) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-16
- **A11Y-441a8727** `labels-and-names/label-content-mismatch` (accesslint) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-16
- **A11Y-468b2e5b** `labels-and-names/label-content-mismatch` (accesslint) — https://www.milton-keynes.gov.uk/ — last seen 2026-12-16
- **A11Y-0ab1da51** `region` (axe) — https://www.sheffield.gov.uk/ — last seen 2026-12-16
- **A11Y-189039ff** `region` (axe) — https://www.sheffield.gov.uk/ — last seen 2026-12-16
- **A11Y-9f1a6af6** `missing-form-labels` (semantica11y) — https://www.sheffield.gov.uk/ — last seen 2026-12-16
- **A11Y-493ef0e9** `labels-and-names/label-content-mismatch` (accesslint) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-16
- **A11Y-a459035c** `aria-landmarks` (semantica11y) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-16
- **A11Y-9901a569** `missing-form-labels` (semantica11y) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-16
- **A11Y-f8147969** `aria-expanded` (semantica11y) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-16
- **A11Y-68e2e933** `aria-expanded` (semantica11y) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-16
- **A11Y-e94749d1** `aria-expanded` (semantica11y) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-16
- **A11Y-3be8e509** `aria-modal` (semantica11y) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-16
- **A11Y-df77b789** `native-label` (semantica11y) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-16
- **A11Y-c4a5700c** `native-label` (semantica11y) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-16
- **A11Y-a0b63593** `native-label` (semantica11y) — https://www.west-lindsey.gov.uk/ — last seen 2026-12-16
- **A11Y-2f898bf5** `aria-expanded` (semantica11y) — https://www.croydon.gov.uk/ — last seen 2026-12-16
- **A11Y-bd6dd107** `aria-expanded` (semantica11y) — https://www.croydon.gov.uk/ — last seen 2026-12-16
- **A11Y-42ffcc2c** `label-content-name-mismatch` (axe) — https://www.westminster.gov.uk/ — last seen 2026-12-16
- **A11Y-0d1e2d96** `labels-and-names/label-content-mismatch` (accesslint) — https://www.westminster.gov.uk/ — last seen 2026-12-16
- **A11Y-415d4ff7** `native-label` (semantica11y) — https://www.westminster.gov.uk/ — last seen 2026-12-16
- **A11Y-ad7e7b8e** `text-alternatives/image-alt-words` (accesslint) — https://www.westnorthants.gov.uk/ — last seen 2026-12-16
- **A11Y-5ca0d9c3** `navigable/document-title` (accesslint) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-16
- **A11Y-58d0d27e** `navigable/bypass` (accesslint) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-16
- **A11Y-db6e7547** `navigable/page-has-heading-one` (accesslint) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-16
- **A11Y-ee0d1928** `landmarks/landmark-main` (accesslint) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-16
- **A11Y-8ff7a15a** `landmarks/region` (accesslint) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-16
- **A11Y-7a7c0425** `readable/html-has-lang` (accesslint) — https://www.brighton-hove.gov.uk/ — last seen 2026-12-16

## 📝 Duplicate Page Titles

Pages should have a descriptive, unique `<title>` so users can tell them apart in browser tabs, history, and bookmarks ([WCAG 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)).

- **"ERROR: The request could not be satisfied"** — 6 pages:
  - https://www.northtyneside.gov.uk/
  - https://www.royalgreenwich.gov.uk/
  - https://www.hart.gov.uk/
  - https://www.n-kesteven.gov.uk/
  - https://www.rutland.gov.uk/
  - https://www.west-lindsey.gov.uk/
- **"403 Forbidden"** — 4 pages:
  - https://www.woking.gov.uk/
  - https://www.eastcambs.gov.uk/
  - https://www.lbbd.gov.uk/
  - https://www.redcar-cleveland.gov.uk/
- **"Just a moment..."** — 3 pages:
  - https://www.dumfriesandgalloway.gov.uk/
  - https://www.newport.gov.uk/
  - https://www.tipperarycoco.ie/
- **"Human Verification"** — 2 pages:
  - https://southhams.gov.uk/
  - https://westdevon.gov.uk/

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | AccessLint Errors | Total Unique | Page Title |
|---|---:|---:|---:|---|
| [View Page](https://www.lbhf.gov.uk/) | 52 | 8357 | **8409** | https://www.lbhf.gov.uk/ |
| [View Page](https://new.calderdale.gov.uk/) | 30 | 28 | **58** | Welcome to Calderdale Council \| Calderdale Council |
| [View Page](https://www.kingston.gov.uk/) | 0 | 54 | **54** | Homepage \| Royal Borough of Kingston upon Thames |
| [View Page](https://www.milton-keynes.gov.uk/) | 21 | 32 | **53** | Milton Keynes City Council |
| [View Page](https://www.sstaffs.gov.uk/) | 9 | 29 | **38** | Welcome to South Staffordshire Council - Homepage \| South Staffordshire District Council |
| [View Page](https://www.luton.gov.uk/) | 4 | 32 | **36** | Luton Borough Council \| Luton Borough Council |
| [View Page](https://www.knowsley.gov.uk/) | 20 | 15 | **35** | Home \| Knowsley Council |
| [View Page](https://www.bedford.gov.uk/) | 7 | 28 | **35** | Homepage \| Bedford Borough Council |
| [View Page](https://www.bracknell-forest.gov.uk/) | 3 | 28 | **31** | Bracknell Forest Council \| |
| [View Page](https://laois.ie/) | 10 | 17 | **27** | Homepage \| Laois County Council |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://www.luton.gov.uk/) | failed | Horizontal overflow detected: 12px of content overflowed the viewport at 320px width | Luton Borough Council \| Luton Borough Council |
| [View Page](https://www.kingston.gov.uk/) | failed | Horizontal overflow detected: 34px of content overflowed the viewport at 320px width | Homepage \| Royal Borough of Kingston upon Thames |
| [View Page](https://www.northtyneside.gov.uk/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | ERROR: The request could not be satisfied |
| [View Page](https://www.galway.ie/en) | failed | Horizontal overflow detected: 32px of content overflowed the viewport at 320px width | Galway County Council \| Galway County Council |
| [View Page](https://laois.ie/) | failed | Horizontal overflow detected: 26px of content overflowed the viewport at 320px width | Homepage \| Laois County Council |
| [View Page](https://www.royalgreenwich.gov.uk/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | ERROR: The request could not be satisfied |
| [View Page](https://www.northumberland.gov.uk/) | failed | Horizontal overflow detected: 17px of content overflowed the viewport at 320px width | Northumberland County Council \| Northumberland County Council |
| [View Page](https://www.argyll-bute.gov.uk/) | failed | Horizontal overflow detected: 8px of content overflowed the viewport at 320px width | Welcome to Argyll &amp; Bute Council \| Argyll and Bute Council |
| [View Page](https://www.cumberland.gov.uk/) | failed | Horizontal overflow detected: 24px of content overflowed the viewport at 320px width | Welcome to Cumberland \| Cumberland Council |
| [View Page](https://www.hart.gov.uk/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | ERROR: The request could not be satisfied |
| [View Page](https://www.n-kesteven.gov.uk/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | ERROR: The request could not be satisfied |
| [View Page](https://www.rutland.gov.uk/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | ERROR: The request could not be satisfied |
| [View Page](https://www.knowsley.gov.uk/) | failed | Horizontal overflow detected: 22px of content overflowed the viewport at 320px width | Home \| Knowsley Council |
| [View Page](https://www.bedford.gov.uk/) | failed | Horizontal overflow detected: 29px of content overflowed the viewport at 320px width | Homepage \| Bedford Borough Council |
| [View Page](https://www.west-lindsey.gov.uk/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | ERROR: The request could not be satisfied |
| [View Page](https://www.westnorthants.gov.uk/) | failed | Horizontal overflow detected: 5px of content overflowed the viewport at 320px width | West Northamptonshire Council |

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://www.clarecoco.ie/) | 4 | 6 | 0 | - | Homepage \| Clare County Council |
| [View Page](https://www.leicester.gov.uk/) | 10 | 3 | 0 | - | Homepage \| Leicester City Council |
| [View Page](https://www.luton.gov.uk/) | 6 | 93 | 0 | - | Luton Borough Council \| Luton Borough Council |
| [View Page](https://www.staffordshire.gov.uk/) | 12 | 17 | 0 | - | Home \| Staffordshire County Council |
| [View Page](https://www.newark-sherwooddc.gov.uk/) | 1 | 7 | 0 | - | Homepage \| Newark and Sherwood District Council |
| [View Page](https://www.leeds.gov.uk/) | 2 | 6 | 0 | - | Welcome to Leeds \| Leeds.gov.uk |
| [View Page](https://www.merton.gov.uk/) | 1 | 40 | 0 | - | Welcome to Merton \| Merton Council |
| [View Page](https://www.dumfriesandgalloway.gov.uk/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.solihull.gov.uk/) | 6 | 38 | 0 | - | Checking your browser |
| [View Page](https://www.kingston.gov.uk/) | 7 | 23 | 0 | - | Homepage \| Royal Borough of Kingston upon Thames |
| [View Page](https://www.erewash.gov.uk/) | 5 | 5 | 0 | - | Homepage \| Erewash Borough Council |
| [View Page](https://www.galway.ie/en) | 1 | 3 | 0 | - | Galway County Council \| Galway County Council |
| [View Page](https://www.gedling.gov.uk/) | 2 | 2 | 0 | - | Welcome to Gedling \| Gedling Borough Council |
| [View Page](https://haringey.gov.uk/) | 21 | 48 | 0 | - | Welcome to Haringey Council \| Haringey Council |
| [View Page](https://www.newport.gov.uk/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://carlow.ie/) | 3 | 40 | 0 | - | Welcome to Carlow County Council |
| [View Page](https://www.londoncouncils.gov.uk/) | 4 | 10 | 0 | - | London Councils is the collective of local government in London \| London Councils |
| [View Page](https://www.rbwm.gov.uk/) | 8 | 2 | 0 | - | https://www.rbwm.gov.uk/ |
| [View Page](https://schools.essex.gov.uk/) | 3 | 2 | 0 | - | Essex Schools InfoLink \| Essex Schools Infolink |
| [View Page](https://laois.ie/) | 1 | 27 | 0 | - | Homepage \| Laois County Council |
| [View Page](https://www.southwark.gov.uk/) | 12 | 7 | 0 | - | Hello, welcome to Southwark \| Southwark Council |
| [View Page](https://www.northumberland.gov.uk/) | 3 | 4 | 0 | - | Northumberland County Council \| Northumberland County Council |
| [View Page](https://www.galwaycity.ie/) | 4 | 72 | 0 | - | Welcome to Galway City Council |
| [View Page](https://www.ipswich.gov.uk/) | 0 | 6 | 0 | - | Ipswich homepage \| ipswich.gov.uk |
| [View Page](https://www.tamworth.gov.uk/) | 1 | 3 | 0 | - | Home \| Tamworth Borough Council |
| [View Page](https://www.argyll-bute.gov.uk/) | 1 | 5 | 0 | - | Welcome to Argyll &amp; Bute Council \| Argyll and Bute Council |
| [View Page](https://www.canterbury.gov.uk/) | 7 | 4 | 0 | - | How can we help? \| Canterbury City Council |
| [View Page](https://www.cumberland.gov.uk/) | 3 | 8 | 0 | - | Welcome to Cumberland \| Cumberland Council |
| [View Page](https://www.easthants.gov.uk/) | 1 | 3 | 0 | - | Homepage \| East Hampshire District Council |
| [View Page](https://www.essex.gov.uk/) | 3 | 1 | 0 | - | Welcome to Essex \| Essex County Council |
| [View Page](https://www.lbhf.gov.uk/) | 2030 | 1159 | 0 | - | https://www.lbhf.gov.uk/ |
| [View Page](https://www.havant.gov.uk/) | 4 | 3 | 0 | - | Homepage \| Havant Borough Council |
| [View Page](https://www.northyorks.gov.uk/) | 2 | 4 | 0 | - | Home \| North Yorkshire Council |
| [View Page](https://www.surreyheath.gov.uk/) | 3 | 3 | 0 | - | Welcome to surreyheath.gov.uk |
| [View Page](https://www.tipperarycoco.ie/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.westmorlandandfurness.gov.uk/) | 4 | 7 | 0 | - | Welcome to Westmorland and Furness \| Westmorland and Furness Council |
| [View Page](https://www.wirral.gov.uk/) | 5 | 4 | 0 | - | Homepage \| wirral.gov.uk |
| [View Page](https://www.wokingham.gov.uk/) | 1 | 4 | 0 | - | Wokingham Council |
| [View Page](https://www.northdevon.gov.uk/) | 0 | 5 | 0 | - | https://www.northdevon.gov.uk/ |
| [View Page](https://www.southkesteven.gov.uk/) | 1 | 5 | 0 | - | Welcome to South Kesteven District Council - Homepage \| South Kesteven District Council |
| [View Page](https://www.sstaffs.gov.uk/) | 18 | 10 | 0 | - | Welcome to South Staffordshire Council - Homepage \| South Staffordshire District Council |
| [View Page](https://www.knowsley.gov.uk/) | 8 | 5 | 0 | - | Home \| Knowsley Council |
| [View Page](https://new.calderdale.gov.uk/) | 1 | 3 | 0 | - | Welcome to Calderdale Council \| Calderdale Council |
| [View Page](https://www.elmbridge.gov.uk/) | 4 | 12 | 0 | - | Home \| Elmbridge Borough Council |
| [View Page](https://www.bedford.gov.uk/) | 8 | 76 | 0 | - | Homepage \| Bedford Borough Council |
| [View Page](https://www.rbkc.gov.uk/) | 0 | 2 | 1 | - | Homepage \| Royal Borough of Kensington and Chelsea |
| [View Page](https://www.milton-keynes.gov.uk/) | 3 | 10 | 0 | - | Milton Keynes City Council |
| [View Page](https://www.sheffield.gov.uk/) | 2 | 8 | 0 | - | Homepage \| Sheffield City Council |
| [View Page](https://www.bracknell-forest.gov.uk/) | 1 | 73 | 0 | - | Bracknell Forest Council \| |
| [View Page](https://www.croydon.gov.uk/) | 5 | 4 | 0 | - | Welcome to croydon.gov.uk \| Croydon Council |
| [View Page](https://www.walthamforest.gov.uk/) | 1 | 2 | 0 | - | Home \| London Borough of Waltham Forest |
| [View Page](https://www.westminster.gov.uk/) | 0 | 4 | 0 | - | Homepage \| Westminster City Council |
| [View Page](https://www.westnorthants.gov.uk/) | 2 | 2 | 0 | - | West Northamptonshire Council |
| [View Page](https://www.brighton-hove.gov.uk/) | 0 | 1 | 4 | - | Brighton &amp; Hove City Council |
| [View Page](https://www.lambeth.gov.uk/) | 7 | 10 | 0 | - | Welcome to Lambeth \| Lambeth Council |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

✅ No ALFA failed rules detected!

## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| region | **51** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/region) |
| landmark-one-main | **13** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/landmark-one-main) |
| label-content-name-mismatch | **12** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/label-content-name-mismatch) |
| color-contrast | **11** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/color-contrast) |
| html-has-lang | **11** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/html-has-lang) |
| aria-allowed-role | **5** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/aria-allowed-role) |
| landmark-no-duplicate-contentinfo | **5** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/landmark-no-duplicate-contentinfo) |
| link-name | **4** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/link-name) |
| meta-refresh | **4** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/meta-refresh) |
| aria-dialog-name | **4** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/aria-dialog-name) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

### 🎯 Top Patterns to Fix (Highest Impact)

#### Pattern 1: Affects 20 page(s) - 20 occurrence(s)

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
- *...and 15 more page(s)*

---

#### Pattern 2: Affects 8 page(s) - 9 occurrence(s)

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
- https://www.solihull.gov.uk/
- https://www.gedling.gov.uk
- https://www.canterbury.gov.uk/
- https://www.northyorks.gov.uk/
- https://www.northdevon.gov.uk
- *...and 3 more page(s)*

---

#### Pattern 3: Affects 8 page(s) - 8 occurrence(s)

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
- *...and 3 more page(s)*

---

#### Pattern 4: Affects 6 page(s) - 6 occurrence(s)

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
- https://www.northtyneside.gov.uk/
- https://www.royalgreenwich.gov.uk/
- https://www.hart.gov.uk/
- https://www.n-kesteven.gov.uk/
- https://www.rutland.gov.uk/
- *...and 1 more page(s)*

---

#### Pattern 5: Affects 6 page(s) - 6 occurrence(s)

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
- https://www.northtyneside.gov.uk/
- https://www.royalgreenwich.gov.uk/
- https://www.hart.gov.uk/
- https://www.n-kesteven.gov.uk/
- https://www.rutland.gov.uk/
- *...and 1 more page(s)*

---

#### Pattern 6: Affects 6 page(s) - 6 occurrence(s)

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
- https://www.northtyneside.gov.uk/
- https://www.royalgreenwich.gov.uk/
- https://www.hart.gov.uk/
- https://www.n-kesteven.gov.uk/
- https://www.rutland.gov.uk/
- *...and 1 more page(s)*

---

#### Pattern 7: Affects 6 page(s) - 6 occurrence(s)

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
- https://www.northtyneside.gov.uk/
- https://www.royalgreenwich.gov.uk/
- https://www.hart.gov.uk/
- https://www.n-kesteven.gov.uk/
- https://www.rutland.gov.uk/
- *...and 1 more page(s)*

---

#### Pattern 8: Affects 5 page(s) - 5 occurrence(s)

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
- https://www.knowsley.gov.uk/
- https://www.croydon.gov.uk/

---

#### Pattern 9: Affects 4 page(s) - 8 occurrence(s)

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
- https://www.tipperarycoco.ie/
- https://www.rbkc.gov.uk/

---

#### Pattern 10: Affects 4 page(s) - 4 occurrence(s)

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
- https://www.lbbd.gov.uk/
- https://www.redcar-cleveland.gov.uk/

---

#### Pattern 11: Affects 4 page(s) - 4 occurrence(s)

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
- https://www.lbbd.gov.uk/
- https://www.redcar-cleveland.gov.uk/

---

#### Pattern 12: Affects 4 page(s) - 4 occurrence(s)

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
- https://www.lbbd.gov.uk/
- https://www.redcar-cleveland.gov.uk/

---

#### Pattern 13: Affects 3 page(s) - 4 occurrence(s)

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
- https://www.bedford.gov.uk/

---

#### Pattern 14: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<div class="js-form-item form-item js-form-type-search-api-autocomplete form-item-s js-form-item-s">
```

**XPath** (use in browser DevTools):
```
form[data-drupal-form-fields="edit-s--6,edit-type--6"] > .js-form-type-search-api-autocomplete.form-item-s.js-form-item-s
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('form[data-drupal-form-fields="edit-s--6,edit-type--6"] > .js-form-type-search-api-autocomplete.form-item-s.js-form-item-s')`
5. The element will be highlighted

**Affected Pages**:
- https://www.staffordshire.gov.uk/
- https://www.knowsley.gov.uk/
- https://www.sheffield.gov.uk/

---

#### Pattern 15: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [aria-dialog-name](https://dequeuniversity.com/rules/axe/4.14/aria-dialog-name?application=playwright)
**Impact**: serious
**Issue**: ARIA dialog and alertdialog nodes should have an accessible name

**HTML Pattern**:
```html
<div id="prefix-overlay-outer" tabindex="0" role="dialog" aria-modal="true" aria-describedby="prefix-overlay-step1">
```

**XPath** (use in browser DevTools):
```
#prefix-overlay-outer
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#prefix-overlay-outer')`
5. The element will be highlighted

**Affected Pages**:
- https://www.erewash.gov.uk/
- https://www.sstaffs.gov.uk/
- https://www.bedford.gov.uk/

---

> 💡 **Pro Tip**: These patterns likely come from shared components or templates in your codebase. Fix them in the component/template source, and the fix will propagate to all affected pages.

## 🧭 Pattern and Container Inventory

**10998 unique patterns** across 67 page(s) and 13503 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 10624 pattern(s) with selectors, 0 mixed, 358 HTML-only, 16 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Header/banner | 32 | 34 | 6 |
| Buttons | 372 | 573 | 49 |
| Complementary content | 2 | 2 | 2 |
| Footer | 22 | 22 | 11 |
| Dialogs | 50 | 50 | 24 |
| Document/page-level | 98 | 130 | 29 |
| Forms | 3 | 3 | 3 |
| Form controls | 221 | 234 | 47 |
| Frames and embeds | 5 | 6 | 5 |
| Headings | 71 | 71 | 25 |
| Images | 9 | 10 | 7 |
| Links | 2279 | 4312 | 37 |
| Lists | 6457 | 6485 | 17 |
| Live regions | 14 | 15 | 14 |
| Main content | 8 | 8 | 5 |
| Navigation | 21 | 21 | 16 |
| Search | 3 | 3 | 2 |
| Unassigned | 1331 | 1524 | 61 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Links (link) | native-label | Semantica11y | 1093 | 1 | A11Y-PAT-81D98A6C8625 |
| Links (link) | native-label | Semantica11y | 930 | 1 | A11Y-PAT-F2C01F450F32 |
| Unassigned | aria-structure | Semantica11y | 51 | 1 | A11Y-PAT-722FF335B0A2 |
| Unassigned | aria-structure | Semantica11y | 46 | 1 | A11Y-PAT-E2CDD252538F |
| Unassigned | aria-structure | Semantica11y | 28 | 1 | A11Y-PAT-0E9729D531D5 |
| Unassigned | aria-structure | Semantica11y | 28 | 1 | A11Y-PAT-16C080AFCDD5 |
| Buttons (button) | aria-expanded | Semantica11y | 20 | 1 | A11Y-PAT-02681FD8EEB3 |
| Buttons (button) | aria-actions | Semantica11y | 20 | 1 | A11Y-PAT-0BEB0A4A926D |
| Buttons (button) | aria-expanded | Semantica11y | 20 | 1 | A11Y-PAT-32B4B34FA4F0 |
| Buttons (button) | aria-actions | Semantica11y | 20 | 1 | A11Y-PAT-3D1980CE26B6 |
| Buttons (button) | aria-expanded | Semantica11y | 20 | 1 | A11Y-PAT-B684A1827293 |
| Lists (list) | aria-structure | Semantica11y | 18 | 1 | A11Y-PAT-12E3FE698550 |
| Unassigned | aria-structure | Semantica11y | 16 | 1 | A11Y-PAT-7269AD625A08 |
| Buttons (button) | aria-actions | Semantica11y | 14 | 1 | A11Y-PAT-B236B773D91B |
| Buttons (button) | aria-expanded | Semantica11y | 14 | 1 | A11Y-PAT-E8B63DCDC932 |
| Buttons (button) | aria-actions | Semantica11y | 11 | 1 | A11Y-PAT-32F74E2E52A5 |
| Unassigned | aria-structure | Semantica11y | 11 | 1 | A11Y-PAT-38FE3E38F279 |
| Buttons (button) | aria-expanded | Semantica11y | 11 | 1 | A11Y-PAT-B372D29D60A2 |
| Buttons (button) | aria-expanded | Semantica11y | 9 | 1 | A11Y-PAT-7F8E1B9FC94F |
| Form controls (form-control) | missing-form-labels | Semantica11y | 9 | 1 | A11Y-PAT-8D070C584B1E |

_Showing the first 20 of 10998 patterns; see `patterns.csv` for all rows._

## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://www.clarecoco.ie | https://www.clarecoco.ie/ | OK | 200 | no | 15812 | 7 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-valid-attr-value, distinguishable/color-contrast, landmarks/region |
| https://www.leicester.gov.uk | https://www.leicester.gov.uk/ | OK | 200 | no | 19293 | 0 | 0 | 0 | 6 | 3 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/label-content-mismatch, landmarks/landmark-unique, landmarks/region |
| https://beta.luton.gov.uk/ | https://www.luton.gov.uk/ | OK | 200 | yes | 22308 | 4 | 0 | 0 | 32 | 2 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-required-attr, distinguishable/link-in-text-block, labels-and-names/duplicate-id-aria, labels-and-names/label-content-mismatch, labels-and-names/multiple-labels, landmarks/region |
| https://www.staffordshire.gov.uk/ | https://www.staffordshire.gov.uk/ | OK | 200 | no | 40108 | 12 | 0 | 0 | 10 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-role, aria-command-name, aria-required-parent, color-contrast, link-name, list, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: adaptable/list-children, aria/aria-allowed-role, distinguishable/color-contrast, keyboard-accessible/focus-order, labels-and-names/duplicate-id-aria, labels-and-names/label-content-mismatch, landmarks/region |
| https://www.newark-sherwooddc.gov.uk/ | https://www.newark-sherwooddc.gov.uk/ | OK | 200 | no | 32880 | 0 | 0 | 0 | 8 | 5 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/duplicate-id-aria, labels-and-names/multiple-labels, landmarks/region |
| https://leeds.gov.uk | https://www.leeds.gov.uk/ | OK | 200 | yes | 59082 | 0 | 0 | 0 | 6 | 2 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/label-placeholder-only, landmarks/region |
| https://www.merton.gov.uk | https://www.merton.gov.uk/ | OK | 200 | no | 31084 | 2 | 0 | 0 | 2 | 1 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region |
| https://www.dumfriesandgalloway.gov.uk/ | https://www.dumfriesandgalloway.gov.uk/ | FAIL | 403 | no | 55916 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://www.solihull.gov.uk/ | https://www.solihull.gov.uk/ | FAIL | 503 | no | 29800 | 5 | 0 | 0 | 17 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-required-attr, labels-and-names/label-content-mismatch, landmarks/region, text-alternatives/image-alt-words |
| https://www.woking.gov.uk/ | https://www.woking.gov.uk/ | FAIL | 403 | no | 27825 | 3 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/landmark-main, landmarks/region, readable/html-has-lang |
| https://www.kingston.gov.uk | https://www.kingston.gov.uk/ | OK | 200 | no | 30353 | 0 | 0 | 0 | 54 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-hidden-focus, keyboard-accessible/focus-order, labels-and-names/duplicate-id-aria, landmarks/no-duplicate-contentinfo, landmarks/region |
| https://www.erewash.gov.uk/ | https://www.erewash.gov.uk/ | OK | 200 | no | 30284 | 3 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-dialog-name, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/landmark-unique, landmarks/region |
| https://www.northtyneside.gov.uk/ | https://www.northtyneside.gov.uk/ | FAIL | 403 | no | 26698 | 5 | 0 | 0 | 5 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/landmark-main, landmarks/region, readable/html-has-lang |
| https://www.spelthorne.gov.uk/ | https://www.spelthorne.gov.uk/ | FAIL | - | no | 10494 | 0 | 0 | 0 | 0 | 0 | fetch failed |
| https://www.galway.ie/ | https://www.galway.ie/en | OK | 200 | yes | 33324 | 6 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region, scrollable-region-focusable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-valid-attr-value, labels-and-names/duplicate-id-aria, labels-and-names/label-content-mismatch |
| https://www.gedling.gov.uk | https://www.gedling.gov.uk/ | OK | 200 | no | 32283 | 3 | 0 | 0 | 13 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region, target-size |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-prohibited-attr, labels-and-names/duplicate-id-aria, labels-and-names/multiple-labels, landmarks/region, readable/valid-lang |
| https://haringey.gov.uk/ | https://haringey.gov.uk/ | OK | 200 | no | 31095 | 3 | 0 | 0 | 23 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-no-duplicate-banner, landmark-unique, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-required-attr, labels-and-names/label-content-mismatch, landmarks/landmark-unique, landmarks/no-duplicate-banner |
| https://www.newport.gov.uk/ | https://www.newport.gov.uk/ | FAIL | 403 | no | 56593 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://carlow.ie/ | https://carlow.ie/ | OK | 200 | no | 32556 | 2 | 0 | 0 | 17 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-required-attr, labels-and-names/label-content-mismatch, landmarks/region, navigable/heading-order |
| https://www.londoncouncils.gov.uk/ | https://www.londoncouncils.gov.uk/ | OK | 200 | no | 32029 | 0 | 0 | 0 | 10 | 4 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: keyboard-accessible/focus-order, labels-and-names/aria-dialog-name, landmarks/region, text-alternatives/image-alt-words |
| https://www.rbwm.gov.uk/ | https://www.rbwm.gov.uk/ | OK | 202 | no | 30375 | 6 | 0 | 0 | 9 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/duplicate-id-aria, labels-and-names/label-content-mismatch, landmarks/landmark-unique, landmarks/region |
| https://schools.essex.gov.uk/ | https://schools.essex.gov.uk/ | OK | 200 | no | 29098 | 6 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, landmark-no-duplicate-contentinfo, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/no-duplicate-contentinfo |
| https://laois.ie/ | https://laois.ie/ | OK | 200 | no | 32949 | 10 | 0 | 0 | 17 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-required-attr, distinguishable/color-contrast, labels-and-names/duplicate-id-aria, landmarks/landmark-unique, text-alternatives/image-alt-words |
| https://southwark.gov.uk | https://www.southwark.gov.uk/ | OK | 200 | yes | 31263 | 4 | 0 | 0 | 5 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region, target-size |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/label-content-mismatch, readable/valid-lang |
| https://www.royalgreenwich.gov.uk/ | https://www.royalgreenwich.gov.uk/ | FAIL | 403 | no | 26436 | 5 | 0 | 0 | 5 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/landmark-main, landmarks/region, readable/html-has-lang |
| https://northumberland.gov.uk/ | https://www.northumberland.gov.uk/ | OK | 200 | yes | 33056 | 10 | 0 | 0 | 11 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/duplicate-id-aria, landmarks/landmark-unique, landmarks/no-duplicate-banner, landmarks/no-duplicate-contentinfo |
| https://galwaycity.ie/ | https://www.galwaycity.ie/ | OK | 200 | yes | 33289 | 3 | 0 | 0 | 16 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: page-has-heading-one, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-required-attr, labels-and-names/label-content-mismatch, navigable/page-has-heading-one |
| https://www.ipswich.gov.uk/ | https://www.ipswich.gov.uk/ | OK | 200 | no | 37211 | 1 | 0 | 0 | 1 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: keyboard-accessible/focus-visible |
| https://www.eastcambs.gov.uk | https://www.eastcambs.gov.uk/ | FAIL | 403 | no | 27748 | 3 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/landmark-main, landmarks/region, readable/html-has-lang |
| https://www.tamworth.gov.uk | https://www.tamworth.gov.uk/ | OK | 200 | no | 32632 | 3 | 0 | 0 | 2 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: page-has-heading-one, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/page-has-heading-one |
| https://argyll-bute.gov.uk/ | https://www.argyll-bute.gov.uk/ | OK | 200 | yes | 37297 | 3 | 0 | 0 | 2 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: image-alt, link-name, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: navigable/link-name, text-alternatives/img-alt |
| https://www.canterbury.gov.uk/ | https://www.canterbury.gov.uk/ | OK | 200 | no | 30766 | 8 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-title-only, landmark-no-duplicate-contentinfo, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/label-content-mismatch, labels-and-names/label-title-only, landmarks/no-duplicate-contentinfo, text-alternatives/image-alt-words |
| https://cumberland.gov.uk/ | https://www.cumberland.gov.uk/ | OK | 200 | yes | 33336 | 2 | 0 | 0 | 2 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/label-content-mismatch |
| https://www.easthants.gov.uk/ | https://www.easthants.gov.uk/ | OK | 200 | no | 32804 | 8 | 0 | 0 | 4 | 3 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-role, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-allowed-role, landmarks/region |
| https://www.eaststaffsbc.gov.uk/ | https://www.eaststaffsbc.gov.uk/ | FAIL | - | no | 10493 | 0 | 0 | 0 | 0 | 0 | fetch failed |
| https://www.essex.gov.uk/ | https://www.essex.gov.uk/ | OK | 200 | no | 28856 | 6 | 0 | 0 | 2 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-title-only, landmark-no-duplicate-contentinfo, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/no-duplicate-contentinfo, landmarks/region |
| https://www.lbhf.gov.uk/ | https://www.lbhf.gov.uk/ | OK | 202 | no | 48946 | 52 | 0 | 0 | 8357 | 1 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, landmark-unique, region, target-size |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: adaptable/list-children, aria/aria-required-attr, labels-and-names/duplicate-id-aria, labels-and-names/frame-title, labels-and-names/label-content-mismatch, labels-and-names/multiple-labels |
| https://www.hart.gov.uk/ | https://www.hart.gov.uk/ | FAIL | 403 | no | 26587 | 5 | 0 | 0 | 5 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/landmark-main, landmarks/region, readable/html-has-lang |
| https://www.havant.gov.uk/ | https://www.havant.gov.uk/ | OK | 200 | no | 32211 | 9 | 0 | 0 | 8 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-dialog-name, color-contrast, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/label-content-mismatch, landmarks/region |
| https://www.n-kesteven.gov.uk/ | https://www.n-kesteven.gov.uk/ | FAIL | 403 | no | 26539 | 5 | 0 | 0 | 5 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/landmark-main, landmarks/region, readable/html-has-lang |
| https://www.northyorks.gov.uk/ | https://www.northyorks.gov.uk/ | OK | 200 | no | 31504 | 4 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-title-only, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/landmark-main, landmarks/main-is-top-level, landmarks/no-duplicate-main |
| https://www.rutland.gov.uk/ | https://www.rutland.gov.uk/ | FAIL | 403 | no | 26642 | 5 | 0 | 0 | 5 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/landmark-main, landmarks/region, readable/html-has-lang |
| https://www.surreyheath.gov.uk/ | https://www.surreyheath.gov.uk/ | OK | 200 | no | 29878 | 0 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/label-content-mismatch, landmarks/region |
| https://www.tipperarycoco.ie/ | https://www.tipperarycoco.ie/ | FAIL | 403 | no | 55723 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://westmorlandandfurness.gov.uk/ | https://www.westmorlandandfurness.gov.uk/ | OK | 200 | yes | 35868 | 4 | 0 | 0 | 12 | 2 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-no-duplicate-banner, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/label-content-mismatch, landmarks/banner-is-top-level, landmarks/region |
| https://www.wirral.gov.uk/ | https://www.wirral.gov.uk/ | OK | 200 | no | 30029 | 4 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, region |
| https://www.wokingham.gov.uk/ | https://www.wokingham.gov.uk/ | OK | 200 | no | 34005 | 3 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, label-content-name-mismatch, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/label-placeholder-only, landmarks/region, navigable/heading-order |
| https://southhams.gov.uk/ | https://southhams.gov.uk/ | FAIL | 405 | no | 28355 | 5 | 0 | 0 | 2 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/landmark-main, landmarks/region |
| https://westdevon.gov.uk/ | https://westdevon.gov.uk/ | FAIL | 405 | no | 27781 | 5 | 0 | 0 | 2 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/landmark-main, landmarks/region |
| https://www.northdevon.gov.uk | https://www.northdevon.gov.uk/ | OK | 202 | no | 31285 | 8 | 0 | 0 | 2 | 2 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region |
| https://www.southkesteven.gov.uk/ | https://www.southkesteven.gov.uk/ | OK | 200 | no | 29300 | 8 | 0 | 0 | 10 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, image-redundant-alt, link-name, page-has-heading-one |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order, navigable/link-name, navigable/page-has-heading-one, navigable/skip-link, text-alternatives/image-redundant-alt |
| https://www.sstaffs.gov.uk/ | https://www.sstaffs.gov.uk/ | OK | 200 | no | 32941 | 9 | 0 | 0 | 29 | 1 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-dialog-name, color-contrast, meta-viewport-large, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/presentational-children-focusable, keyboard-accessible/focus-order, keyboard-accessible/nested-interactive, labels-and-names/duplicate-id-aria, labels-and-names/label-content-mismatch, labels-and-names/label-placeholder-only, labels-and-names/multiple-labels, landmarks/region |
| https://www.knowsley.gov.uk/ | https://www.knowsley.gov.uk/ | OK | 200 | no | 36110 | 20 | 0 | 0 | 15 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: empty-heading, label-content-name-mismatch, landmark-no-duplicate-contentinfo, link-name, region, role-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/label-content-mismatch, landmarks/no-duplicate-contentinfo, navigable/empty-heading, navigable/link-name, text-alternatives/role-img-alt |
| https://new.calderdale.gov.uk/ | https://new.calderdale.gov.uk/ | OK | 200 | no | 42247 | 30 | 0 | 0 | 28 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-role, color-contrast, frame-title, label-content-name-mismatch, region, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-allowed-role, distinguishable/color-contrast, landmarks/no-duplicate-banner, landmarks/no-duplicate-contentinfo, text-alternatives/svg-img-alt |
| https://www.elmbridge.gov.uk | https://www.elmbridge.gov.uk/ | OK | 200 | no | 28579 | 8 | 0 | 0 | 10 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-banner-is-top-level, landmark-no-duplicate-banner, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/label-content-mismatch, landmarks/banner-is-top-level, landmarks/no-duplicate-banner |
| https://www.bedford.gov.uk/ | https://www.bedford.gov.uk/ | OK | 200 | no | 30258 | 7 | 0 | 0 | 28 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-role, aria-dialog-name, heading-order, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-allowed-role, aria/aria-required-attr, distinguishable/link-in-text-block, labels-and-names/label-content-mismatch, landmarks/region, navigable/heading-order |
| https://www.lbbd.gov.uk/ | https://www.lbbd.gov.uk/ | FAIL | 403 | no | 27665 | 3 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/landmark-main, landmarks/region, readable/html-has-lang |
| https://www.blackburn.gov.uk/ | https://www.blackburn.gov.uk/ | FAIL | - | no | 10493 | 0 | 0 | 0 | 0 | 0 | fetch failed |
| https://www.rbkc.gov.uk/ | https://www.rbkc.gov.uk/ | OK | 200 | no | 55954 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://www.milton-keynes.gov.uk/ | https://www.milton-keynes.gov.uk/ | OK | 200 | no | 32350 | 21 | 0 | 0 | 32 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-role, aria-required-children, aria-required-parent, button-name, color-contrast, list, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: adaptable/list-children, aria/aria-allowed-role, keyboard-accessible/focus-order, labels-and-names/aria-toggle-field-name, labels-and-names/button-name, labels-and-names/duplicate-id-aria, labels-and-names/form-label, labels-and-names/label-content-mismatch, landmarks/region |
| https://www.redcar-cleveland.gov.uk/ | https://www.redcar-cleveland.gov.uk/ | FAIL | 403 | no | 27807 | 3 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/landmark-main, landmarks/region, readable/html-has-lang |
| https://www.sheffield.gov.uk/ | https://www.sheffield.gov.uk/ | OK | 200 | no | 29892 | 4 | 0 | 0 | 1 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/label-content-mismatch |
| https://www.west-lindsey.gov.uk/ | https://www.west-lindsey.gov.uk/ | FAIL | 403 | no | 26836 | 5 | 0 | 0 | 5 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/landmark-main, landmarks/region, readable/html-has-lang |
| https://www.bracknell-forest.gov.uk/ | https://www.bracknell-forest.gov.uk/ | OK | 200 | no | 29280 | 3 | 0 | 0 | 28 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: tabindex |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: keyboard-accessible/tabindex, landmarks/region |
| https://www.croydon.gov.uk/ | https://www.croydon.gov.uk/ | OK | 200 | no | 30890 | 6 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, landmark-no-duplicate-contentinfo, landmark-unique, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/presentational-children-focusable, keyboard-accessible/nested-interactive, labels-and-names/label-content-mismatch, landmarks/no-duplicate-contentinfo |
| https://www.walthamforest.gov.uk/ | https://www.walthamforest.gov.uk/ | OK | 200 | no | 30601 | 2 | 0 | 0 | 2 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/label-content-mismatch, landmarks/region |
| https://www.westminster.gov.uk/ | https://www.westminster.gov.uk/ | OK | 200 | no | 41880 | 1 | 0 | 0 | 2 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: adaptable/aria-required-parent, landmarks/region |
| https://www.westnorthants.gov.uk | https://www.westnorthants.gov.uk/ | OK | 200 | no | 34193 | 5 | 0 | 0 | 4 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: adaptable/aria-required-parent |
| https://www.brighton-hove.gov.uk/ | https://www.brighton-hove.gov.uk/ | OK | 200 | no | 28332 | 9 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, document-title, frame-title, html-has-lang, landmark-one-main, page-has-heading-one, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: keyboard-accessible/focus-order, labels-and-names/label-content-mismatch, landmarks/banner-is-top-level, landmarks/landmark-unique, landmarks/region |
| https://www.lambeth.gov.uk/ | https://www.lambeth.gov.uk/ | OK | 200 | no | 31932 | 0 | 0 | 0 | 2 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/label-content-mismatch |

## Detailed Failure Information (ALFA)

## Detailed Failure Information (axe)

### https://www.clarecoco.ie

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<h2>Clare County Council</h2>`
- XPath: `#block-bbd-localgov-clarecountycouncil > h2`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<h2 id="block-bbd-localgov-quicklinks-menu">Quicklinks</h2>`
- XPath: `#block-bbd-localgov-quicklinks-menu`

**Failure 3:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<h2 id="block-bbd-localgov-help-menu">Help</h2>`
- XPath: `#block-bbd-localgov-help-menu`

**Failure 4:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<h2 id="block-bbd-localgov-terms-menu">Terms</h2>`
- XPath: `#block-bbd-localgov-terms-menu`

**Failure 5:**
- First identified: 2026-12-12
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
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="banner__image">`
- XPath: `.banner--primary > .banner__image`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-localgov-title field--type-string field--label-hidden field__item">How can we help?</div>`
- XPath: `.field--name-localgov-title`

**Failure 4:**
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
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="lgd-region lgd-region--content-title region region-content-title">`
- XPath: `.lgd-region--content-title`

**Failure 2:**
- First identified: 2026-12-12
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
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html><head><title>403 Forbidden</title></head> <body> <center><h1>403 Forbidden</h1></center>         </body></html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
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

#### Rule: [aria-dialog-name](https://dequeuniversity.com/rules/axe/4.14/aria-dialog-name?application=playwright)
**Impact**: serious

**Failure 1:**
- First identified: 2026-12-12
- Message: ARIA dialog and alertdialog nodes should have an accessible name
- HTML: `<div class="eu-cookie-compliance-banner eu-cookie-compliance-banner-info eu-cookie-compliance-banner--opt-in" role="dialog" aria-hidden="false" data-once="data-table">`
- XPath: `.eu-cookie-compliance-banner`

**Failure 2:**
- First identified: 2026-12-12
- Message: ARIA dialog and alertdialog nodes should have an accessible name
- HTML: `<div id="prefix-overlay-outer" tabindex="0" role="dialog" aria-modal="true" aria-describedby="prefix-overlay-step1">`
- XPath: `#prefix-overlay-outer`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="az-services-wrapper">`
- XPath: `.az-services-wrapper`

### https://www.northtyneside.gov.uk/

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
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
- HTML: `<pre>Generated by cloudfront (CloudFront) Request ID: ru3io_B9A2I6FsJiTQseneZpctrCEZ2Kx6v4bXlS1eG3F_EtXoV9iA== </pre>`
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
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button type="submit" class="bbd-translation-go notranslate" aria-label="Submit translation request">Go</button>`
- XPath: `.bbd-translation-go`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-21
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner__content`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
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
- HTML: `<span>Notification of Temporary Traffic Management at the following location The Hermitage, Portlaoise, Co. Laois.</span>`
- XPath: `.views-row:nth-child(1) > .lgd-teaser.lgd-teaser--localgov-news-article.node--type-localgov-news-article > .lgd-teaser__content.lgd-teaser__content--localgov-news-article > h3 > a[rel="bookmark"] > span`

**Failure 3:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span>Notification for Temporary Traffic Management Arrangements on the N80 at Tonduff, Abbeyleix, Co. Laois.</span>`
- XPath: `.views-row:nth-child(2) > .lgd-teaser.lgd-teaser--localgov-news-article.node--type-localgov-news-article > .lgd-teaser__content.lgd-teaser__content--localgov-news-article > h3 > a[rel="bookmark"] > span`

**Failure 4:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span>Fógra go mbeidh Bainistíocht Tráchta Sealadach ar an L-71764 Béal Locha,&nbsp;Cúil an tSúdaire, Co. Laoise</span>`
- XPath: `.views-row:nth-child(3) > .lgd-teaser.lgd-teaser--localgov-news-article.node--type-localgov-news-article > .lgd-teaser__content.lgd-teaser__content--localgov-news-article > h3 > a[rel="bookmark"] > span`

**Failure 5:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span>Notification of Temporary Traffic Management at the following location L-71764 Baylough Bridge, Portarlington, Co. Laois</span>`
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
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://services.southwark.gov.uk/mysouthwark/" class="ext" data-extlink="" target="_blank" rel="noopener noreferrer" title="(opens in a new window)" aria-label="(opens in a new window)">`
- XPath: `.menu--main > .menu-item > a[aria-label="(opens in a new window)"][title="(opens in a new window)"][data-extlink=""]`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://moderngov.southwark.gov.uk/mgMemberIndex.aspx?bcr=1" class="ext" data-extlink="" target="_blank" rel="noopener noreferrer" title="(opens in a new window)" aria-label="(opens in a new window)">`
- XPath: `.menu-item:nth-child(3) > a[aria-label="(opens in a new window)"][title="(opens in a new window)"][data-extlink=""]`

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
- HTML: `<a target="_blank" href="https://translate.google.com/" class="google-translate-icon ext" aria-label="powered by Google Translate" data-extlink="" rel="noopener noreferrer" title="(opens in a new window)">`
- XPath: `.google-translate-icon`

### https://www.royalgreenwich.gov.uk/

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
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
- HTML: `<pre>Generated by cloudfront (CloudFront) Request ID: s4cVlZJPb_nvzXCSMhY3r4N_7tAlwD3cRYQRZvQnDw_EWYc9wqldbw== </pre>`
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
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span class="date">18 December 2026</span>`
- XPath: `.view-ncc-homepage-news-featured-items-with-image > .view-content > .views-row:nth-child(3) > article > .card-item-link > .content > .date`

**Failure 4:**
- First identified: 2026-12-21
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span class="date">18 December 2026</span>`
- XPath: `.view-ncc-homepage-news-items-with-image > .view-content > .views-row:nth-child(1) > article > .card-item-link > .content > .date`

**Failure 5:**
- First identified: 2026-12-21
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span class="date">17 December 2026</span>`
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
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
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
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html><head><title>403 Forbidden</title></head> <body> <center><h1>403 Forbidden</h1></center>         </body></html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-21
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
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
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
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
- First identified: 2026-12-21
- Message: Images must have alternative text
- HTML: `<img loading="lazy" src="/sites/default/files/styles/localgov_newsroom_teaser/public/migrated_files/hands-g151312231_1920_0.jpg?itok=trMDB2K-" width="360" height="200" data-once="allImages">`
- XPath: `.views-row:nth-child(1) > .views-field-field-media-image.views-field > .field-content > a[hreflang="en"] > img[width="360"][loading="lazy"][height="200"]`

#### Rule: [link-name](https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-21
- Message: Links must have discernible text
- HTML: `<a href="/news/2026/dec/financial-help-and-energy-advice-households-argyll-and-bute" hreflang="en"><img loading="lazy" src="/sites/default/files/styles/localgov_newsroom_teaser/public/migrated_files/hands-g151312231_1920_0.jpg?itok=trMDB2K-" width="360" height="200" data-once="allImages">  </a>`
- XPath: `.views-row:nth-child(1) > .views-field-field-media-image.views-field > .field-content > a[hreflang="en"]`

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
- First identified: 2026-12-12
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Form elements should have a visible label
- HTML: `<input title="Search" autocomplete="off" data-drupal-selector="edit-search-query" type="text" id="edit-search-query--2" name="search_query" value="" size="60" maxlength="128" placeholder="Search" class="form-text required" required="required" aria-required="true">`
- XPath: `#edit-search-query--2`

**Failure 2:**
- First identified: 2026-12-12
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Form elements should have a visible label
- HTML: `<input title="Search" autocomplete="off" data-drupal-selector="edit-search-query" type="text" id="edit-search-query" name="search_query" value="" size="60" maxlength="128" placeholder="Search" class="form-text required" required="required" aria-required="true">`
- XPath: `#edit-search-query`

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
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="js-form-item form-item js-form-type-textfield form-item-search-query js-form-item-search-query form-no-label">`
- XPath: `#batch-job-form > .js-form-item.form-item.js-form-type-textfield`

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
- HTML: `<article class="js-localgov-alert-banner localgov-alert-banner localgov-alert-banner--announcement localgov-alert-banner--homepage localgov-alert-banner--has-link" data-dismiss-alert-token="alert-116--91b40408248cb7eb06931bc0371764b3f4cb96fd" role="alert" data-once="allAlertBanners">`
- XPath: `.js-localgov-alert-banner`

**Failure 2:**
- First identified: 2026-12-21
- Message: ARIA role should be appropriate for the element
- HTML: `<article class="js-localgov-alert-banner localgov-alert-banner localgov-alert-banner--announcement localgov-alert-banner--homepage localgov-alert-banner--has-link" data-dismiss-alert-token="alert-116--91b40408248cb7eb06931bc0371764b3f4cb96fd" role="alert" data-once="allAlertBanners">`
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
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-21
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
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
- HTML: `<pre>Generated by cloudfront (CloudFront) Request ID: Kn8Ack4ECxVeJq4rbA4AxwnXEk6c0w-vddI7hMsE_-kRERzysNwn4Q== </pre>`
- XPath: `pre`

### https://www.havant.gov.uk/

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
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<div class="field field--name-localgov-news-date field--type-datetime field--label-hidden field__item">17 December 2026</div>`
- XPath: `.views-row:nth-child(1) > a[rel="bookmark"] > .wlgd-news-card > .node--type-localgov-news-article.node--view-mode-news-list > .field--name-localgov-news-date.field--type-datetime.field--label-hidden`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<div class="field field--name-localgov-news-date field--type-datetime field--label-hidden field__item">11 December 2026</div>`
- XPath: `.views-row:nth-child(2) > a[rel="bookmark"] > .wlgd-news-card > .node--type-localgov-news-article.node--view-mode-news-list > .field--name-localgov-news-date.field--type-datetime.field--label-hidden`

**Failure 3:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<div class="field field--name-localgov-news-date field--type-datetime field--label-hidden field__item">10 December 2026</div>`
- XPath: `.views-row:nth-child(3) > a[rel="bookmark"] > .wlgd-news-card > .node--type-localgov-news-article.node--view-mode-news-list > .field--name-localgov-news-date.field--type-datetime.field--label-hidden`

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

### https://www.n-kesteven.gov.uk/

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-21
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-21
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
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
- HTML: `<pre>Generated by cloudfront (CloudFront) Request ID: XQWMJD9daBh3seGya2NXqvVTdPlV3qANTDq_XBHCRZ5m3rjC0hTzqw== </pre>`
- XPath: `pre`

### https://www.northyorks.gov.uk/

#### Rule: [label-title-only](https://dequeuniversity.com/rules/axe/4.14/label-title-only?application=playwright)
**Impact**: serious

**Failure 1:**
- First identified: 2026-12-21
- Message: Form elements should have a visible label
- HTML: `<input title="Search" data-drupal-selector="edit-keys" placeholder="Search our website" id="edit-keys--hbpSJIytmlA" type="search" name="keys" value="" size="15" maxlength="128" class="form-search" style="background: rgb(255, 255, 255);">`
- XPath: `#edit-keys--hbpSJIytmlA`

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

### https://www.rutland.gov.uk/

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-21
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-21
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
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
- HTML: `<pre>Generated by cloudfront (CloudFront) Request ID: KbW2jIrisX558FnBJrsdFak3CTeQPbbPq90g7cylPvQzopSPa4D6HQ== </pre>`
- XPath: `pre`

### https://www.tipperarycoco.ie/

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

### https://westmorlandandfurness.gov.uk/

#### Rule: [landmark-no-duplicate-banner](https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should not have more than one banner landmark
- HTML: `<header class="lgd-header" aria-label="Navigation" data-once="allStickyHeaders">`
- XPath: `header`

**Failure 2:**
- First identified: 2026-12-12
- Message: Document should not have more than one banner landmark
- HTML: `<header class="lgd-header" aria-label="Navigation" data-once="allStickyHeaders">`
- XPath: `header`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="rc-anchor-invisible-text"><span>protected by <strong>reCAPTCHA</strong></span><div class="rc-anchor-pt"></div></div>`
- XPath: `iframe[title="reCAPTCHA"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="rc-anchor-invisible-text"><span>protected by <strong>reCAPTCHA</strong></span><div class="rc-anchor-pt"></div></div>`
- XPath: `iframe[title="reCAPTCHA"]`

### https://www.wirral.gov.uk/

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span class="checkbox-toggle-off" aria-hidden="true">Off</span>`
- XPath: `.checkbox-toggle-off`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<div class="skiptranslate goog-te-gadget" dir="ltr" style="">`
- XPath: `.goog-te-gadget`

**Failure 3:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<a class="VIpgJd-ZVi9od-l4eHX-hSRGPd" href="https://translate.google.com" target="_blank"><img src="https://www.gstatic.com/images/branding/googlelogo/1x/googlelogo_color_42x16dp.png" width="37px" height="14px" style="padding-right: 3px" alt="Google Translate">Translate</a>`
- XPath: `.VIpgJd-ZVi9od-l4eHX-hSRGPd`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.visually-hidden`

### https://www.wokingham.gov.uk/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Heading levels should only increase by one
- HTML: `<h4 class="heading heading--small">             Connect with us       </h4>`
- XPath: `h4`

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button type="button" aria-label="more information about our Cookie policy" class="find-more-button eu-cookie-compliance-more-button find-more-button-processed" tabindex="0">More info</button>`
- XPath: `.find-more-button`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="footer-banner__text">         <h2 class="heading heading--main">             Sign up to the Wokingham Borough Council Newsletter       </h2>                <p class="paragraph">       Get the latest news and updates within the area.   </p>           </div>`
- XPath: `.footer-banner__text`

### https://southhams.gov.uk/

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Document should have one main landmark
- HTML: `<html lang="en">`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div><h1 tabindex="-1" style="font-weight: normal; color: rgb(221, 107, 16); outline-color: rgba(0, 0, 0, 0);">Let's confirm you are human</h1></div>`
- XPath: `div:nth-child(3)`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div id="root-instructions" style="text-align: initial; align-self: center; line-height: 22px;"><p>Complete the security check before continuing. This step verifies that you are not a bot, which helps to protect your account and prevent spam.</p></div>`
- XPath: `#root-instructions`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<label for="amzn-captcha-lang-select" style="font-size: 0.875em; flex-basis: 100%;">Select language</label>`
- XPath: `label`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<select class="amzn-captcha-lang-selector" id="amzn-captcha-lang-select">`
- XPath: `#amzn-captcha-lang-select`

### https://westdevon.gov.uk/

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Document should have one main landmark
- HTML: `<html lang="en">`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div><h1 tabindex="-1" style="font-weight: normal; color: rgb(221, 107, 16); outline-color: rgba(0, 0, 0, 0);">Let's confirm you are human</h1></div>`
- XPath: `div:nth-child(3)`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div id="root-instructions" style="text-align: initial; align-self: center; line-height: 22px;"><p>Complete the security check before continuing. This step verifies that you are not a bot, which helps to protect your account and prevent spam.</p></div>`
- XPath: `#root-instructions`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<label for="amzn-captcha-lang-select" style="font-size: 0.875em; flex-basis: 100%;">Select language</label>`
- XPath: `label`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<select class="amzn-captcha-lang-selector" id="amzn-captcha-lang-select">`
- XPath: `#amzn-captcha-lang-select`

### https://www.northdevon.gov.uk

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.padding-horizontal.lgd-container > .localgov-alert-banner__inner > .localgov-alert-banner__content`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-localgov-image field--type-entity-reference field--label-hidden field__item">`
- XPath: `.field--name-localgov-image`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<input data-drupal-selector="edit-s" placeholder="Search" type="text" id="edit-s" name="s" value="" size="30" maxlength="128" class="form-text required" required="required">`
- XPath: `#edit-s`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="lgd-region lgd-region--pre-footer region region-pre-footer">`
- XPath: `.lgd-region--pre-footer`

**Failure 5:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.padding-horizontal.lgd-container > .localgov-alert-banner__inner > .localgov-alert-banner__content`

*... and 2 more failures for this rule*

### https://www.southkesteven.gov.uk/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Heading levels should only increase by one
- HTML: `<h4 class="field--name-field-display-title">           <span>Work begins to send £100 Household Energy Payment to eligible householders</span>          </h4>`
- XPath: `.views-row.lgd-row__one-third:nth-child(1) > .node--type-localgov-news-article.lgd-teaser.lgd-teaser--localgov-news-article > .card-link > .lgd-teaser__content.lgd-teaser__content--localgov-news-article > .text-wrapper > h4`

#### Rule: [image-redundant-alt](https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-12
- Message: Alternative text of images should not be repeated as text
- HTML: `<img loading="lazy" src="/sites/default/files/styles/manual_crop_28_9/public/2026-12/HEP%20homepage2_1.png?itok=RtLlaP24" width="917" height="927" alt="Household Energy Payment 2027" data-once="allImages">`
- XPath: `img[width="917"]`

#### Rule: [link-name](https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a class="social-media-link-icon--facebook" href="https://www.facebook.com/southkdc">         <span class="fab fa-facebook fa-2x"></span>       </a>`
- XPath: `.social-media-link-icon--facebook`

**Failure 2:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a class="social-media-link-icon--twitter" href="https://x.com/southkesteven">         <span class="fab fa-x-twitter fa-2x"></span>       </a>`
- XPath: `.social-media-link-icon--twitter`

**Failure 3:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a class="social-media-link-icon--instagram" href="https://www.instagram.com/discoversouthk">         <span class="fab fa-instagram fa-2x"></span>       </a>`
- XPath: `.social-media-link-icon--instagram`

**Failure 4:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a class="social-media-link-icon--linkedin" href="https://www.linkedin.com/company/south-kesteven-council">         <span class="fab fa-linkedin fa-2x"></span>       </a>`
- XPath: `.social-media-link-icon--linkedin`

**Failure 5:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a class="social-media-link-icon--youtube" href="https://www.youtube.com/@SouthKestevenGovUK">         <span class="fab fa-youtube fa-2x"></span>       </a>`
- XPath: `.social-media-link-icon--youtube`

#### Rule: [page-has-heading-one](https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Page should contain a level-one heading
- HTML: `<html lang="en" dir="ltr" class="sticky-header-html js" style="--lgd-sticky-header-position: 0px; --lgd-sticky-header-height: 121px;">`
- XPath: `html`

### https://www.sstaffs.gov.uk/

#### Rule: [aria-dialog-name](https://dequeuniversity.com/rules/axe/4.14/aria-dialog-name?application=playwright)
**Impact**: serious

**Failure 1:**
- First identified: 2026-12-12
- Message: ARIA dialog and alertdialog nodes should have an accessible name
- HTML: `<div id="prefix-overlay-outer" tabindex="0" role="dialog" aria-modal="true" aria-describedby="prefix-overlay-step1">`
- XPath: `#prefix-overlay-outer`

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<input type="submit" value="Subscribe" id="prefix-submitButton">`
- XPath: `#prefix-submitButton`

#### Rule: [meta-viewport-large](https://dequeuniversity.com/rules/axe/4.14/meta-viewport-large?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-12
- Message: Users should be able to zoom and scale the text up to 500%
- HTML: `<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=2.0, user-scalable=yes">`
- XPath: `meta[name="viewport"]:nth-child(29)`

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
- HTML: `<div class="email-alerts--text"><h3 class="email-alerts--heading h5">Stay connected</h3> <p>Sign up to receive news and updates from South Staffordshire Council</p> </div>`
- XPath: `.email-alerts--text`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="js-form-item form-item js-form-type-email form-item-email js-form-item-email form-no-label">`
- XPath: `.js-form-type-email`

**Failure 5:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h2>A-Z of services</h2>`
- XPath: `#block-atoz > h2`

*... and 1 more failures for this rule*

### https://www.knowsley.gov.uk/

#### Rule: [empty-heading](https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-12
- Message: Headings should not be empty
- HTML: `<h2 class="call-to-action-links-listing__title"></h2>`
- XPath: `.call-to-action-links-listing__title`

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a class="call-to-action__link ext" href="https://ats-knowsley.jgp.co.uk/vacancies?ga_client_id=9bc5e856-3dcd-488c-9f52-85aff59822ae" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener" title="(opens in a new window)">`
- XPath: `.call-to-action.paragraph--type--call-to-action.paragraph--view-mode--default > .ext[data-extlink=""][aria-label="(link is external)"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://knowsleyeps.co.uk/" class="ext" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener" title="(opens in a new window)">`
- XPath: `a[href$="knowsleyeps.co.uk/"]`

**Failure 3:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://yourlibrary.knowsley.gov.uk/" class="ext" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener" title="(opens in a new window)">`
- XPath: `.menu-item:nth-child(9) > .ext[data-extlink=""][aria-label="(link is external)"]`

**Failure 4:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://www.thelivewelldirectory.com/" class="ext" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener" title="(opens in a new window)">`
- XPath: `.menu-item:nth-child(12) > .ext[data-extlink=""][aria-label="(link is external)"]`

#### Rule: [landmark-no-duplicate-contentinfo](https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-contentinfo?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should not have more than one contentinfo landmark
- HTML: `<div class="eu-cookie-compliance-banner eu-cookie-compliance-banner-info eu-cookie-compliance-banner--categories cookies-notice" role="contentinfo" aria-label="cookienotice" aria-hidden="false">`
- XPath: `.eu-cookie-compliance-banner`

#### Rule: [link-name](https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a class="social-media-link-icon--facebook" href="https://www.facebook.com/knowsley.council">         <span class="fab fa-facebook fa-2x"></span>       </a>`
- XPath: `.social-media-link-icon--facebook`

**Failure 2:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a class="social-media-link-icon--youtube" href="https://www.youtube.com/knowsleycouncil">         <span class="fab fa-youtube fa-2x"></span>       </a>`
- XPath: `.social-media-link-icon--youtube`

**Failure 3:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a class="social-media-link-icon--instagram" href="https://www.instagram.com/knowsleycouncil">         <span class="fab fa-instagram fa-2x"></span>       </a>`
- XPath: `.social-media-link-icon--instagram`

**Failure 4:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a class="social-media-link-icon--pinterest" href="https://www.pinterest.com/knowsleycouncil">         <span class="fab fa-pinterest fa-2x"></span>       </a>`
- XPath: `.social-media-link-icon--pinterest`

**Failure 5:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a class="social-media-link-icon--flickr" href="https://www.flickr.com/photos/knowsleycouncil">         <span class="fab fa-flickr fa-2x"></span>       </a>`
- XPath: `.social-media-link-icon--flickr`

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
- HTML: `<span class="heading-intro">Welcome,</span>`
- XPath: `.heading-intro`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h1 class="page-title">How can we help?</h1>`
- XPath: `h1`

**Failure 5:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="js-form-item form-item js-form-type-search-api-autocomplete form-item-s js-form-item-s">`
- XPath: `.js-form-item`

#### Rule: [role-img-alt](https://dequeuniversity.com/rules/axe/4.14/role-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: [role="img"] and [role="image"] elements must have alternative text
- HTML: `<span class="fa-ext extlink" role="img" aria-hidden="false"><span class="fa fa-external-link" data-extlink-placement="append"></span></span>`
- XPath: `.call-to-action.paragraph--type--call-to-action.paragraph--view-mode--default > .ext[data-extlink=""][aria-label="(link is external)"] > .fa-ext.extlink[role="img"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: [role="img"] and [role="image"] elements must have alternative text
- HTML: `<span class="fa-ext extlink" role="img" aria-hidden="false"><span class="fa fa-external-link" data-extlink-placement="append"></span></span>`
- XPath: `a[href$="knowsleyeps.co.uk/"] > .fa-ext.extlink[role="img"]`

**Failure 3:**
- First identified: 2026-12-12
- Message: [role="img"] and [role="image"] elements must have alternative text
- HTML: `<span class="fa-ext extlink" role="img" aria-hidden="false"><span class="fa fa-external-link" data-extlink-placement="append"></span></span>`
- XPath: `.menu-item:nth-child(9) > .ext[data-extlink=""][aria-label="(link is external)"] > .fa-ext.extlink[role="img"]`

**Failure 4:**
- First identified: 2026-12-12
- Message: [role="img"] and [role="image"] elements must have alternative text
- HTML: `<span class="fa-ext extlink" role="img" aria-hidden="false"><span class="fa fa-external-link" data-extlink-placement="append"></span></span>`
- XPath: `.menu-item:nth-child(12) > .ext[data-extlink=""][aria-label="(link is external)"] > .fa-ext.extlink[role="img"]`

### https://new.calderdale.gov.uk/

#### Rule: [aria-allowed-role](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-21
- Message: ARIA role should be appropriate for the element
- HTML: `<li class="splide__slide cmbc-carousel_item is-active is-visible" id="carousel-mxwx8at3ls9cc-slide01" role="group" aria-roledescription="slide" aria-label="1 of 5" style="width: calc(100%);">`
- XPath: `#carousel-mxwx8at3ls9cc-slide01`

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span class="oit-inlay-header-title-text" data-bind="           text: strings.title,           visible: strings.title,         ">Web chat</span>`
- XPath: `#chatInlay`

#### Rule: [frame-title](https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright)
**Impact**: serious
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Frames must have an accessible name
- HTML: `<iframe src="javascript:false" title="" role="presentation" style="position: absolute; width: 0px; height: 0px; border: 0px;"></iframe>`
- XPath: `#chatInlay`

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a id="title-link" href="#" class="oit-inlay-header-title" data-bind="         attr: { 'aria-label': strings.maximizeAriaLabel }       " aria-label="Live chat is available. Press enter to maximize the live chat window">`
- XPath: `#chatInlay`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<p>We use cookies to improve your experience on our website.</p>`
- XPath: `#stcm-banner > p`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner__content`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg data-fa-pseudo-element="::after" data-prefix="fas" data-icon="chevron-right" class="svg-inline--fa fa-chevron-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" data-fa-i2svg="" alt="">`
- XPath: `a[href="/node/44"] > .fa-chevron-right[data-fa-pseudo-element="::after"][data-icon="chevron-right"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg data-fa-pseudo-element="::after" data-prefix="fas" data-icon="chevron-right" class="svg-inline--fa fa-chevron-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" data-fa-i2svg="" alt="">`
- XPath: `a[href="/node/616"] > .fa-chevron-right[data-fa-pseudo-element="::after"][data-icon="chevron-right"]`

**Failure 3:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg data-fa-pseudo-element="::after" data-prefix="fas" data-icon="chevron-right" class="svg-inline--fa fa-chevron-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" data-fa-i2svg="" alt="">`
- XPath: `a[href="/node/722"] > .fa-chevron-right[data-fa-pseudo-element="::after"][data-icon="chevron-right"]`

**Failure 4:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg data-fa-pseudo-element="::after" data-prefix="fas" data-icon="chevron-right" class="svg-inline--fa fa-chevron-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" data-fa-i2svg="" alt="">`
- XPath: `a[href="/node/735"] > .fa-chevron-right[data-fa-pseudo-element="::after"][data-icon="chevron-right"]`

**Failure 5:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg data-fa-pseudo-element="::after" data-prefix="fas" data-icon="chevron-right" class="svg-inline--fa fa-chevron-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" data-fa-i2svg="" alt="">`
- XPath: `a[href="/node/1225"] > .fa-chevron-right[data-fa-pseudo-element="::after"][data-icon="chevron-right"]`

*... and 19 more failures for this rule*

### https://www.elmbridge.gov.uk

#### Rule: [landmark-banner-is-top-level](https://dequeuniversity.com/rules/axe/4.14/landmark-banner-is-top-level?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Banner landmark should not be contained in another landmark
- HTML: `<div class="lgd-region lgd-region--header region region-header" role="banner">`
- XPath: `.lgd-region--header`

**Failure 2:**
- First identified: 2026-12-12
- Message: Banner landmark should not be contained in another landmark
- HTML: `<div class="lgd-region lgd-region--content region region-content" role="banner">`
- XPath: `.lgd-region--content`

**Failure 3:**
- First identified: 2026-12-12
- Message: Banner landmark should not be contained in another landmark
- HTML: `<div class="lgd-region lgd-region--content-bottom region region-content-bottom" role="banner">`
- XPath: `.lgd-region--content-bottom`

**Failure 4:**
- First identified: 2026-12-12
- Message: Banner landmark should not be contained in another landmark
- HTML: `<div class="lgd-region lgd-region--footer-first region region-footer-first" role="banner">`
- XPath: `.lgd-region--footer-first`

**Failure 5:**
- First identified: 2026-12-12
- Message: Banner landmark should not be contained in another landmark
- HTML: `<div class="lgd-region lgd-region--footer-second region region-footer-second" role="banner">`
- XPath: `.lgd-region--footer-second`

*... and 1 more failures for this rule*

#### Rule: [landmark-no-duplicate-banner](https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should not have more than one banner landmark
- HTML: `<header>         <h1 class="visually-hidden">Welcome to Elmbridge.gov.uk</h1>       </header>`
- XPath: `body > header`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<header>         <h1 class="visually-hidden">Welcome to Elmbridge.gov.uk</h1>       </header>`
- XPath: `body > header`

### https://www.bedford.gov.uk/

#### Rule: [aria-allowed-role](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-21
- Message: ARIA role should be appropriate for the element
- HTML: `<article class="js-localgov-alert-banner localgov-alert-banner localgov-alert-banner--announcement localgov-alert-banner--homepage localgov-alert-banner--no-link" data-dismiss-alert-token="alert-157--f3e9904e2cf31f332fc1d6bf655e22303f67fede" role="alert" data-once="allAlertBanners">`
- XPath: `.js-localgov-alert-banner`

#### Rule: [aria-dialog-name](https://dequeuniversity.com/rules/axe/4.14/aria-dialog-name?application=playwright)
**Impact**: serious

**Failure 1:**
- First identified: 2026-12-12
- Message: ARIA dialog and alertdialog nodes should have an accessible name
- HTML: `<div id="prefix-overlay-outer" tabindex="0" role="dialog" aria-modal="true" aria-describedby="prefix-overlay-step1">`
- XPath: `#prefix-overlay-outer`

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Heading levels should only increase by one
- HTML: `<h3 class="services-menu-title">Services</h3>`
- XPath: `.services-menu-title`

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
- HTML: `<div class="field field--name-field-landing-banner field--type-entity-reference field--label-hidden field__item">`
- XPath: `.field--name-field-landing-banner`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div id="block-bbc-theme-homepagebannercontent" class="block block-block-content block-block-contentf12e6c3d-df74-44c1-b0c3-99781afd32f8">`
- XPath: `#block-bbc-theme-homepagebannercontent`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<input placeholder="Search" autocomplete="off" data-drupal-selector="edit-s" type="text" id="edit-s" name="s" value="" size="30" maxlength="128" class="form-text required" required="required">`
- XPath: `#edit-s`

### https://www.lbbd.gov.uk/

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html><head><title>403 Forbidden</title></head> <body> <center><h1>403 Forbidden</h1></center>         </body></html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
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

### https://www.rbkc.gov.uk/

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

### https://www.milton-keynes.gov.uk/

#### Rule: [aria-allowed-role](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-12
- Message: ARIA role should be appropriate for the element
- HTML: `<button role="listitem" class="qc-cmp2-list-item-header" aria-label="Opt-Outs" aria-live="polite">`
- XPath: `button[aria-label="Opt-Outs"]`

**Failure 2:**
- First identified: 2026-12-12
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: ARIA role should be appropriate for the element
- HTML: `<li id="Google Basic Consents" class="qc-cmp2-list-item qc-cmp2-expanded" role="list">`
- XPath: `#Google\ Basic\ Consents`

**Failure 3:**
- First identified: 2026-12-12
- Message: ARIA role should be appropriate for the element
- HTML: `<button class="qc-cmp2-list-item-header" role="listitem" aria-label="Google consents" aria-live="polite">`
- XPath: `button[aria-label="Google consents"]`

#### Rule: [aria-required-children](https://dequeuniversity.com/rules/axe/4.14/aria-required-children?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Certain ARIA roles must contain particular children
- HTML: `<li id="Google Basic Consents" class="qc-cmp2-list-item qc-cmp2-expanded" role="list">`
- XPath: `#Google\ Basic\ Consents`

#### Rule: [aria-required-parent](https://dequeuniversity.com/rules/axe/4.14/aria-required-parent?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Certain ARIA roles must be contained by particular parents
- HTML: `<button role="listitem" class="qc-cmp2-list-item-header" aria-label="Opt-Outs" aria-live="polite">`
- XPath: `button[aria-label="Opt-Outs"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: Certain ARIA roles must be contained by particular parents
- HTML: `<p class="qc-cmp2-list-item-title" role="listitem"><p>Google consents</p></p>`
- XPath: `.qc-cmp2-list-item-title[role="listitem"]`

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-21
- Message: Buttons must have discernible text
- HTML: `<button tabindex="0" role="switch" aria-checked="false" class="qc-cmp2-toggle css-w01txj"><div class="toggle"></div><p class="text off" aria-label="Toggle off">OFF</p><p class="text on" aria-label="Toggle on">ON</p></button>`
- XPath: `.qc-cmp2-expandable-info:nth-child(1) > .qc-cmp2-toggle-switch > .qc-cmp2-toggle.css-w01txj[role="switch"]`

**Failure 2:**
- First identified: 2026-12-21
- Message: Buttons must have discernible text
- HTML: `<button tabindex="0" role="switch" aria-checked="false" class="qc-cmp2-toggle css-w01txj"><div class="toggle"></div><p class="text off" aria-label="Toggle off">OFF</p><p class="text on" aria-label="Toggle on">ON</p></button>`
- XPath: `.qc-cmp2-expandable-info:nth-child(2) > .qc-cmp2-toggle-switch > .qc-cmp2-toggle.css-w01txj[role="switch"]`

**Failure 3:**
- First identified: 2026-12-21
- Message: Buttons must have discernible text
- HTML: `<button tabindex="0" role="switch" aria-checked="false" class="qc-cmp2-toggle css-w01txj"><div class="toggle"></div><p class="text off" aria-label="Toggle off">OFF</p><p class="text on" aria-label="Toggle on">ON</p></button>`
- XPath: `.qc-cmp2-expandable-info:nth-child(3) > .qc-cmp2-toggle-switch > .qc-cmp2-toggle.css-w01txj[role="switch"]`

**Failure 4:**
- First identified: 2026-12-21
- Message: Buttons must have discernible text
- HTML: `<button tabindex="0" role="switch" aria-checked="false" class="qc-cmp2-toggle css-w01txj"><div class="toggle"></div><p class="text off" aria-label="Toggle off">OFF</p><p class="text on" aria-label="Toggle on">ON</p></button>`
- XPath: `.qc-cmp2-expandable-info:nth-child(4) > .qc-cmp2-toggle-switch > .qc-cmp2-toggle.css-w01txj[role="switch"]`

**Failure 5:**
- First identified: 2026-12-21
- Message: Buttons must have discernible text
- HTML: `<button tabindex="0" role="switch" aria-checked="false" class="qc-cmp2-toggle css-w01txj"><div class="toggle"></div><p class="text off" aria-label="Toggle off">OFF</p><p class="text on" aria-label="Toggle on">ON</p></button>`
- XPath: `.qc-cmp2-expandable-info:nth-child(5) > .qc-cmp2-toggle-switch > .qc-cmp2-toggle.css-w01txj[role="switch"]`

*... and 2 more failures for this rule*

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

#### Rule: [list](https://dequeuniversity.com/rules/axe/4.14/list?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <ul> and <ol> must only directly contain <li>, <script> or <template> elements
- HTML: `<ul class="qc-cmp2-consent-list css-12exy1k">`
- XPath: `.css-12exy1k`

**Failure 2:**
- First identified: 2026-12-12
- Message: <ul> and <ol> must only directly contain <li>, <script> or <template> elements
- HTML: `<ul class="qc-cmp2-consent-list css-def7e2">`
- XPath: `.css-def7e2`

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
- HTML: `<div class="field field--name-field-landing-banner field--type-entity-reference field--label-hidden field__items">`
- XPath: `.field--name-field-landing-banner`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div id="block-homepagebannercontent" class="block block-block-content block-block-content065139dd-3323-4556-84e7-e4bce3b95d5f">`
- XPath: `#block-homepagebannercontent`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="js-form-item form-item js-form-type-textfield form-item-search js-form-item-search">`
- XPath: `.js-form-item`

### https://www.redcar-cleveland.gov.uk/

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html><head><title>403 Forbidden</title></head> <body> <center><h1>403 Forbidden</h1></center>         </body></html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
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

### https://www.sheffield.gov.uk/

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button class="scc-feedback__button js-toggle-disclosure js-processed" aria-controls="scc-feedback__form" aria-expanded="false" aria-label="Show feedback form">                 Give feedback               </button>`
- XPath: `button[aria-label="Show feedback form"]`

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
- HTML: `<h1>For you and your city</h1>`
- XPath: `h1`

**Failure 3:**
- First identified: 2026-12-21
- Message: All page content should be contained by landmarks
- HTML: `<div class="js-form-item form-item js-form-type-search-api-autocomplete form-item-s js-form-item-s">`
- XPath: `#views-exposed-form-search-results-embed-1-6b2777edade1e-block > .js-form-type-search-api-autocomplete.form-item-s.js-form-item-s`

### https://www.west-lindsey.gov.uk/

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-21
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-21
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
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
- HTML: `<pre>Generated by cloudfront (CloudFront) Request ID: H5LpQmRtPh2aizr6AiE3LBrx4v0v5MPW_LQFpDfh7WUSo3Qh42gcxg== </pre>`
- XPath: `pre`

### https://www.bracknell-forest.gov.uk/

#### Rule: [tabindex](https://dequeuniversity.com/rules/axe/4.14/tabindex?application=playwright)
**Impact**: serious

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements should not have tabindex greater than zero
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link" tabindex="1">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements should not have tabindex greater than zero
- HTML: `<div class="site-logo" tabindex="2">         <img src="/themes/custom/bfc/logo.svg" alt="Bracknell Forest Council">       </div>`
- XPath: `.site-logo`

**Failure 3:**
- First identified: 2026-12-12
- Message: Elements should not have tabindex greater than zero
- HTML: `<button aria-controls="main-menu-wrapper" aria-expanded="false" type="button" class="menu__button" tabindex="3">`
- XPath: `.menu__button`

### https://www.croydon.gov.uk/

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button class="js-chatbot__open-button chatbot__open-button" aria-label="Open chatbot">`
- XPath: `.chatbot__open-button`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button class="js-chatbot__min-button" aria-label="Minimise Chatbot">       <span class="label">Hide</span>       <i class="fas fa-times" aria-hidden="true"></i>     </button>`
- XPath: `.js-chatbot__min-button`

#### Rule: [landmark-no-duplicate-contentinfo](https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-contentinfo?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should not have more than one contentinfo landmark
- HTML: `<div class="eu-cookie-compliance-banner eu-cookie-compliance-banner-info eu-cookie-compliance-banner--categories cookies-notice" role="contentinfo" aria-label="cookienotice" aria-hidden="false">`
- XPath: `.eu-cookie-compliance-banner`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<div id="block-localgov-base-croydon-searchform" role="search" class="search-block-form google-cse block block-search block-search-form-block" data-drupal-selector="search-block-form" novalidate="novalidate">`
- XPath: `#block-localgov-base-croydon-searchform`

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

### https://www.walthamforest.gov.uk/

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button class="lgd-header__toggle lgd-header__toggle--secondary nav-icon nav-icon--toggle" data-target="lgd-header__nav--secondary" aria-controls="lgd-header__nav--secondary" aria-expanded="false" aria-label="Services: jump to services" data-once="header-toggle header-toggle-override">`
- XPath: `.lgd-header__toggle`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="search-block__top">              <h1 class="search-block__heading">Welcome to Waltham Forest</h1>                 </div>`
- XPath: `.search-block__top`

### https://www.westminster.gov.uk/

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="col-md-12">`
- XPath: `.col-md-12`

### https://www.westnorthants.gov.uk

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button title="Alphabetical services" aria-label="Order services alphabetically" class="sc-chBrGU fOPVlT" name="alphabetical services">Alphabetical</button>`
- XPath: `button[title="Alphabetical services"]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<p class="sc-hOPhIv bEPIdv">Tell us whether you accept cookies</p>`
- XPath: `.sc-hOPhIv`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="sc-dsXAfi edHTSM"><p>We use <a href="/your-council/cookies">cookies to collect information</a> about how you use this website. We use this information to make it work as well as possible and help make improvements.</p></div>`
- XPath: `.sc-dsXAfi`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="sc-dpropk cxbQRu">`
- XPath: `.sc-dpropk`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div id="promoted-services-tabpanel-0" aria-labelledby="promoted-services-tab-0" role="tabpanel" class="sc-hgRRWJ cSQKxp">`
- XPath: `#promoted-services-tabpanel-0`

### https://www.brighton-hove.gov.uk/

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<div class="date">2026-12-21 07:05:02 UTC</div>`
- XPath: `#main-iframe`

#### Rule: [document-title](https://dequeuniversity.com/rules/axe/4.14/document-title?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Documents must have <title> element to aid in navigation
- HTML: `<html style="height:100%">`
- XPath: `html`

#### Rule: [frame-title](https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright)
**Impact**: serious
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Frames must have an accessible name
- HTML: `<iframe id="main-iframe" src="/_Incapsula_Resource..." frameborder="0" width="100%" height="100%" marginheight="0px" marginwidth="0px">`
- XPath: `#main-iframe`

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <html> element must have a lang attribute
- HTML: `<html style="height:100%">`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should have one main landmark
- HTML: `<html style="height:100%">`
- XPath: `html`

**Failure 2:**
- First identified: 2026-12-12
- Message: Document should have one main landmark
- HTML: `<html lang="en">`
- XPath: `#main-iframe`

#### Rule: [page-has-heading-one](https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Page should contain a level-one heading
- HTML: `<html style="height:100%">`
- XPath: `html`

**Failure 2:**
- First identified: 2026-12-12
- Message: Page should contain a level-one heading
- HTML: `<html lang="en">`
- XPath: `#main-iframe`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="container">`
- XPath: `#main-iframe`


## Accessibility assessment coverage

**Automated accessibility findings are evidence, not proof of conformance.** Automated rules evaluate specific conditions and do not establish that a WCAG success criterion is met.

- Catalogue: `wcag-spine-2.2-2026-11-26`
- Conformance target: WCAG 2.2, Level AA
- Criteria with a mapped automated rule: 48 of 86
- Criteria where a rule produced a result: 24 of 86
- Criteria with no mapped automated rule: 38 of 86
- Criteria with a manual procedure: 39 of 86
- Criteria with a recorded human assessment: 0 in this report

No human assessment records are stored in the scan artifacts. The downloadable HTML report contains guided manual procedures and an assessment workspace that stores records in your browser or in a JSON file you export. Manual testing may also have been performed elsewhere and is not recorded here.

Limitations of this scan's automation:

- axe failed on 3 page(s); its results are partial.
- AccessLint failed on 7 page(s); its results are partial.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.
- Every accepted page was scanned.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 9320
- Correlated issues (2+ engines, same resolved target): 10
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 10
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 164
- Related but distinct findings: 0
- Target disagreements: 20
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 9110

### Observations per page and engine

| Page | accesslint | axe |
|:---|---:---:|---:|
| https://www.lbhf.gov.uk/ | 8357 | 52 |
| https://new.calderdale.gov.uk/ | 28 | 30 |
| https://www.kingston.gov.uk/ | 54 | 0 |
| https://www.milton-keynes.gov.uk/ | 32 | 21 |
| https://www.sstaffs.gov.uk/ | 29 | 9 |
| https://www.luton.gov.uk/ | 32 | 4 |
| https://www.bedford.gov.uk/ | 28 | 7 |
| https://www.knowsley.gov.uk/ | 15 | 20 |
| https://www.bracknell-forest.gov.uk/ | 28 | 3 |
| https://laois.ie/ | 17 | 10 |
| https://haringey.gov.uk/ | 23 | 3 |
| https://www.solihull.gov.uk/ | 17 | 5 |
| https://www.staffordshire.gov.uk/ | 10 | 12 |
| https://www.northumberland.gov.uk/ | 11 | 10 |
| https://carlow.ie/ | 17 | 2 |
| https://www.galwaycity.ie/ | 16 | 3 |
| https://www.elmbridge.gov.uk/ | 10 | 8 |
| https://www.southkesteven.gov.uk/ | 10 | 8 |
| https://www.havant.gov.uk/ | 8 | 9 |
| https://www.gedling.gov.uk/ | 13 | 3 |
| https://www.westmorlandandfurness.gov.uk/ | 12 | 4 |
| https://www.brighton-hove.gov.uk/ | 6 | 9 |
| https://www.canterbury.gov.uk/ | 7 | 8 |
| https://www.rbwm.gov.uk/ | 9 | 6 |
| https://www.croydon.gov.uk/ | 7 | 6 |

### Correlated findings

#### ACT b5c3f8 — https://www.eastcambs.gov.uk/

- Target: `dom:v1:82d3edd2b884067e419a2caab78b38d42a8785821b77aa10064a0044d23d3f0a:/html[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/28/accesslint/failures/2` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/28/axe/failures/0` |

#### ACT b5c3f8 — https://www.hart.gov.uk/

- Target: `dom:v1:0fc0a1901257d8532f973954536aed3a7a53c4c9b0b138b8953074cd77bfce7a:/html[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/37/accesslint/failures/4` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/37/axe/failures/0` |

#### ACT b5c3f8 — https://www.lbbd.gov.uk/

- Target: `dom:v1:82d3edd2b884067e419a2caab78b38d42a8785821b77aa10064a0044d23d3f0a:/html[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `html-has-lang` | `html` | css | `report.json#/results/56/axe/failures/0` |
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/56/accesslint/failures/2` |

#### ACT b5c3f8 — https://www.n-kesteven.gov.uk/

- Target: `dom:v1:8fd71d9899fe3b512fb9f2f99392dae2056bf5b2a60fc2fc0ddc88f2c4713123:/html[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `html-has-lang` | `html` | css | `report.json#/results/39/axe/failures/0` |
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/39/accesslint/failures/4` |

#### ACT b5c3f8 — https://www.northtyneside.gov.uk/

- Target: `dom:v1:4f419969811b8686fa6f3da6ab78d8abd66fef19bd3516e3dc08f56538a25164:/html[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/12/accesslint/failures/4` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/12/axe/failures/0` |

#### ACT b5c3f8 — https://www.redcar-cleveland.gov.uk/

- Target: `dom:v1:82d3edd2b884067e419a2caab78b38d42a8785821b77aa10064a0044d23d3f0a:/html[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `html-has-lang` | `html` | css | `report.json#/results/60/axe/failures/0` |
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/60/accesslint/failures/2` |

#### ACT b5c3f8 — https://www.royalgreenwich.gov.uk/

- Target: `dom:v1:d979f2c4f3f7576767d397d0aa12a95775254e7d9d2da60292e2c2d275e1d7e9:/html[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `html-has-lang` | `html` | css | `report.json#/results/24/axe/failures/0` |
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/24/accesslint/failures/4` |

#### ACT b5c3f8 — https://www.rutland.gov.uk/

- Target: `dom:v1:82cf3c9277a57435a2e9a94826e5e5aa948760256c6e99469ca20438a000fff7:/html[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/41/accesslint/failures/4` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/41/axe/failures/0` |

#### ACT b5c3f8 — https://www.west-lindsey.gov.uk/

- Target: `dom:v1:a20da115f9f3c0cd2be6070223522a702574988525d1afdbd49422c8a8dc2a3d:/html[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/62/accesslint/failures/4` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/62/axe/failures/0` |

#### ACT b5c3f8 — https://www.woking.gov.uk/

- Target: `dom:v1:82d3edd2b884067e419a2caab78b38d42a8785821b77aa10064a0044d23d3f0a:/html[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/9/accesslint/failures/2` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/9/axe/failures/0` |

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT 4e8ab6 — https://www.galwaycity.ie/
  - Target: `dom:v1:0a5a1ff8be739f8e3c5de0c5893be6a282e4fea53cd4d4a3f042fb70187e7aaf:/html[1]/body[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/a[1]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT c487ae — https://www.knowsley.gov.uk/
  - Target: `dom:v1:d2f45f45602381817181b45bda0df0dcf8a7f3a869d09db56bee2c956108a660:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`
  - Only engine: axe (link-name)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://www.tipperarycoco.ie/
  - Target: `dom:v1:f7bdcf8d2a202a83a68c77b1ff74fb45abc0a8f61a166088e75a08883803e521:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 4e8ab6 — https://www.lbhf.gov.uk/
  - Target: `dom:v1:e01bf1361bac59011536a0230b5d3e8f60d5db63cf7c74bf878a643f679e2f21:/html[1]/body[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[4]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT c487ae — https://www.southkesteven.gov.uk/
  - Target: `dom:v1:9076a6abf401851de226864ed130dbabf20b051557b0bfdb9f09f87992394596:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/ul[1]/li[4]/a[1]`
  - Only engine: axe (link-name)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 4e8ab6 — https://laois.ie/
  - Target: `dom:v1:002d4719e9d75472a0701e681db98125c2dd09e4642b866e46687b92ee33c1b6:/html[1]/body[1]/div[2]/div[2]/div[1]/div[1]/div[2]/div[3]/div[5]/div[1]/div[2]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 4e8ab6 — https://www.lbhf.gov.uk/
  - Target: `dom:v1:e01bf1361bac59011536a0230b5d3e8f60d5db63cf7c74bf878a643f679e2f21:/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 4e8ab6 — https://www.galwaycity.ie/
  - Target: `dom:v1:0a5a1ff8be739f8e3c5de0c5893be6a282e4fea53cd4d4a3f042fb70187e7aaf:/html[1]/body[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[2]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT afw4f7 — https://www.havant.gov.uk/
  - Target: `dom:v1:67cea0d89c0201fe36fb1dd971168a21fc47d17c09b9d0828d255cc711046d3e:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[4]/form[1]/div[2]/input[1]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 4e8ab6 — https://haringey.gov.uk/
  - Target: `dom:v1:3178e8f38723c30035230ab3ed997903735481c9f0b686e60527d87ac65e495e:/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 4e8ab6 — https://www.luton.gov.uk/
  - Target: `dom:v1:6e9fa68aca237a2d88fe49aa30294b537cd421e02437fe05a303ec29eadbd1e4:/html[1]/body[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[3]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 307n5z — https://www.croydon.gov.uk/
  - Target: `dom:v1:03cf0bffb111fde387a459f85025a091edd295c57da979af4634b7619112ce98:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[8]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]/button[1]`
  - Only engine: AccessLint (aria/presentational-children-focusable)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 4e8ab6 — https://www.luton.gov.uk/
  - Target: `dom:v1:6e9fa68aca237a2d88fe49aa30294b537cd421e02437fe05a303ec29eadbd1e4:/html[1]/body[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[4]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 09o5cg — https://www.clarecoco.ie/
  - Target: `dom:v1:6a22976ab759999ce0aaa216cd7b6fcd4199f79986eb08bd796b25d1e8fce74d:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 4e8ab6 — https://www.lbhf.gov.uk/
  - Target: `dom:v1:e01bf1361bac59011536a0230b5d3e8f60d5db63cf7c74bf878a643f679e2f21:/html[1]/body[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[2]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 09o5cg — https://www.clarecoco.ie/
  - Target: `dom:v1:6a22976ab759999ce0aaa216cd7b6fcd4199f79986eb08bd796b25d1e8fce74d:/html[1]/body[1]/div[3]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 307n5z — https://www.croydon.gov.uk/
  - Target: `dom:v1:03cf0bffb111fde387a459f85025a091edd295c57da979af4634b7619112ce98:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]/button[1]`
  - Only engine: AccessLint (aria/presentational-children-focusable)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT ff89c9 — https://www.milton-keynes.gov.uk/
  - Target: `dom:v1:c39c64c6eeec3446f77b34a01dff6a106b7b976320050bebba044750dae07aff:/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/button[1]`
  - Only engine: axe (aria-required-parent)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/svg[1]`
  - Only engine: AccessLint (text-alternatives/svg-img-alt)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bc659a — https://www.newport.gov.uk/
  - Target: `dom:v1:c028b78b68c3da8fa01391a3dcaeb675fb082c87eb17a87c81c92d09d4ace520:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.lambeth.gov.uk/
  - Target: `dom:v1:b2289928c7ce0f7f42f8331451d815dbf2f6295298913d564aae20706d0ff80a:/html[1]/body[1]/div[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[3]/div[1]/form[1]/button[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/svg[1]`
  - Only engine: AccessLint (text-alternatives/svg-img-alt)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/svg[1]`
  - Only engine: AccessLint (text-alternatives/svg-img-alt)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/a[3]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT c487ae — https://www.knowsley.gov.uk/
  - Target: `dom:v1:d2f45f45602381817181b45bda0df0dcf8a7f3a869d09db56bee2c956108a660:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`
  - Only engine: axe (link-name)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 4e8ab6 — https://www.galwaycity.ie/
  - Target: `dom:v1:0a5a1ff8be739f8e3c5de0c5893be6a282e4fea53cd4d4a3f042fb70187e7aaf:/html[1]/body[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[3]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[2]/div[2]/div[1]/a[1]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT c487ae — https://www.southkesteven.gov.uk/
  - Target: `dom:v1:9076a6abf401851de226864ed130dbabf20b051557b0bfdb9f09f87992394596:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/ul[1]/li[2]/a[1]`
  - Only engine: axe (link-name)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT ff89c9 — https://www.staffordshire.gov.uk/
  - Target: `dom:v1:f582211d865b64a2f489a7922e1aa4ea1457c59d1d8418f984c400a3aa21b7c5:/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/button[1]`
  - Only engine: axe (aria-required-parent)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 4e8ab6 — https://www.luton.gov.uk/
  - Target: `dom:v1:6e9fa68aca237a2d88fe49aa30294b537cd421e02437fe05a303ec29eadbd1e4:/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[4]/div[2]/div[1]/div[2]/div[1]/div[2]/article[1]/div[1]/div[2]/h3[1]/a[1]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]/svg[1]`
  - Only engine: AccessLint (text-alternatives/svg-img-alt)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/a[5]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 4e8ab6 — https://www.solihull.gov.uk/
  - Target: `dom:v1:eae1a0c8e5ca8d7e129ad7a6a7855f713e22edb7ea29c3162aa56544231f062e:/html[1]/body[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 09o5cg — https://www.clarecoco.ie/
  - Target: `dom:v1:6a22976ab759999ce0aaa216cd7b6fcd4199f79986eb08bd796b25d1e8fce74d:/html[1]/body[1]/div[3]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/h2[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 09o5cg — https://laois.ie/
  - Target: `dom:v1:002d4719e9d75472a0701e681db98125c2dd09e4642b866e46687b92ee33c1b6:/html[1]/body[1]/div[4]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[7]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/p[1]/a[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/svg[1]`
  - Only engine: AccessLint (text-alternatives/svg-img-alt)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/form[1]/div[1]/div[1]/select[2]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT c487ae — https://www.southkesteven.gov.uk/
  - Target: `dom:v1:9076a6abf401851de226864ed130dbabf20b051557b0bfdb9f09f87992394596:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/ul[1]/li[1]/a[1]`
  - Only engine: axe (link-name)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/a[4]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 2ee8b8 — https://www.wokingham.gov.uk/
  - Target: `dom:v1:8adb0115925c3425f78992f16bd671ca42a61c4bec59f3d22a9bfcf1ed3948b1:/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/button[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/svg[1]`
  - Only engine: AccessLint (text-alternatives/svg-img-alt)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 4e8ab6 — https://www.lbhf.gov.uk/
  - Target: `dom:v1:e01bf1361bac59011536a0230b5d3e8f60d5db63cf7c74bf878a643f679e2f21:/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- Non-text content lacks a text alternative — https://www.argyll-bute.gov.uk/
  - Target: `dom:v1:bb7f5c764f131589bf4e00de2801cfa42c155a51c7e4cd031eaf1d63074806b7:/html[1]/body[1]/div[2]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]/img[1]`
  - Only engine: AccessLint (text-alternatives/img-alt)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 4e8ab6 — https://www.galwaycity.ie/
  - Target: `dom:v1:0a5a1ff8be739f8e3c5de0c5893be6a282e4fea53cd4d4a3f042fb70187e7aaf:/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT bc659a — https://www.rbkc.gov.uk/
  - Target: `dom:v1:428502a814796a166e1b6b3184d4d025ab3ce7d06a0033c73881a104c4c74b6e:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/svg[1]`
  - Only engine: AccessLint (text-alternatives/svg-img-alt)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 09o5cg — https://www.northumberland.gov.uk/
  - Target: `dom:v1:97ba5acceb66461d327c72a9c02acf6b368eeed68e3e81887bde651f6434b301:/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/a[1]/div[2]/span[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT bc659a — https://www.dumfriesandgalloway.gov.uk/
  - Target: `dom:v1:77e1d9254826a7ebbfb07700541a76bd27cbff8f8baeea2833d40a0b8d6be6d6:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.westmorlandandfurness.gov.uk/
  - Target: `dom:v1:72b77054e85ab3b10ee7f9d90fe51ba573f1768a5ca33b99176d30b9ac605f87:/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.galway.ie/en
  - Target: `dom:v1:193153a7dbc4c5bd3a6db6e2ec7629dce09dd8765ca599bbcce85bd4f7bf4176:/html[1]/body[1]/div[1]/header[1]/div[1]/div[2]/button[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/svg[1]`
  - Only engine: AccessLint (text-alternatives/svg-img-alt)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/svg[1]`
  - Only engine: AccessLint (text-alternatives/svg-img-alt)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/a[2]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 4e8ab6 — https://carlow.ie/
  - Target: `dom:v1:6581344d2ca78dcd6d8eace130dc0d244ff0ad3323dc3af378260f033d2daa9e:/html[1]/body[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[3]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 4e8ab6 — https://carlow.ie/
  - Target: `dom:v1:6581344d2ca78dcd6d8eace130dc0d244ff0ad3323dc3af378260f033d2daa9e:/html[1]/body[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[4]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 2ee8b8 — https://www.gedling.gov.uk/
  - Target: `dom:v1:2b90dcdc9f5dde57a98fc84d28165ec554de49342211355ae7b338d60fee81e5:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/button[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 09o5cg — https://www.wirral.gov.uk/
  - Target: `dom:v1:e518b7ff4af3954420cc132c4a30f6a07a359c05d8b0f8a1a891261ef6dc6819:/html[1]/body[1]/div[2]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[3]/div[1]/div[1]/span[1]/a[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 09o5cg — https://www.clarecoco.ie/
  - Target: `dom:v1:6a22976ab759999ce0aaa216cd7b6fcd4199f79986eb08bd796b25d1e8fce74d:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[3]/h2[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 4e8ab6 — https://www.luton.gov.uk/
  - Target: `dom:v1:6e9fa68aca237a2d88fe49aa30294b537cd421e02437fe05a303ec29eadbd1e4:/html[1]/body[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[2]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT c487ae — https://www.argyll-bute.gov.uk/
  - Target: `dom:v1:bb7f5c764f131589bf4e00de2801cfa42c155a51c7e4cd031eaf1d63074806b7:/html[1]/body[1]/div[2]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]`
  - Only engine: AccessLint (navigable/link-name)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 4e8ab6 — https://carlow.ie/
  - Target: `dom:v1:6581344d2ca78dcd6d8eace130dc0d244ff0ad3323dc3af378260f033d2daa9e:/html[1]/body[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT bc659a — https://www.tipperarycoco.ie/
  - Target: `dom:v1:f7bdcf8d2a202a83a68c77b1ff74fb45abc0a8f61a166088e75a08883803e521:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[2]/div[1]/form[1]/div[2]/input[1]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/a[1]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 4e8ab6 — https://www.solihull.gov.uk/
  - Target: `dom:v1:eae1a0c8e5ca8d7e129ad7a6a7855f713e22edb7ea29c3162aa56544231f062e:/html[1]/body[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[4]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT oj04fd — https://www.ipswich.gov.uk/
  - Target: `dom:v1:e8e87a667b0623ff44e0cee2d15f0e5dd662866b2fe9d700be1953efa86b5ac1:/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/form[1]/table[1]/tbody[1]/tr[1]/td[1]/div[1]/table[1]/tbody[1]/tr[1]/td[1]/input[1]`
  - Only engine: AccessLint (keyboard-accessible/focus-visible)
  - Mapped to the same ACT rule but silent here: ALFA — a candidate for review.
  - No comparable rule: axe, Equal Access.
- ACT 09o5cg — https://www.wirral.gov.uk/
  - Target: `dom:v1:e518b7ff4af3954420cc132c4a30f6a07a359c05d8b0f8a1a891261ef6dc6819:/html[1]/body[1]/div[2]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[3]/div[1]/div[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 4e8ab6 — https://carlow.ie/
  - Target: `dom:v1:6581344d2ca78dcd6d8eace130dc0d244ff0ad3323dc3af378260f033d2daa9e:/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 4e8ab6 — https://www.solihull.gov.uk/
  - Target: `dom:v1:eae1a0c8e5ca8d7e129ad7a6a7855f713e22edb7ea29c3162aa56544231f062e:/html[1]/body[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[3]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[2]/div[3]/div[1]/a[1]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 09o5cg — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/iframe[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
  - Frame-scoped: reported inside a nested document (#chatInlay &gt; #title-link &gt; .oit-inlay-header-title-text). Other engines may not scan frames, so their silence is not a missed detection.
- ACT 09o5cg — https://www.clarecoco.ie/
  - Target: `dom:v1:6a22976ab759999ce0aaa216cd7b6fcd4199f79986eb08bd796b25d1e8fce74d:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/h2[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT c487ae — https://www.knowsley.gov.uk/
  - Target: `dom:v1:d2f45f45602381817181b45bda0df0dcf8a7f3a869d09db56bee2c956108a660:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`
  - Only engine: axe (link-name)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[4]/form[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 4e8ab6 — https://laois.ie/
  - Target: `dom:v1:002d4719e9d75472a0701e681db98125c2dd09e4642b866e46687b92ee33c1b6:/html[1]/body[1]/div[2]/div[2]/div[1]/div[1]/div[2]/div[3]/div[6]/div[1]/div[2]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[4]/div[2]/div[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/h3[1]/a[1]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT c487ae — https://www.knowsley.gov.uk/
  - Target: `dom:v1:d2f45f45602381817181b45bda0df0dcf8a7f3a869d09db56bee2c956108a660:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]`
  - Only engine: axe (link-name)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 4e8ab6 — https://haringey.gov.uk/
  - Target: `dom:v1:3178e8f38723c30035230ab3ed997903735481c9f0b686e60527d87ac65e495e:/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/svg[1]`
  - Only engine: AccessLint (text-alternatives/svg-img-alt)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 4e8ab6 — https://www.solihull.gov.uk/
  - Target: `dom:v1:eae1a0c8e5ca8d7e129ad7a6a7855f713e22edb7ea29c3162aa56544231f062e:/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 4e8ab6 — https://www.galwaycity.ie/
  - Target: `dom:v1:0a5a1ff8be739f8e3c5de0c5893be6a282e4fea53cd4d4a3f042fb70187e7aaf:/html[1]/body[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[4]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT c487ae — https://www.southkesteven.gov.uk/
  - Target: `dom:v1:9076a6abf401851de226864ed130dbabf20b051557b0bfdb9f09f87992394596:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/ul[1]/li[5]/a[1]`
  - Only engine: axe (link-name)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT cae760 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/iframe[1]`
  - Only engine: axe (frame-title)
  - Mapped to the same ACT rule but silent here: ALFA — a candidate for review.
  - No comparable rule: Equal Access, AccessLint.
  - Frame-scoped: reported inside a nested document (#chatInlay &gt; iframe). Other engines may not scan frames, so their silence is not a missed detection.
- ACT 09o5cg — https://www.havant.gov.uk/
  - Target: `dom:v1:67cea0d89c0201fe36fb1dd971168a21fc47d17c09b9d0828d255cc711046d3e:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/a[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 2ee8b8 — https://www.rbwm.gov.uk/
  - Target: `dom:v1:60b99fb6721cf1cefe28bb8c0ea195ae45fdf58c2c34e6736dc73a5e410033ac:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/span[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 2ee8b8 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/iframe[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
  - Frame-scoped: reported inside a nested document (#chatInlay &gt; #title-link). Other engines may not scan frames, so their silence is not a missed detection.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[2]/div[4]/div[1]/a[1]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/svg[1]`
  - Only engine: AccessLint (text-alternatives/svg-img-alt)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 4e8ab6 — https://laois.ie/
  - Target: `dom:v1:002d4719e9d75472a0701e681db98125c2dd09e4642b866e46687b92ee33c1b6:/html[1]/body[1]/div[2]/div[2]/div[1]/div[1]/div[2]/div[3]/div[4]/div[1]/div[2]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[2]/div[1]/div[1]/a[1]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 4e8ab6 — https://www.bedford.gov.uk/
  - Target: `dom:v1:25f4abcf82db11a589f30fab1c95053c4b3771fa92fbb1cb6c455e891db69d87:/html[1]/body[1]/div[2]/div[1]/div[3]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[4]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 4e8ab6 — https://carlow.ie/
  - Target: `dom:v1:6581344d2ca78dcd6d8eace130dc0d244ff0ad3323dc3af378260f033d2daa9e:/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[3]/span[1]/h3[1]/a[1]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 4e8ab6 — https://www.bedford.gov.uk/
  - Target: `dom:v1:25f4abcf82db11a589f30fab1c95053c4b3771fa92fbb1cb6c455e891db69d87:/html[1]/body[1]/div[2]/div[1]/div[3]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[3]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 4e8ab6 — https://haringey.gov.uk/
  - Target: `dom:v1:3178e8f38723c30035230ab3ed997903735481c9f0b686e60527d87ac65e495e:/html[1]/body[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[4]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 2ee8b8 — https://www.walthamforest.gov.uk/
  - Target: `dom:v1:95db7aa1d58b8b0dcff021bf67bd41e1a95dcb3abdbcb3512db9d6a92a9e1269:/html[1]/body[1]/div[2]/div[1]/header[1]/div[1]/div[1]/div[2]/div[2]/button[2]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 2ee8b8 — https://www.croydon.gov.uk/
  - Target: `dom:v1:03cf0bffb111fde387a459f85025a091edd295c57da979af4634b7619112ce98:/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/button[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT c487ae — https://www.southkesteven.gov.uk/
  - Target: `dom:v1:9076a6abf401851de226864ed130dbabf20b051557b0bfdb9f09f87992394596:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/ul[1]/li[3]/a[1]`
  - Only engine: axe (link-name)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://www.rbkc.gov.uk/
  - Target: `dom:v1:428502a814796a166e1b6b3184d4d025ab3ce7d06a0033c73881a104c4c74b6e:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 2779a5 — https://www.brighton-hove.gov.uk/
  - Target: `dom:v1:0633f1cce19c777bf18d1296bdf15d3ffb371fdd9dbca4c76f97efdf5750c13a:/html[1]`
  - Only engine: axe (document-title)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 4e8ab6 — https://www.bedford.gov.uk/
  - Target: `dom:v1:25f4abcf82db11a589f30fab1c95053c4b3771fa92fbb1cb6c455e891db69d87:/html[1]/body[1]/div[2]/div[1]/div[3]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[2]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]/svg[1]`
  - Only engine: AccessLint (text-alternatives/svg-img-alt)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT ffd0e9 — https://www.knowsley.gov.uk/
  - Target: `dom:v1:d2f45f45602381817181b45bda0df0dcf8a7f3a869d09db56bee2c956108a660:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/h2[1]`
  - Only engine: axe (empty-heading)
  - Mapped to the same ACT rule but silent here: ALFA — a candidate for review.
  - No comparable rule: Equal Access, AccessLint.
- ACT 09o5cg — https://www.havant.gov.uk/
  - Target: `dom:v1:67cea0d89c0201fe36fb1dd971168a21fc47d17c09b9d0828d255cc711046d3e:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[10]/div[1]/button[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 4e8ab6 — https://www.bedford.gov.uk/
  - Target: `dom:v1:25f4abcf82db11a589f30fab1c95053c4b3771fa92fbb1cb6c455e891db69d87:/html[1]/body[1]/div[2]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 4e8ab6 — https://www.solihull.gov.uk/
  - Target: `dom:v1:eae1a0c8e5ca8d7e129ad7a6a7855f713e22edb7ea29c3162aa56544231f062e:/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 2ee8b8 — https://www.lbhf.gov.uk/
  - Target: `dom:v1:e01bf1361bac59011536a0230b5d3e8f60d5db63cf7c74bf878a643f679e2f21:/html[1]/body[1]/div[2]/div[1]/div[1]/header[1]/div[1]/div[3]/div[2]/button[2]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/div[3]/span[1]/h3[1]/a[1]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/svg[1]`
  - Only engine: AccessLint (text-alternatives/svg-img-alt)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[2]/div[6]/div[1]/a[1]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 4e8ab6 — https://www.galwaycity.ie/
  - Target: `dom:v1:0a5a1ff8be739f8e3c5de0c5893be6a282e4fea53cd4d4a3f042fb70187e7aaf:/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/svg[1]`
  - Only engine: AccessLint (text-alternatives/svg-img-alt)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 4e8ab6 — https://www.lbhf.gov.uk/
  - Target: `dom:v1:e01bf1361bac59011536a0230b5d3e8f60d5db63cf7c74bf878a643f679e2f21:/html[1]/body[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 4e8ab6 — https://www.luton.gov.uk/
  - Target: `dom:v1:6e9fa68aca237a2d88fe49aa30294b537cd421e02437fe05a303ec29eadbd1e4:/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 4e8ab6 — https://www.bedford.gov.uk/
  - Target: `dom:v1:25f4abcf82db11a589f30fab1c95053c4b3771fa92fbb1cb6c455e891db69d87:/html[1]/body[1]/div[2]/div[1]/div[4]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 4e8ab6 — https://carlow.ie/
  - Target: `dom:v1:6581344d2ca78dcd6d8eace130dc0d244ff0ad3323dc3af378260f033d2daa9e:/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 09o5cg — https://laois.ie/
  - Target: `dom:v1:002d4719e9d75472a0701e681db98125c2dd09e4642b866e46687b92ee33c1b6:/html[1]/body[1]/div[4]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 4e8ab6 — https://haringey.gov.uk/
  - Target: `dom:v1:3178e8f38723c30035230ab3ed997903735481c9f0b686e60527d87ac65e495e:/html[1]/body[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[3]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 4e8ab6 — https://www.lbhf.gov.uk/
  - Target: `dom:v1:e01bf1361bac59011536a0230b5d3e8f60d5db63cf7c74bf878a643f679e2f21:/html[1]/body[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[3]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 4e8ab6 — https://www.luton.gov.uk/
  - Target: `dom:v1:6e9fa68aca237a2d88fe49aa30294b537cd421e02437fe05a303ec29eadbd1e4:/html[1]/body[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 4e8ab6 — https://haringey.gov.uk/
  - Target: `dom:v1:3178e8f38723c30035230ab3ed997903735481c9f0b686e60527d87ac65e495e:/html[1]/body[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]/svg[1]`
  - Only engine: AccessLint (text-alternatives/svg-img-alt)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 4e8ab6 — https://carlow.ie/
  - Target: `dom:v1:6581344d2ca78dcd6d8eace130dc0d244ff0ad3323dc3af378260f033d2daa9e:/html[1]/body[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[2]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 4e8ab6 — https://haringey.gov.uk/
  - Target: `dom:v1:3178e8f38723c30035230ab3ed997903735481c9f0b686e60527d87ac65e495e:/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[2]/div[5]/div[1]/a[1]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT afw4f7 — https://www.westmorlandandfurness.gov.uk/
  - Target: `dom:v1:72b77054e85ab3b10ee7f9d90fe51ba573f1768a5ca33b99176d30b9ac605f87:/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]/svg[1]/style[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT c487ae — https://www.knowsley.gov.uk/
  - Target: `dom:v1:d2f45f45602381817181b45bda0df0dcf8a7f3a869d09db56bee2c956108a660:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`
  - Only engine: axe (link-name)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 4e8ab6 — https://www.bedford.gov.uk/
  - Target: `dom:v1:25f4abcf82db11a589f30fab1c95053c4b3771fa92fbb1cb6c455e891db69d87:/html[1]/body[1]/div[2]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT afw4f7 — https://www.westmorlandandfurness.gov.uk/
  - Target: `dom:v1:72b77054e85ab3b10ee7f9d90fe51ba573f1768a5ca33b99176d30b9ac605f87:/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]/svg[1]/style[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[2]/div[1]/form[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bc659a — https://www.dumfriesandgalloway.gov.uk/
  - Target: `dom:v1:77e1d9254826a7ebbfb07700541a76bd27cbff8f8baeea2833d40a0b8d6be6d6:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 09o5cg — https://www.sstaffs.gov.uk/
  - Target: `dom:v1:15d0554f4f475dc9a0390c675509066bc324f1b8ed68ddddbffd749f6a3e5126:/html[1]/body[1]/div[7]/div[2]/div[1]/div[2]/div[1]/form[1]/input[2]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 4e8ab6 — https://haringey.gov.uk/
  - Target: `dom:v1:3178e8f38723c30035230ab3ed997903735481c9f0b686e60527d87ac65e495e:/html[1]/body[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[2]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 4e8ab6 — https://www.lbhf.gov.uk/
  - Target: `dom:v1:e01bf1361bac59011536a0230b5d3e8f60d5db63cf7c74bf878a643f679e2f21:/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 2ee8b8 — https://www.knowsley.gov.uk/
  - Target: `dom:v1:d2f45f45602381817181b45bda0df0dcf8a7f3a869d09db56bee2c956108a660:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[7]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/svg[1]`
  - Only engine: AccessLint (text-alternatives/svg-img-alt)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 4e8ab6 — https://www.galwaycity.ie/
  - Target: `dom:v1:0a5a1ff8be739f8e3c5de0c5893be6a282e4fea53cd4d4a3f042fb70187e7aaf:/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/svg[1]`
  - Only engine: AccessLint (text-alternatives/svg-img-alt)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 4e8ab6 — https://www.bedford.gov.uk/
  - Target: `dom:v1:25f4abcf82db11a589f30fab1c95053c4b3771fa92fbb1cb6c455e891db69d87:/html[1]/body[1]/div[2]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 4e8ab6 — https://laois.ie/
  - Target: `dom:v1:002d4719e9d75472a0701e681db98125c2dd09e4642b866e46687b92ee33c1b6:/html[1]/body[1]/div[2]/div[2]/div[1]/div[1]/div[2]/div[3]/div[3]/div[1]/div[2]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/svg[1]`
  - Only engine: AccessLint (text-alternatives/svg-img-alt)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 4e8ab6 — https://www.solihull.gov.uk/
  - Target: `dom:v1:eae1a0c8e5ca8d7e129ad7a6a7855f713e22edb7ea29c3162aa56544231f062e:/html[1]/body[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[2]/div[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT afw4f7 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/div[1]/h2[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT 4e8ab6 — https://www.luton.gov.uk/
  - Target: `dom:v1:6e9fa68aca237a2d88fe49aa30294b537cd421e02437fe05a303ec29eadbd1e4:/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/span[1]/h3[1]/a[1]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 23a2a8 — https://www.knowsley.gov.uk/
  - Target: `dom:v1:d2f45f45602381817181b45bda0df0dcf8a7f3a869d09db56bee2c956108a660:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[7]/a[1]/span[1]`
  - Only engine: axe (role-img-alt)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 09o5cg — https://www.brighton-hove.gov.uk/
  - Target: `dom:v1:0633f1cce19c777bf18d1296bdf15d3ffb371fdd9dbca4c76f97efdf5750c13a:/html[1]/body[1]/iframe[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
  - Frame-scoped: reported inside a nested document (#main-iframe &gt; .date). Other engines may not scan frames, so their silence is not a missed detection.
- ACT b5c3f8 — https://www.brighton-hove.gov.uk/
  - Target: `dom:v1:0633f1cce19c777bf18d1296bdf15d3ffb371fdd9dbca4c76f97efdf5750c13a:/html[1]`
  - Only engine: axe (html-has-lang)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 2ee8b8 — https://www.croydon.gov.uk/
  - Target: `dom:v1:03cf0bffb111fde387a459f85025a091edd295c57da979af4634b7619112ce98:/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/button[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT bc659a — https://www.newport.gov.uk/
  - Target: `dom:v1:c028b78b68c3da8fa01391a3dcaeb675fb082c87eb17a87c81c92d09d4ace520:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 09o5cg — https://www.clarecoco.ie/
  - Target: `dom:v1:6a22976ab759999ce0aaa216cd7b6fcd4199f79986eb08bd796b25d1e8fce74d:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[2]/h2[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT cae760 — https://www.brighton-hove.gov.uk/
  - Target: `dom:v1:0633f1cce19c777bf18d1296bdf15d3ffb371fdd9dbca4c76f97efdf5750c13a:/html[1]/body[1]/iframe[1]`
  - Only engine: axe (frame-title)
  - Mapped to the same ACT rule but silent here: ALFA — a candidate for review.
  - No comparable rule: Equal Access, AccessLint.
- ACT 09o5cg — https://www.wirral.gov.uk/
  - Target: `dom:v1:e518b7ff4af3954420cc132c4a30f6a07a359c05d8b0f8a1a891261ef6dc6819:/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/label[1]/span[3]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/svg[1]`
  - Only engine: AccessLint (text-alternatives/svg-img-alt)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 4e8ab6 — https://www.solihull.gov.uk/
  - Target: `dom:v1:eae1a0c8e5ca8d7e129ad7a6a7855f713e22edb7ea29c3162aa56544231f062e:/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT ff89c9 — https://www.milton-keynes.gov.uk/
  - Target: `dom:v1:c39c64c6eeec3446f77b34a01dff6a106b7b976320050bebba044750dae07aff:/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[2]/li[1]/button[1]/div[1]/p[1]`
  - Only engine: axe (aria-required-parent)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:4e6985759eb4428a9ed59896ad1f7b02d51dd92d501b6fb6cfc6c8309ca065c1:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]/svg[1]`
  - Only engine: AccessLint (text-alternatives/svg-img-alt)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 4e8ab6 — https://laois.ie/
  - Target: `dom:v1:002d4719e9d75472a0701e681db98125c2dd09e4642b866e46687b92ee33c1b6:/html[1]/body[1]/div[2]/div[2]/div[1]/div[1]/div[2]/div[3]/div[2]/div[1]/div[2]/div[1]/div[1]/input[1]`
  - Only engine: AccessLint (aria/aria-required-attr)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access — a candidate for review.
- ACT 6cfa84 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ae780e7601263343c1b098f8e3aad5f46bc0503c8ca22986eb84418474774743:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/a[6]`
  - Only engine: AccessLint (aria/aria-hidden-focus)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 09o5cg — https://www.clarecoco.ie/
  - Target: `dom:v1:6a22976ab759999ce0aaa216cd7b6fcd4199f79986eb08bd796b25d1e8fce74d:/html[1]/body[1]/div[3]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/h2[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| AccessLint | `adaptable/list-children` | 6313 |
| AccessLint | `labels-and-names/label-content-mismatch` | 2127 |
| axe | `region` | 137 |
| AccessLint | `landmarks/region` | 59 |
| axe | `target-size` | 51 |
| AccessLint | `keyboard-accessible/tabindex` | 27 |
| AccessLint | `distinguishable/link-in-text-block` | 20 |
| AccessLint | `labels-and-names/duplicate-id-aria` | 18 |
| axe | `landmark-one-main` | 14 |
| AccessLint | `landmarks/landmark-main` | 13 |
| AccessLint | `keyboard-accessible/nested-interactive` | 11 |
| AccessLint | `keyboard-accessible/focus-order` | 10 |
| AccessLint | `landmarks/no-duplicate-banner` | 10 |
| AccessLint | `aria/aria-allowed-role` | 8 |
| AccessLint | `landmarks/no-duplicate-contentinfo` | 8 |
| … | 32 more engine/rule pairs | |

### Target disagreements

- act:4e8ab6 on https://www.galwaycity.ie/: 7 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:6cfa84 on https://www.kingston.gov.uk/: 24 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:c487ae on https://www.knowsley.gov.uk/: 5 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:4e8ab6 on https://www.lbhf.gov.uk/: 7 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:c487ae on https://www.southkesteven.gov.uk/: 5 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:4e8ab6 on https://laois.ie/: 5 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:4e8ab6 on https://haringey.gov.uk/: 7 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:4e8ab6 on https://www.luton.gov.uk/: 7 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:307n5z on https://www.croydon.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:09o5cg on https://www.clarecoco.ie/: 7 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:ff89c9 on https://www.milton-keynes.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:7d6734 on https://new.calderdale.gov.uk/: 20 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:4e8ab6 on https://www.solihull.gov.uk/: 7 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:09o5cg on https://laois.ie/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.westmorlandandfurness.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:4e8ab6 on https://carlow.ie/: 7 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:09o5cg on https://www.wirral.gov.uk/: 3 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:09o5cg on https://www.havant.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:4e8ab6 on https://www.bedford.gov.uk/: 7 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:2ee8b8 on https://www.croydon.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.

### Related but distinct

No target had two different failure mechanisms reported.

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [afw4f7 — Text has minimum contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/)

- W3C ACT rule: [afw4f7](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/) (proposed)
- WCAG: 1.4.3
- Engines mapped: axe, equalAccess, accesslint
- Engines reporting: axe, accesslint
- Findings: 70 across 23 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified) | 36 |
| equalAccess | `text_contrast_sufficient` (verified) | 0 |
| accesslint | `distinguishable/color-contrast` (verified) | 34 |

### [4e8ab6](https://www.w3.org/WAI/standards-guidelines/act/rules/4e8ab6/)

- W3C ACT rule: [4e8ab6](https://www.w3.org/WAI/standards-guidelines/act/rules/4e8ab6/)
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: accesslint
- Findings: 54 across 54 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-required-attr` (verified) | 0 |
| alfa | `sia-r16` (verified) | 0 |
| equalAccess | `aria_attribute_required` (verified) | 0 |
| accesslint | `aria/aria-required-attr` (verified) | 54 |

### [6cfa84](https://www.w3.org/WAI/standards-guidelines/act/rules/6cfa84/)

- W3C ACT rule: [6cfa84](https://www.w3.org/WAI/standards-guidelines/act/rules/6cfa84/)
- Engines mapped: axe, alfa, accesslint, sa11y
- Engines reporting: accesslint
- Findings: 49 across 24 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-hidden-focus` (verified) | 0 |
| alfa | `sia-r17` (verified) | 0 |
| accesslint | `aria/aria-hidden-focus` (verified) | 49 |
| sa11y | `HIDDEN_FOCUSABLE` (verified) | 0 |

### [7d6734](https://www.w3.org/WAI/standards-guidelines/act/rules/7d6734/)

- W3C ACT rule: [7d6734](https://www.w3.org/WAI/standards-guidelines/act/rules/7d6734/)
- Engines mapped: axe, alfa, accesslint
- Engines reporting: axe, accesslint
- Findings: 48 across 20 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `svg-img-alt` (verified) | 24 |
| alfa | `sia-r43` (verified) | 0 |
| accesslint | `text-alternatives/svg-img-alt` (verified) | 24 |

### [09o5cg — Text has enhanced contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/)

- W3C ACT rule: [09o5cg](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/) (proposed)
- WCAG: 1.4.6
- Engines mapped: axe, accesslint
- Engines reporting: axe
- Findings: 36 across 18 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified), `color-contrast-enhanced` (verified) | 36 |
| accesslint | `distinguishable/color-contrast-enhanced` (verified) | 0 |

### [c487ae — Link has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/)

- W3C ACT rule: [c487ae](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/) (proposed)
- WCAG: 1.1.1, 2.4.4, 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, accesslint
- Findings: 23 across 11 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `area-alt` (verified), `link-name` (verified) | 12 |
| alfa | `sia-r11` (verified) | 0 |
| equalAccess | `a_text_purpose` (verified) | 0 |
| accesslint | `navigable/link-name` (verified) | 11 |
| sa11y | `LINK_EMPTY` (verified), `LINK_EMPTY_LABELLEDBY` (verified), `LINK_EMPTY_NO_LABEL` (verified), `LINK_IMAGE_NO_ALT_TEXT` (verified), `LINK_UNPRONOUNCEABLE` (verified) | 0 |

### [2ee8b8](https://www.w3.org/WAI/standards-guidelines/act/rules/2ee8b8/)

- W3C ACT rule: [2ee8b8](https://www.w3.org/WAI/standards-guidelines/act/rules/2ee8b8/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: axe
- Findings: 22 across 10 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `label-content-name-mismatch` (verified) | 22 |
| alfa | `sia-r14` (verified) | 0 |
| equalAccess | `label_name_visible` (verified) | 0 |

### [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)

- W3C ACT rule: [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, accesslint
- Findings: 21 across 8 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `html-has-lang` (verified) | 11 |
| alfa | `sia-r4` (verified) | 0 |
| equalAccess | `html_lang_exists` (verified) | 0 |
| accesslint | `readable/html-has-lang` (verified) | 10 |
| sa11y | `META_LANG` (verified) | 0 |

### [97a4e1 — Button has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)

- W3C ACT rule: [97a4e1](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, accesslint
- Findings: 15 across 0 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-command-name` (verified), `button-name` (verified) | 8 |
| alfa | `sia-r12` (verified) | 0 |
| equalAccess | `input_label_exists` (verified) | 0 |
| accesslint | `labels-and-names/button-name` (verified) | 7 |
| sa11y | `BTN_EMPTY` (verified), `BTN_EMPTY_LABELLEDBY` (verified) | 0 |

### [307n5z](https://www.w3.org/WAI/standards-guidelines/act/rules/307n5z/)

- W3C ACT rule: [307n5z](https://www.w3.org/WAI/standards-guidelines/act/rules/307n5z/)
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: accesslint
- Findings: 11 across 2 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `nested-interactive` (verified) | 0 |
| alfa | `sia-r90` (verified) | 0 |
| equalAccess | `aria_descendant_valid` (verified) | 0 |
| accesslint | `aria/presentational-children-focusable` (verified) | 11 |

### [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)

- W3C ACT rule: [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe
- Findings: 8 across 4 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-refresh` (verified) | 8 |
| alfa | `sia-r9` (verified) | 0 |
| equalAccess | `meta_refresh_delay` (verified) | 0 |
| accesslint | `enough-time/meta-refresh` (verified) | 0 |
| sa11y | `META_REFRESH` (verified) | 0 |

### [bisz58](https://www.w3.org/WAI/standards-guidelines/act/rules/bisz58/)

- W3C ACT rule: [bisz58](https://www.w3.org/WAI/standards-guidelines/act/rules/bisz58/)
- Engines mapped: axe, alfa, accesslint, sa11y
- Engines reporting: axe
- Findings: 8 across 4 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-refresh` (verified), `meta-refresh-no-exceptions` (verified) | 8 |
| alfa | `sia-r96` (verified) | 0 |
| accesslint | `enough-time/meta-refresh-no-exception` (verified) | 0 |
| sa11y | `META_REFRESH` (verified) | 0 |

### [e086e5 — Form field has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)

- W3C ACT rule: [e086e5](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: accesslint
- Findings: 7 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-input-field-name` (verified), `label` (verified), `select-name` (verified) | 0 |
| alfa | `sia-r8` (verified) | 0 |
| equalAccess | `input_label_exists` (verified) | 0 |
| accesslint | `labels-and-names/form-label` (verified) | 7 |

### [m6b1q3 — Menuitem has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/m6b1q3/)

- W3C ACT rule: [m6b1q3](https://www.w3.org/WAI/standards-guidelines/act/rules/m6b1q3/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe
- Findings: 7 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `button-name` (verified) | 7 |
| alfa | `sia-r94` (verified) | 0 |
| equalAccess | `aria_widget_labelled` (verified) | 0 |
| accesslint | `labels-and-names/aria-command-name` (verified) | 0 |

### [23a2a8 — Image has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/)

- W3C ACT rule: [23a2a8](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/) (proposed)
- WCAG: 1.1.1
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, accesslint
- Findings: 6 across 2 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `image-alt` (verified), `role-img-alt` (verified) | 5 |
| alfa | `sia-r2` (verified) | 0 |
| equalAccess | `img_alt_valid` (verified) | 0 |
| accesslint | `text-alternatives/img-alt` (verified) | 1 |
| sa11y | `ALT_UNPRONOUNCEABLE` (verified), `LINK_ALT_UNPRONOUNCEABLE` (verified), `MISSING_ALT` (verified), `MISSING_ALT_LINK` (verified), `MISSING_ALT_LINK_HAS_TEXT` (verified) | 0 |

### [de46e4](https://www.w3.org/WAI/standards-guidelines/act/rules/de46e4/)

- W3C ACT rule: [de46e4](https://www.w3.org/WAI/standards-guidelines/act/rules/de46e4/)
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: accesslint
- Findings: 4 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `valid-lang` (verified) | 0 |
| alfa | `sia-r7` (verified) | 0 |
| equalAccess | `element_lang_valid` (verified) | 0 |
| accesslint | `readable/valid-lang` (verified) | 4 |

### [ff89c9](https://www.w3.org/WAI/standards-guidelines/act/rules/ff89c9/)

- W3C ACT rule: [ff89c9](https://www.w3.org/WAI/standards-guidelines/act/rules/ff89c9/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: axe
- Findings: 4 across 3 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-required-children` (verified), `aria-required-parent` (verified) | 4 |
| alfa | `sia-r42` (verified) | 0 |
| equalAccess | `aria_parent_required` (verified) | 0 |

### [6a7281](https://www.w3.org/WAI/standards-guidelines/act/rules/6a7281/)

- W3C ACT rule: [6a7281](https://www.w3.org/WAI/standards-guidelines/act/rules/6a7281/)
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: accesslint
- Findings: 2 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-valid-attr-value` (verified) | 0 |
| alfa | `sia-r19` (verified) | 0 |
| equalAccess | `aria_attribute_value_valid` (verified) | 0 |
| accesslint | `aria/aria-valid-attr-value` (verified) | 2 |

### [cae760](https://www.w3.org/WAI/standards-guidelines/act/rules/cae760/)

- W3C ACT rule: [cae760](https://www.w3.org/WAI/standards-guidelines/act/rules/cae760/)
- Engines mapped: axe, alfa, sa11y
- Engines reporting: axe
- Findings: 2 across 2 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `frame-title` (verified) | 2 |
| alfa | `sia-r13` (verified) | 0 |
| sa11y | `EMBED_MISSING_TITLE` (verified) | 0 |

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

### [2779a5 — HTML page has non-empty title](https://www.w3.org/WAI/standards-guidelines/act/rules/2779a5/)

- W3C ACT rule: [2779a5](https://www.w3.org/WAI/standards-guidelines/act/rules/2779a5/)
- WCAG: 2.4.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `document-title` (verified) | 1 |
| alfa | `sia-r1` (verified) | 0 |
| equalAccess | `page_title_exists` (verified) | 0 |
| accesslint | `navigable/document-title` (verified) | 0 |
| sa11y | `META_TITLE` (verified) | 0 |

### [bc4a75](https://www.w3.org/WAI/standards-guidelines/act/rules/bc4a75/)

- W3C ACT rule: [bc4a75](https://www.w3.org/WAI/standards-guidelines/act/rules/bc4a75/)
- Engines mapped: axe, alfa
- Engines reporting: axe
- Findings: 1 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-required-children` (verified) | 1 |
| alfa | `sia-r68` (verified) | 0 |

### [ffd0e9](https://www.w3.org/WAI/standards-guidelines/act/rules/ffd0e9/)

- W3C ACT rule: [ffd0e9](https://www.w3.org/WAI/standards-guidelines/act/rules/ffd0e9/)
- Engines mapped: axe, alfa, sa11y
- Engines reporting: axe
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `empty-heading` (verified) | 1 |
| alfa | `sia-r64` (verified) | 0 |
| sa11y | `HEADING_EMPTY` (verified), `HEADING_EMPTY_WITH_IMAGE` (verified) | 0 |

### [oj04fd](https://www.w3.org/WAI/standards-guidelines/act/rules/oj04fd/)

- W3C ACT rule: [oj04fd](https://www.w3.org/WAI/standards-guidelines/act/rules/oj04fd/)
- Engines mapped: alfa, accesslint
- Engines reporting: accesslint
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| alfa | `sia-r65` (verified) | 0 |
| accesslint | `keyboard-accessible/focus-visible` (verified) | 1 |

## 🕓 Changes since the previous comparable run

- Comparability: comparable-with-unknown-conditions
- Condition uncertainty: one execution has no recorded scan context
- Condition uncertainty: engine versions are not recorded in both executions

- Previous correlated issues: 7
- Current correlated issues: 10
- Persisting: 3
- Changed evidence (same page element, document changed): 2
- Newly observed: 5
- Not observed in this run: 2 (this is not the same as fixed)

### Not observed in this run

These findings were correlated previously and are absent now. Absence can come from a page change, an engine change, a mapping change or an execution-condition change; it does not by itself mean the problem was fixed.

- act:2779a5 — https://www.brighton-hove.gov.uk/ (`dom:v1:317bf7898f27fc69c860b36d5ae793ce3d6b00237d37e1536d755e328d5c1b6f:/html[1]`)
- act:b5c3f8 — https://www.brighton-hove.gov.uk/ (`dom:v1:317bf7898f27fc69c860b36d5ae793ce3d6b00237d37e1536d755e328d5c1b6f:/html[1]`)

### Same element, changed evidence

- act:b5c3f8 — https://www.northtyneside.gov.uk/: source-page-change
- act:b5c3f8 — https://www.royalgreenwich.gov.uk/: source-page-change
