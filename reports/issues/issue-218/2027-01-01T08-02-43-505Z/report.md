# Scan Report: https://www.maryland.gov/

- Issue: https://github.com/mgifford/open-scans/issues/218
- Submitted by: raybell-md
- Scanned at: 2027-01-01T08:02:42.042Z
- Engines requested: all supported engines
- Engines executed: axe, ALFA, Equal Access
- ⚠️ AccessLint did not run: page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-Vpq67FBfA4CfErUvWoCwtr' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a no
- ⚠️ Sa11y did not run: Sa11y bundle could not be loaded: page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-OolQYUKQ1x8Glcn8dklTmV' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-xKWGDa8HqlYF2eanZHLzq
- Observed engine versions: axe 4.14.1, ALFA 0.84.5, Equal Access 4.0.36
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 400
- Unique reported occurrences: 395
- Unique remediation opportunities: 4
- Reported potential failures: 400
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 197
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

- Scan duration: 71.0 minutes
- Total URLs submitted: 50
- Accepted public URLs: 50
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 **Dark mode:** 50 of 50 URLs (100%) support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 50 of 50 URLs (100%) support `prefers-reduced-motion: reduce`
  - 🔍 High contrast: None of the scanned URLs support `prefers-contrast: more`
  - 🖥️ Forced colors: None of the scanned URLs support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 3250 passed, 100 failed, 50 cantTell, 2900 inapplicable
- axe outcomes: 7100 passed, 100 failed, 0 cantTell, 6000 inapplicable
- Equal Access outcomes: 8263 passed, 200 failed (200 unique, 0 duplicate), 150 cantTell, 0 inapplicable
- Equal Access items to review (not failures): 150 across 3 rule(s): meta_refresh_delay (50), style_color_misuse (50), style_highcontrast_visible (50)
- AccessLint outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 warnings, 0 cantTell, 0 inapplicable
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 0 failed, 0 potential, 50 passed, 0 cantTell, 0 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 0 errors, 100 warnings, 50 suggestions, 0 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 400
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 49 (0 ACT-verified, 0 inferred)
- Single-engine findings: 51; target disagreements: 1
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **352 new unique issue(s)** detected for the first time in this scan
- ✅ **467 previously-tracked issue(s)** not detected in this scan (not necessarily resolved — see below)

### 🆕 New Issues

- **A11Y-51886c1e** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/
- **A11Y-8f05c25b** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/
- **A11Y-c9998647** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/
- **A11Y-4d7fd427** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/
- **A11Y-d3bb3a43** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/
- **A11Y-0f37aa8e** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/
- **A11Y-e520221e** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/
- **A11Y-76ba44bb** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/services/public-safety
- **A11Y-641e7c4d** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/services/public-safety
- **A11Y-3879bcd9** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/public-safety
- **A11Y-6f55bbb1** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/public-safety
- **A11Y-8458223b** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/public-safety
- **A11Y-a9442a2e** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/public-safety
- **A11Y-b0a0ff98** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/public-safety
- **A11Y-8187f5bc** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/visit-and-explore/explore-maryland
- **A11Y-9f58f7e7** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/visit-and-explore/explore-maryland
- **A11Y-cb55389a** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/visit-and-explore/explore-maryland
- **A11Y-041bd227** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/visit-and-explore/explore-maryland
- **A11Y-68a6fe3e** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/visit-and-explore/explore-maryland
- **A11Y-fdbe7874** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/visit-and-explore/explore-maryland
- **A11Y-508d8663** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/visit-and-explore/explore-maryland
- **A11Y-75712aa9** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/visit-and-explore/move-maryland
- **A11Y-3cfb4572** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/visit-and-explore/move-maryland
- **A11Y-2f56270c** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/visit-and-explore/move-maryland
- **A11Y-0e8556f8** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/visit-and-explore/move-maryland
- **A11Y-c1cc6ce7** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/visit-and-explore/move-maryland
- **A11Y-00b8b4f2** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/visit-and-explore/move-maryland
- **A11Y-65b4a077** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/visit-and-explore/move-maryland
- **A11Y-8c27c4f9** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/your-government/elections-and-voting
- **A11Y-0766e2af** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/your-government/elections-and-voting
- **A11Y-1f052702** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/elections-and-voting
- **A11Y-09798c7b** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/elections-and-voting
- **A11Y-f6577de0** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/elections-and-voting
- **A11Y-22911d6e** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/elections-and-voting
- **A11Y-dbd6a34b** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/elections-and-voting
- **A11Y-cde062bd** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/your-government/federal-representatives
- **A11Y-90972615** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/your-government/federal-representatives
- **A11Y-bd794422** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/federal-representatives
- **A11Y-be02d7bf** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/federal-representatives
- **A11Y-25219491** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/federal-representatives
- **A11Y-f03a200f** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/federal-representatives
- **A11Y-9f85f8b4** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/federal-representatives
- **A11Y-8f578494** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/your-government/public-records
- **A11Y-2bfa1b5e** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/your-government/public-records
- **A11Y-218dde77** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/public-records
- **A11Y-c1e850ca** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/public-records
- **A11Y-e9b7a530** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/public-records
- **A11Y-74f65ffc** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/public-records
- **A11Y-b4e9ba20** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/public-records
- **A11Y-760bc1e1** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/your-government/state-agencies-and-departments
- **A11Y-f21e3fb8** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/your-government/state-agencies-and-departments
- **A11Y-103f905f** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/state-agencies-and-departments
- **A11Y-5ba35b80** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/state-agencies-and-departments
- **A11Y-1d5ce544** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/state-agencies-and-departments
- **A11Y-de447501** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/state-agencies-and-departments
- **A11Y-8b25310c** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/state-agencies-and-departments
- **A11Y-8bcf69ff** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/your-government/state-government
- **A11Y-54479c5c** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/your-government/state-government
- **A11Y-fd7eaae3** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/state-government
- **A11Y-b356980d** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/state-government
- **A11Y-3398a497** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/state-government
- **A11Y-9bda24ee** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/state-government
- **A11Y-21f1c4f1** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/state-government
- **A11Y-1daeac0d** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/services/taxes
- **A11Y-6f0b322a** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/services/taxes
- **A11Y-4594715a** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/taxes
- **A11Y-42da4011** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/taxes
- **A11Y-67dc6058** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/taxes
- **A11Y-b07ff7b3** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/taxes
- **A11Y-c6cad83e** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/taxes
- **A11Y-f109a9b3** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/your-government/government-documents
- **A11Y-6fd60dcf** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/your-government/government-documents
- **A11Y-98f3e9bd** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/government-documents
- **A11Y-f28a1851** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/government-documents
- **A11Y-39ad43fc** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/government-documents
- **A11Y-f6feb302** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government/government-documents
- **A11Y-d6fcb3ed** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/government-documents
- **A11Y-28102781** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/benefits/financial-assistance
- **A11Y-be9791f4** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/benefits/financial-assistance
- **A11Y-b953ba2d** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/financial-assistance
- **A11Y-922e6472** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/financial-assistance
- **A11Y-3aa8406c** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/financial-assistance
- **A11Y-a86f0049** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/financial-assistance
- **A11Y-77db2e72** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/financial-assistance
- **A11Y-099f579a** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/benefits/food-and-nutrition
- **A11Y-039dc8e9** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/benefits/food-and-nutrition
- **A11Y-dae81ca7** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/food-and-nutrition
- **A11Y-7af3deae** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/food-and-nutrition
- **A11Y-b45bd751** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/food-and-nutrition
- **A11Y-58452df6** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/food-and-nutrition
- **A11Y-b006c3dc** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/food-and-nutrition
- **A11Y-6e71cadc** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/
- **A11Y-b8b1a306** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/benefits/families-and-children
- **A11Y-5d163531** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/benefits/families-and-children
- **A11Y-3dbedccb** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/families-and-children
- **A11Y-901cd9b8** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/families-and-children
- **A11Y-0fd35701** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/families-and-children
- **A11Y-fa64055b** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/families-and-children
- **A11Y-dbd03839** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/families-and-children
- **A11Y-59ef20fd** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/benefits/partners
- **A11Y-d741ac42** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/benefits/partners
- **A11Y-8ebf52ba** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/partners
- **A11Y-63e4ab65** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/partners
- **A11Y-99355dfb** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/partners
- **A11Y-8c24593c** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/partners
- **A11Y-f0e34fb7** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/partners
- **A11Y-3ebae099** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/benefits/people-disabilities
- **A11Y-892edc4a** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/benefits/people-disabilities
- **A11Y-77fba1c5** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/people-disabilities
- **A11Y-be9767b9** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/people-disabilities
- **A11Y-f60a9e5f** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/people-disabilities
- **A11Y-36804152** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/people-disabilities
- **A11Y-5c9269bf** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/people-disabilities
- **A11Y-b95617b8** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/benefits/older-adults
- **A11Y-63906196** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/benefits/older-adults
- **A11Y-89776687** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/older-adults
- **A11Y-5a90262b** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/older-adults
- **A11Y-f9ceb336** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/older-adults
- **A11Y-0d887ec2** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/older-adults
- **A11Y-ebdd5f2c** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/older-adults
- **A11Y-ccf04682** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/benefits
- **A11Y-b762dc88** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/benefits
- **A11Y-8ea49e07** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits
- **A11Y-9f2ef220** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits
- **A11Y-0b46f7c7** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits
- **A11Y-7b614ce1** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits
- **A11Y-13b450a8** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits
- **A11Y-25a00263** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/benefits/veterans
- **A11Y-1863ffef** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/benefits/veterans
- **A11Y-de20f6e6** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/veterans
- **A11Y-c49920ee** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/veterans
- **A11Y-d9c3edfa** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/veterans
- **A11Y-3ff7aadd** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/veterans
- **A11Y-396476ac** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/veterans
- **A11Y-c78cf3b0** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/benefits/health-and-medical
- **A11Y-d4505874** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/benefits/health-and-medical
- **A11Y-dbbf1bc5** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/health-and-medical
- **A11Y-a29365f8** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/health-and-medical
- **A11Y-18753b51** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/health-and-medical
- **A11Y-ba9b934d** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/health-and-medical
- **A11Y-c58533fd** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/health-and-medical
- **A11Y-404da504** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/benefits/housing-and-property
- **A11Y-cb51fb14** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/benefits/housing-and-property
- **A11Y-270cfac6** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/housing-and-property
- **A11Y-16ab5faa** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/housing-and-property
- **A11Y-ce465499** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/housing-and-property
- **A11Y-b00a8f29** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/housing-and-property
- **A11Y-7e1c1601** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/housing-and-property
- **A11Y-9f53615c** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/accessibility-policy
- **A11Y-fea4e2a5** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/accessibility-policy
- **A11Y-668a0a7e** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/accessibility-policy
- **A11Y-5609dd15** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/accessibility-policy
- **A11Y-f3756c30** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/accessibility-policy
- **A11Y-1c47a647** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/accessibility-policy
- **A11Y-e3fa3f5d** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/accessibility-policy
- **A11Y-927e1ded** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/benefits/unemployment
- **A11Y-76fa0abe** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/benefits/unemployment
- **A11Y-4e408fca** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/unemployment
- **A11Y-0885da72** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/unemployment
- **A11Y-119cc2fa** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/unemployment
- **A11Y-5333628e** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/unemployment
- **A11Y-065e8e93** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/unemployment
- **A11Y-95eba4b5** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/privacy-and-security-policy
- **A11Y-52f1de17** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/privacy-and-security-policy
- **A11Y-3675fcde** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/privacy-and-security-policy
- **A11Y-8c755eed** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/privacy-and-security-policy
- **A11Y-c931a734** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/privacy-and-security-policy
- **A11Y-56fe4d3c** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/privacy-and-security-policy
- **A11Y-ab3006e8** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/privacy-and-security-policy
- **A11Y-48f90659** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/404
- **A11Y-7c375646** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/404
- **A11Y-6b63aefa** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/404
- **A11Y-6b831c89** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/404
- **A11Y-68b8ee58** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/404
- **A11Y-257f6fff** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/404
- **A11Y-ca0b51ab** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/404
- **A11Y-288e7be7** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/403
- **A11Y-409379df** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/403
- **A11Y-992bc750** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/403
- **A11Y-38d99151** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/403
- **A11Y-8166e0f1** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/403
- **A11Y-a725e923** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/403
- **A11Y-6603636c** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/403
- **A11Y-e09b8520** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/services/driving-and-transportation/boating
- **A11Y-d470e78f** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/services/driving-and-transportation/boating
- **A11Y-6d8c1d6d** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/driving-and-transportation/boating
- **A11Y-9277da6e** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/driving-and-transportation/boating
- **A11Y-8d4984a4** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/driving-and-transportation/boating
- **A11Y-1c117cf5** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/driving-and-transportation/boating
- **A11Y-f86764fc** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation/boating
- **A11Y-c3c8447c** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/terms-use
- **A11Y-b7789e52** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/terms-use
- **A11Y-949e8dcb** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/terms-use
- **A11Y-1bd8dc73** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/terms-use
- **A11Y-15c620f9** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/terms-use
- **A11Y-d7a20b01** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/terms-use
- **A11Y-e67d92bf** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/terms-use
- **A11Y-18875aa3** `wcag:wcag221|light` (axe) — https://www.maryland.gov/benefits/families-and-children/resources-expecting-and-new-parents
- **A11Y-c0e7b2a1** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/benefits/families-and-children/resources-expecting-and-new-parents
- **A11Y-214bdea2** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/benefits/families-and-children/resources-expecting-and-new-parents
- **A11Y-ddb3d646** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/benefits/families-and-children/resources-expecting-and-new-parents
- **A11Y-58fcd76c** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/families-and-children/resources-expecting-and-new-parents
- **A11Y-6bbf89a9** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/families-and-children/resources-expecting-and-new-parents
- **A11Y-cdcc24a6** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/families-and-children/resources-expecting-and-new-parents
- **A11Y-7de61a54** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/benefits/families-and-children/resources-expecting-and-new-parents
- **A11Y-8f9093d1** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/families-and-children/resources-expecting-and-new-parents
- **A11Y-440d53bf** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/families-and-children/resources-expecting-and-new-parents
- **A11Y-3aeb6106** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/benefits/families-and-children/resources-expecting-and-new-parents
- **A11Y-e5849791** `wcag:wcag221|light` (axe) — https://www.maryland.gov/services/immigrant-services
- **A11Y-7e64abda** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/services/immigrant-services
- **A11Y-00c9afd7** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/services/immigrant-services
- **A11Y-9f4ca839** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/services/immigrant-services
- **A11Y-6ea961e5** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/immigrant-services
- **A11Y-d4940b75** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/immigrant-services
- **A11Y-373c702e** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/immigrant-services
- **A11Y-380c0955** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/immigrant-services
- **A11Y-b614132c** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/immigrant-services
- **A11Y-3592fcbd** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/immigrant-services
- **A11Y-bfeb814c** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/services/immigrant-services
- **A11Y-7df485c7** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/services/driving-and-transportation/commuting
- **A11Y-efc24625** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/services/driving-and-transportation/commuting
- **A11Y-5e23a018** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/driving-and-transportation/commuting
- **A11Y-a271dd1a** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/driving-and-transportation/commuting
- **A11Y-2db853ca** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/driving-and-transportation/commuting
- **A11Y-4dcebdc2** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/driving-and-transportation/commuting
- **A11Y-29ad12a7** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation/commuting
- **A11Y-0cf9b42f** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/services
- **A11Y-10c4102c** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/services
- **A11Y-d47fa5f2** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services
- **A11Y-97257802** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services
- **A11Y-021dcb68** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services
- **A11Y-11348ef5** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services
- **A11Y-9963ada2** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services
- **A11Y-61ad58da** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles
- **A11Y-cce812d3** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles
- **A11Y-476ca70d** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles
- **A11Y-3ffd9937** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles
- **A11Y-de696d26** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles
- **A11Y-f4580197** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles
- **A11Y-03536fb4** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles
- **A11Y-f1a1b8df** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/services/driving-and-transportation/public-transportation
- **A11Y-e7f00c7a** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/services/driving-and-transportation/public-transportation
- **A11Y-b90e451b** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/driving-and-transportation/public-transportation
- **A11Y-36647990** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/driving-and-transportation/public-transportation
- **A11Y-c2617576** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/driving-and-transportation/public-transportation
- **A11Y-24ba9958** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/driving-and-transportation/public-transportation
- **A11Y-6cc2f414** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation/public-transportation
- **A11Y-017bf4b0** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/services/taxes/individual-taxes
- **A11Y-326bc8f1** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/services/taxes/individual-taxes
- **A11Y-4e92dcf5** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/taxes/individual-taxes
- **A11Y-2eb3a8b8** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/taxes/individual-taxes
- **A11Y-d5440492** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/taxes/individual-taxes
- **A11Y-2941febd** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/taxes/individual-taxes
- **A11Y-0e473663** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/taxes/individual-taxes
- **A11Y-0cf88b4b** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/services/taxes/business-taxes
- **A11Y-b9d838f0** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/services/taxes/business-taxes
- **A11Y-69a95ae7** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/taxes/business-taxes
- **A11Y-25dbe1ee** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/taxes/business-taxes
- **A11Y-bfb4d7e3** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/taxes/business-taxes
- **A11Y-260ce90d** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/taxes/business-taxes
- **A11Y-73c8cecb** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/taxes/business-taxes
- **A11Y-d9a3bc61** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/business-and-work
- **A11Y-b11d9f0a** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/business-and-work
- **A11Y-7008f70b** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/business-and-work
- **A11Y-426bff67** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/business-and-work
- **A11Y-83ca8f88** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/business-and-work
- **A11Y-bf4be322** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/business-and-work
- **A11Y-f389c5b0** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work
- **A11Y-def5c724** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent
- **A11Y-1b6eaf33** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent
- **A11Y-215b4584** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent
- **A11Y-d8435511** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent
- **A11Y-bfb00fff** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent
- **A11Y-ad950800** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent
- **A11Y-10c3dd72** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent
- **A11Y-f6ae3829** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/services/public-safety/emergency-preparedness
- **A11Y-a6750462** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/services/public-safety/emergency-preparedness
- **A11Y-973b24b0** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/public-safety/emergency-preparedness
- **A11Y-4cfef028** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/public-safety/emergency-preparedness
- **A11Y-603b55a5** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/public-safety/emergency-preparedness
- **A11Y-37bca1cd** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/public-safety/emergency-preparedness
- **A11Y-cd806ebd** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/public-safety/emergency-preparedness
- **A11Y-7c72bccc** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/services/public-safety/environment
- **A11Y-82f65525** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/services/public-safety/environment
- **A11Y-902819a3** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/public-safety/environment
- **A11Y-70366d0b** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/public-safety/environment
- **A11Y-c29cd937** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/public-safety/environment
- **A11Y-c85b4043** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/public-safety/environment
- **A11Y-7bc1f72d** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/public-safety/environment
- **A11Y-5f82c266** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/visit-and-explore
- **A11Y-e161c129** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/visit-and-explore
- **A11Y-6cae9000** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/visit-and-explore
- **A11Y-37ecfa00** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/visit-and-explore
- **A11Y-facaadcd** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/visit-and-explore
- **A11Y-4c2d72f9** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/visit-and-explore
- **A11Y-45fb5c73** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/visit-and-explore
- **A11Y-bf1b3e98** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/services/public-safety/safety-and-crime-prevention
- **A11Y-8436a1ab** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/services/public-safety/safety-and-crime-prevention
- **A11Y-bf37b8cd** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/public-safety/safety-and-crime-prevention
- **A11Y-ecdfee49** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/public-safety/safety-and-crime-prevention
- **A11Y-c54b4285** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/public-safety/safety-and-crime-prevention
- **A11Y-1da89b90** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/public-safety/safety-and-crime-prevention
- **A11Y-d92cf580** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/public-safety/safety-and-crime-prevention
- **A11Y-d4f94e84** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/services/certificates-and-public-records
- **A11Y-fa7c6a27** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/services/certificates-and-public-records
- **A11Y-04690895** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/certificates-and-public-records
- **A11Y-553f57b8** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/certificates-and-public-records
- **A11Y-024a2215** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/certificates-and-public-records
- **A11Y-18d56feb** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/certificates-and-public-records
- **A11Y-dd1eb234** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/certificates-and-public-records
- **A11Y-c9bd1a16** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/services/education
- **A11Y-0b930868** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/services/education
- **A11Y-f54eacce** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/education
- **A11Y-2eb23e8a** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/education
- **A11Y-2cdc8728** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/education
- **A11Y-529bd96f** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/education
- **A11Y-a9e35b1b** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/education
- **A11Y-960c0679** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/your-government
- **A11Y-8b1a3fb4** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/your-government
- **A11Y-3aec5a73** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government
- **A11Y-68208739** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government
- **A11Y-8681c8ed** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government
- **A11Y-d70b4a2d** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/your-government
- **A11Y-ca01f198** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government
- **A11Y-d1b244ac** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/services/recreational-permits-and-licenses
- **A11Y-ad796ac4** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/services/recreational-permits-and-licenses
- **A11Y-2159cbd5** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/recreational-permits-and-licenses
- **A11Y-c14aea7f** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/recreational-permits-and-licenses
- **A11Y-826dc6be** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/recreational-permits-and-licenses
- **A11Y-6e746cf1** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/services/recreational-permits-and-licenses
- **A11Y-372c8b52** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/recreational-permits-and-licenses
- **A11Y-6ce72c90** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/business-and-work/doing-business-maryland
- **A11Y-c09dc047** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/business-and-work/doing-business-maryland
- **A11Y-4d5acd62** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/business-and-work/doing-business-maryland
- **A11Y-f6e10e59** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/business-and-work/doing-business-maryland
- **A11Y-fc447463** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/business-and-work/doing-business-maryland
- **A11Y-de3fed20** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/business-and-work/doing-business-maryland
- **A11Y-a6f6b58a** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/doing-business-maryland
- **A11Y-1d921f48** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/business-and-work/doing-business-maryland-government
- **A11Y-dc5b3142** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/business-and-work/doing-business-maryland-government
- **A11Y-cada9048** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/business-and-work/doing-business-maryland-government
- **A11Y-88724a07** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/business-and-work/doing-business-maryland-government
- **A11Y-0430500f** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/business-and-work/doing-business-maryland-government
- **A11Y-ad0e8042** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/business-and-work/doing-business-maryland-government
- **A11Y-aedd85dc** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/doing-business-maryland-government
- **A11Y-59ec3000** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://www.maryland.gov/business-and-work/state-employees
- **A11Y-f2066485** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://www.maryland.gov/business-and-work/state-employees
- **A11Y-fba8249e** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/business-and-work/state-employees
- **A11Y-7066fe52** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/business-and-work/state-employees
- **A11Y-47a337ad** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/business-and-work/state-employees
- **A11Y-f0d5af32** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.maryland.gov/business-and-work/state-employees
- **A11Y-c5c2ac2d** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/state-employees

### ✅ Not Observed in This Scan

_Absence from this scan is not proof of resolution — the page may not have loaded, the rule may not have run, or the element may have moved. Retest and verify before closing the tracked issue._

- **A11Y-13e8a4a3** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/ — last seen 2027-01-01
- **A11Y-e3280e40** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/ — last seen 2027-01-01
- **A11Y-1c513287** `wcag:wcag131|light` (axe) — https://mgs.md.gov/ — last seen 2027-01-01
- **A11Y-469e8127** `wcag:wcag258|light` (axe) — https://mgs.md.gov/ — last seen 2027-01-01
- **A11Y-785cfede** `wcag:wcag258|light` (axe) — https://mgs.md.gov/ — last seen 2027-01-01
- **A11Y-c6faeeb5** `wcag:wcag258|light` (axe) — https://mgs.md.gov/ — last seen 2027-01-01
- **A11Y-73a67205** `wcag:wcag258|light` (axe) — https://mgs.md.gov/ — last seen 2027-01-01
- **A11Y-77cb705d** `wcag:wcag258|light` (axe) — https://mgs.md.gov/ — last seen 2027-01-01
- **A11Y-06de1ae2** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/ — last seen 2027-01-01
- **A11Y-c9f6fbb4** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/ — last seen 2027-01-01
- **A11Y-546f4056** `rule:aria-landmarks|light` (semantica11y) — https://mgs.md.gov/ — last seen 2027-01-01
- **A11Y-b9d707c6** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/ — last seen 2027-01-01
- **A11Y-9e67a8e8** `rule:aria-actions|light` (semantica11y) — https://mgs.md.gov/ — last seen 2027-01-01
- **A11Y-95a5810c** `rule:aria-actions|light` (semantica11y) — https://mgs.md.gov/ — last seen 2027-01-01
- **A11Y-f4b6a496** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/ — last seen 2027-01-01
- **A11Y-d5161a94** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/ — last seen 2027-01-01
- **A11Y-8bc0bce5** `rule:heading-order|light` (axe) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html — last seen 2027-01-01
- **A11Y-b94204e6** `wcag:wcag111|light` (axe) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html — last seen 2027-01-01
- **A11Y-f3dbea42** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html — last seen 2027-01-01
- **A11Y-3a59bbe6** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html — last seen 2027-01-01
- **A11Y-cad9d47b** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html — last seen 2027-01-01
- **A11Y-4a625614** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html — last seen 2027-01-01
- **A11Y-d85d03f7** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html — last seen 2027-01-01
- **A11Y-eef51609** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html — last seen 2027-01-01
- **A11Y-6aa5e7e9** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html — last seen 2027-01-01
- **A11Y-8eca9604** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html — last seen 2027-01-01
- **A11Y-84830dfe** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html — last seen 2027-01-01
- **A11Y-7e086336** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html — last seen 2027-01-01
- **A11Y-f5849c31** `rule:image-alt|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html — last seen 2027-01-01
- **A11Y-f044118e** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html — last seen 2027-01-01
- **A11Y-4e1eb4ab** `rule:heading-order|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html — last seen 2027-01-01
- **A11Y-af2bdfdf** `wcag:wcag111|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html — last seen 2027-01-01
- **A11Y-cea3eab2** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html — last seen 2027-01-01
- **A11Y-871b0283** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html — last seen 2027-01-01
- **A11Y-a3126497** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html — last seen 2027-01-01
- **A11Y-adcb3d30** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html — last seen 2027-01-01
- **A11Y-61de7841** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html — last seen 2027-01-01
- **A11Y-745c91c9** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html — last seen 2027-01-01
- **A11Y-87379594** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html — last seen 2027-01-01
- **A11Y-183d3587** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html — last seen 2027-01-01
- **A11Y-0d0274de** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html — last seen 2027-01-01
- **A11Y-cef348d4** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html — last seen 2027-01-01
- **A11Y-23338272** `rule:image-alt|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html — last seen 2027-01-01
- **A11Y-1c2e506f** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html — last seen 2027-01-01
- **A11Y-1c59490b** `rule:heading-order|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html — last seen 2027-01-01
- **A11Y-0d1c541e** `wcag:wcag111|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html — last seen 2027-01-01
- **A11Y-d2015fc4** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html — last seen 2027-01-01
- **A11Y-2099f871** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html — last seen 2027-01-01
- **A11Y-84a58d0b** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html — last seen 2027-01-01
- **A11Y-cb9b9d53** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html — last seen 2027-01-01
- **A11Y-8aa300e8** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html — last seen 2027-01-01
- **A11Y-247638e5** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html — last seen 2027-01-01
- **A11Y-79fd1320** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html — last seen 2027-01-01
- **A11Y-50193979** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html — last seen 2027-01-01
- **A11Y-3305bf96** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html — last seen 2027-01-01
- **A11Y-b7b7ef4a** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html — last seen 2027-01-01
- **A11Y-773a43b8** `rule:image-alt|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html — last seen 2027-01-01
- **A11Y-e6acdf41** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html — last seen 2027-01-01
- **A11Y-7dd73a5b** `rule:heading-order|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html — last seen 2027-01-01
- **A11Y-1d0e82d4** `wcag:wcag111|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html — last seen 2027-01-01
- **A11Y-6cc4dddb** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html — last seen 2027-01-01
- **A11Y-ee9cf32e** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html — last seen 2027-01-01
- **A11Y-d80aabac** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html — last seen 2027-01-01
- **A11Y-85de0d98** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html — last seen 2027-01-01
- **A11Y-e85bfcc4** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html — last seen 2027-01-01
- **A11Y-35feaaf2** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html — last seen 2027-01-01
- **A11Y-942e858b** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html — last seen 2027-01-01
- **A11Y-b968c66e** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html — last seen 2027-01-01
- **A11Y-b266f22e** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html — last seen 2027-01-01
- **A11Y-2e5d0835** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html — last seen 2027-01-01
- **A11Y-81184120** `rule:image-alt|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html — last seen 2027-01-01
- **A11Y-4474afbc** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html — last seen 2027-01-01
- **A11Y-45cec0c5** `rule:heading-order|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_82.html — last seen 2027-01-01
- **A11Y-5765d4b9** `wcag:wcag111|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_82.html — last seen 2027-01-01
- **A11Y-35776f30** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_82.html — last seen 2027-01-01
- **A11Y-4aa8050f** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_82.html — last seen 2027-01-01
- **A11Y-19f85af7** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_82.html — last seen 2027-01-01
- **A11Y-03ea4b9b** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_82.html — last seen 2027-01-01
- **A11Y-9a4e9e05** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_82.html — last seen 2027-01-01
- **A11Y-7f74adeb** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_82.html — last seen 2027-01-01
- **A11Y-e0a6039d** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_82.html — last seen 2027-01-01
- **A11Y-108fb3f0** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_82.html — last seen 2027-01-01
- **A11Y-0f01b95d** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_82.html — last seen 2027-01-01
- **A11Y-a24d7ba8** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_82.html — last seen 2027-01-01
- **A11Y-b91b339e** `rule:image-alt|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_82.html — last seen 2027-01-01
- **A11Y-faf19f9a** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_82.html — last seen 2027-01-01
- **A11Y-bf20bf2c** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_83.html — last seen 2027-01-01
- **A11Y-e67a559a** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_83.html — last seen 2027-01-01
- **A11Y-2ca518c5** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_83.html — last seen 2027-01-01
- **A11Y-4228bd2c** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_83.html — last seen 2027-01-01
- **A11Y-97a4e427** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_83.html — last seen 2027-01-01
- **A11Y-14494aea** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_83.html — last seen 2027-01-01
- **A11Y-1222a4b1** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_83.html — last seen 2027-01-01
- **A11Y-91c783ac** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_83.html — last seen 2027-01-01
- **A11Y-d6fd60f0** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_83.html — last seen 2027-01-01
- **A11Y-064bb4ed** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_83.html — last seen 2027-01-01
- **A11Y-479651dc** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_85.html — last seen 2027-01-01
- **A11Y-e5f724cf** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_85.html — last seen 2027-01-01
- **A11Y-6f8e7b12** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_85.html — last seen 2027-01-01
- **A11Y-5320ed6f** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_85.html — last seen 2027-01-01
- **A11Y-a8d38c8e** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_85.html — last seen 2027-01-01
- **A11Y-8b6c4b26** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_85.html — last seen 2027-01-01
- **A11Y-0736baf2** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_85.html — last seen 2027-01-01
- **A11Y-d6f66f2d** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_85.html — last seen 2027-01-01
- **A11Y-6ee3eb90** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_85.html — last seen 2027-01-01
- **A11Y-9e4a3b2f** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_85.html — last seen 2027-01-01
- **A11Y-1b956a86** `rule:heading-order|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_86.html — last seen 2027-01-01
- **A11Y-38ca363e** `wcag:wcag111|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_86.html — last seen 2027-01-01
- **A11Y-c91e0389** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_86.html — last seen 2027-01-01
- **A11Y-c823504b** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_86.html — last seen 2027-01-01
- **A11Y-97009623** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_86.html — last seen 2027-01-01
- **A11Y-2f1d9462** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_86.html — last seen 2027-01-01
- **A11Y-5c3a2d43** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_86.html — last seen 2027-01-01
- **A11Y-6767c022** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_86.html — last seen 2027-01-01
- **A11Y-25a16047** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_86.html — last seen 2027-01-01
- **A11Y-349059f6** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_86.html — last seen 2027-01-01
- **A11Y-36e482fa** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_86.html — last seen 2027-01-01
- **A11Y-6541b7a9** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_86.html — last seen 2027-01-01
- **A11Y-97b6f978** `rule:image-alt|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_86.html — last seen 2027-01-01
- **A11Y-167ff070** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_86.html — last seen 2027-01-01
- **A11Y-4fd47b14** `rule:heading-order|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_87.html — last seen 2027-01-01
- **A11Y-24d20f92** `wcag:wcag111|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_87.html — last seen 2027-01-01
- **A11Y-293e518a** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_87.html — last seen 2027-01-01
- **A11Y-32817507** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_87.html — last seen 2027-01-01
- **A11Y-e4c0af2e** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_87.html — last seen 2027-01-01
- **A11Y-7c2a0640** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_87.html — last seen 2027-01-01
- **A11Y-2234ea39** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_87.html — last seen 2027-01-01
- **A11Y-df730f74** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_87.html — last seen 2027-01-01
- **A11Y-da3f8b8d** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_87.html — last seen 2027-01-01
- **A11Y-8ae3fcab** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_87.html — last seen 2027-01-01
- **A11Y-7ae97c12** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_87.html — last seen 2027-01-01
- **A11Y-5f9a059a** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_87.html — last seen 2027-01-01
- **A11Y-945da844** `rule:image-alt|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_87.html — last seen 2027-01-01
- **A11Y-2f239941** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_87.html — last seen 2027-01-01
- **A11Y-822a9972** `rule:heading-order|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_88.html — last seen 2027-01-01
- **A11Y-4711e54b** `wcag:wcag111|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_88.html — last seen 2027-01-01
- **A11Y-9def2b8d** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_88.html — last seen 2027-01-01
- **A11Y-ce170c32** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_88.html — last seen 2027-01-01
- **A11Y-3dc7e82b** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_88.html — last seen 2027-01-01
- **A11Y-f58cd8c3** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_88.html — last seen 2027-01-01
- **A11Y-ae330160** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_88.html — last seen 2027-01-01
- **A11Y-9b4e1429** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_88.html — last seen 2027-01-01
- **A11Y-fac6d2fd** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_88.html — last seen 2027-01-01
- **A11Y-d8d9785d** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_88.html — last seen 2027-01-01
- **A11Y-e50d616e** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_88.html — last seen 2027-01-01
- **A11Y-e46de7b8** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_88.html — last seen 2027-01-01
- **A11Y-7afb381b** `rule:image-alt|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_88.html — last seen 2027-01-01
- **A11Y-4c9353e6** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_88.html — last seen 2027-01-01
- **A11Y-186e1f7a** `rule:heading-order|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html — last seen 2027-01-01
- **A11Y-eb93be78** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html — last seen 2027-01-01
- **A11Y-7af4ea2d** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html — last seen 2027-01-01
- **A11Y-44410ecf** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html — last seen 2027-01-01
- **A11Y-be1ddd3e** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html — last seen 2027-01-01
- **A11Y-f14c4e5d** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html — last seen 2027-01-01
- **A11Y-a6f3bd2d** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html — last seen 2027-01-01
- **A11Y-feaa4a66** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html — last seen 2027-01-01
- **A11Y-87b1f030** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html — last seen 2027-01-01
- **A11Y-f015e586** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html — last seen 2027-01-01
- **A11Y-9627de2d** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html — last seen 2027-01-01
- **A11Y-094e44d0** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html — last seen 2027-01-01
- **A11Y-b75bdf3e** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/about/about_mgs_website.html — last seen 2027-01-01
- **A11Y-c7d5f1c6** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/about/about_mgs_website.html — last seen 2027-01-01
- **A11Y-3d7aee89** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/about/about_mgs_website.html — last seen 2027-01-01
- **A11Y-c1057daf** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/about/about_mgs_website.html — last seen 2027-01-01
- **A11Y-498da9c7** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/about/about_mgs_website.html — last seen 2027-01-01
- **A11Y-233f1a9d** `wcag:wcag412|light` (axe) — https://mgs.md.gov/about/contact.html — last seen 2027-01-01
- **A11Y-fca0238e** `wcag:wcag412|light` (axe) — https://mgs.md.gov/about/contact.html — last seen 2027-01-01
- **A11Y-1d440668** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/about/contact.html — last seen 2027-01-01
- **A11Y-b6b318ca** `wcag:wcag131|light` (axe) — https://mgs.md.gov/about/contact.html — last seen 2027-01-01
- **A11Y-320a3588** `wcag:wcag131|light` (axe) — https://mgs.md.gov/about/contact.html — last seen 2027-01-01
- **A11Y-f3a1eb66** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/contact.html — last seen 2027-01-01
- **A11Y-32d792e8** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/contact.html — last seen 2027-01-01
- **A11Y-d353908d** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/contact.html — last seen 2027-01-01
- **A11Y-2bf9ef43** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/about/contact.html — last seen 2027-01-01
- **A11Y-625146f8** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/about/contact.html — last seen 2027-01-01
- **A11Y-d648c78a** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/about/contact.html — last seen 2027-01-01
- **A11Y-6b26e6b0** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/about/contact.html — last seen 2027-01-01
- **A11Y-60d7d8d3** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/about/index.html — last seen 2027-01-01
- **A11Y-22ad4cdf** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/index.html — last seen 2027-01-01
- **A11Y-a86adfa9** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/index.html — last seen 2027-01-01
- **A11Y-5428f055** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/about/index.html — last seen 2027-01-01
- **A11Y-58edddab** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/about/index.html — last seen 2027-01-01
- **A11Y-3729d341** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/about/index.html — last seen 2027-01-01
- **A11Y-41961675** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/about/index.html — last seen 2027-01-01
- **A11Y-925e7496** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-5c8087d6** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-ec6f1443** `wcag:wcag141|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-2ff8bbf5** `wcag:wcag141|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-e56e6cd3** `wcag:wcag141|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-b0d8f73a** `wcag:wcag141|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-84b8e142** `wcag:wcag141|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-0a6a116a** `wcag:wcag141|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-e8d1eb82** `rule:region|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-51d57ecd** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-f69e9224** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-d8be4781** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-f7579c17** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-43ba8cd2** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-2cc40726** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-3442b215** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-01b6e700** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-db1e1855** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-b46821a6** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-9ff3796b** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-e1bcc9c6** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-5ca15864** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-b83bcb79** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-fda68017** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-b49d4e5b** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-25390027** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-a2716325** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-2731d35e** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/educational_resources.html — last seen 2027-01-01
- **A11Y-4356ca87** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/index.html — last seen 2027-01-01
- **A11Y-f31ac527** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/index.html — last seen 2027-01-01
- **A11Y-1b879ddf** `wcag:wcag131|light` (axe) — https://mgs.md.gov/index.html — last seen 2027-01-01
- **A11Y-162b9cc8** `wcag:wcag258|light` (axe) — https://mgs.md.gov/index.html — last seen 2027-01-01
- **A11Y-edc674fa** `wcag:wcag258|light` (axe) — https://mgs.md.gov/index.html — last seen 2027-01-01
- **A11Y-0c482ff2** `wcag:wcag258|light` (axe) — https://mgs.md.gov/index.html — last seen 2027-01-01
- **A11Y-167f6bfa** `wcag:wcag258|light` (axe) — https://mgs.md.gov/index.html — last seen 2027-01-01
- **A11Y-1ac4114b** `wcag:wcag258|light` (axe) — https://mgs.md.gov/index.html — last seen 2027-01-01
- **A11Y-c109f9ac** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/index.html — last seen 2027-01-01
- **A11Y-bf77909f** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/index.html — last seen 2027-01-01
- **A11Y-252eb50b** `rule:aria-landmarks|light` (semantica11y) — https://mgs.md.gov/index.html — last seen 2027-01-01
- **A11Y-498c17ac** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/index.html — last seen 2027-01-01
- **A11Y-9010ebed** `rule:aria-actions|light` (semantica11y) — https://mgs.md.gov/index.html — last seen 2027-01-01
- **A11Y-eb0fe243** `rule:aria-actions|light` (semantica11y) — https://mgs.md.gov/index.html — last seen 2027-01-01
- **A11Y-8b541883** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/index.html — last seen 2027-01-01
- **A11Y-39f98025** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/index.html — last seen 2027-01-01
- **A11Y-8bc66db1** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/site_map.html — last seen 2027-01-01
- **A11Y-d28eddce** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html — last seen 2027-01-01
- **A11Y-91685fb4** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html — last seen 2027-01-01
- **A11Y-6176e836** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html — last seen 2027-01-01
- **A11Y-403333c9** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html — last seen 2027-01-01
- **A11Y-e32fd1ef** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html — last seen 2027-01-01
- **A11Y-695dddb5** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html — last seen 2027-01-01
- **A11Y-80708578** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html — last seen 2027-01-01
- **A11Y-59135151** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html — last seen 2027-01-01
- **A11Y-dd89074f** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html — last seen 2027-01-01
- **A11Y-85efc14b** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html — last seen 2027-01-01
- **A11Y-19ea2a12** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html — last seen 2027-01-01
- **A11Y-60a7202c** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html — last seen 2027-01-01
- **A11Y-0dd6197a** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html — last seen 2027-01-01
- **A11Y-afc2345c** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html — last seen 2027-01-01
- **A11Y-3d3c1a77** `wcag:wcag258|light` (axe) — https://mgs.md.gov/site_map.html — last seen 2027-01-01
- **A11Y-906ab92a** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/site_map.html — last seen 2027-01-01
- **A11Y-be0cfa05** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/site_map.html — last seen 2027-01-01
- **A11Y-d4b942fe** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/site_map.html — last seen 2027-01-01
- **A11Y-d2fe6710** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/coastal_geology/coastal_geology.html — last seen 2027-01-01
- **A11Y-58918145** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/coastal_geology/coastal_geology.html — last seen 2027-01-01
- **A11Y-527ce223** `rule:region|light` (axe) — https://mgs.md.gov/coastal_geology/coastal_geology.html — last seen 2027-01-01
- **A11Y-eb9cdd50** `wcag:wcag258|light` (axe) — https://mgs.md.gov/coastal_geology/coastal_geology.html — last seen 2027-01-01
- **A11Y-30b7ec28** `wcag:wcag258|light` (axe) — https://mgs.md.gov/coastal_geology/coastal_geology.html — last seen 2027-01-01
- **A11Y-5721dd7e** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/coastal_geology/coastal_geology.html — last seen 2027-01-01
- **A11Y-ec901fb7** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/coastal_geology/coastal_geology.html — last seen 2027-01-01
- **A11Y-c91c4f8f** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/coastal_geology/coastal_geology.html — last seen 2027-01-01
- **A11Y-c6290a72** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/coastal_geology/coastal_geology.html — last seen 2027-01-01
- **A11Y-eb62b4cd** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/coastal_geology/coastal_geology.html — last seen 2027-01-01
- **A11Y-9147a132** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/coastal_geology/index.html — last seen 2027-01-01
- **A11Y-5cb9a42d** `wcag:wcag258|light` (axe) — https://mgs.md.gov/coastal_geology/index.html — last seen 2027-01-01
- **A11Y-40b51ad7** `wcag:wcag258|light` (axe) — https://mgs.md.gov/coastal_geology/index.html — last seen 2027-01-01
- **A11Y-a67e6b7c** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/coastal_geology/index.html — last seen 2027-01-01
- **A11Y-809453c8** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/coastal_geology/index.html — last seen 2027-01-01
- **A11Y-495fa8c6** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/coastal_geology/index.html — last seen 2027-01-01
- **A11Y-2784c381** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/coastal_geology/index.html — last seen 2027-01-01
- **A11Y-c35bc80c** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/geology/index.html — last seen 2027-01-01
- **A11Y-15fd1ceb** `wcag:wcag258|light` (axe) — https://mgs.md.gov/geology/index.html — last seen 2027-01-01
- **A11Y-cf69f6f4** `wcag:wcag258|light` (axe) — https://mgs.md.gov/geology/index.html — last seen 2027-01-01
- **A11Y-07da5d5d** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/geology/index.html — last seen 2027-01-01
- **A11Y-50221e4f** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/geology/index.html — last seen 2027-01-01
- **A11Y-bfa27be6** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/geology/index.html — last seen 2027-01-01
- **A11Y-c5a9d606** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/geology/index.html — last seen 2027-01-01
- **A11Y-a113d08b** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html — last seen 2027-01-01
- **A11Y-deeed23e** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html — last seen 2027-01-01
- **A11Y-0cf57553** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html — last seen 2027-01-01
- **A11Y-682c772e** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html — last seen 2027-01-01
- **A11Y-73283ee9** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html — last seen 2027-01-01
- **A11Y-70bed8f8** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html — last seen 2027-01-01
- **A11Y-1c32e607** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html — last seen 2027-01-01
- **A11Y-dd5fbf88** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html — last seen 2027-01-01
- **A11Y-659a8265** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html — last seen 2027-01-01
- **A11Y-08547641** `wcag:wcag258|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html — last seen 2027-01-01
- **A11Y-9091a19d** `wcag:wcag258|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html — last seen 2027-01-01
- **A11Y-4312e4cf** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/groundwater/gw-status.html — last seen 2027-01-01
- **A11Y-5c690808** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/groundwater/gw-status.html — last seen 2027-01-01
- **A11Y-378fc6d8** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/groundwater/gw-status.html — last seen 2027-01-01
- **A11Y-94c6091d** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/groundwater/gw-status.html — last seen 2027-01-01
- **A11Y-8211cd34** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/groundwater/gw-status.html — last seen 2027-01-01
- **A11Y-a55fcfba** `rule:reflow-risk|light` (reflowRisk) — https://mgs.md.gov/groundwater/gw-status.html — last seen 2027-01-01
- **A11Y-c2e1a600** `wcag:wcag143|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html — last seen 2027-01-01
- **A11Y-64d9b756** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html — last seen 2027-01-01
- **A11Y-bdeff3b0** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html — last seen 2027-01-01
- **A11Y-259afa90** `wcag:wcag131|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html — last seen 2027-01-01
- **A11Y-106cc021** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html — last seen 2027-01-01
- **A11Y-f401dcdd** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html — last seen 2027-01-01
- **A11Y-89ee1438** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html — last seen 2027-01-01
- **A11Y-80ca650d** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html — last seen 2027-01-01
- **A11Y-7ef1d541** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html — last seen 2027-01-01
- **A11Y-934f4af9** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html — last seen 2027-01-01
- **A11Y-c0ac83fe** `wcag:wcag258|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html — last seen 2027-01-01
- **A11Y-59fd82b3** `wcag:wcag258|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html — last seen 2027-01-01
- **A11Y-21de7654** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/groundwater/hydrogeology_program.html — last seen 2027-01-01
- **A11Y-1e3dbc98** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/groundwater/hydrogeology_program.html — last seen 2027-01-01
- **A11Y-8746e827** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/groundwater/hydrogeology_program.html — last seen 2027-01-01
- **A11Y-006a79fa** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/groundwater/hydrogeology_program.html — last seen 2027-01-01
- **A11Y-8fb6ac25** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/groundwater/hydrogeology_program.html — last seen 2027-01-01
- **A11Y-bfcc81c1** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/groundwater/index.html — last seen 2027-01-01
- **A11Y-fb09a237** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/groundwater/index.html — last seen 2027-01-01
- **A11Y-ce648913** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/index.html — last seen 2027-01-01
- **A11Y-5d7b462e** `wcag:wcag258|light` (axe) — https://mgs.md.gov/groundwater/index.html — last seen 2027-01-01
- **A11Y-795ebb5e** `wcag:wcag258|light` (axe) — https://mgs.md.gov/groundwater/index.html — last seen 2027-01-01
- **A11Y-e9aaec79** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/groundwater/index.html — last seen 2027-01-01
- **A11Y-04273283** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/groundwater/index.html — last seen 2027-01-01
- **A11Y-65cb77eb** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/groundwater/index.html — last seen 2027-01-01
- **A11Y-b124c7a0** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/groundwater/index.html — last seen 2027-01-01
- **A11Y-4e8d071e** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/groundwater/index.html — last seen 2027-01-01
- **A11Y-716a1066** `wcag:wcag111|light` (axe) — https://mgs.md.gov/news/earthquakes_feedback.html — last seen 2027-01-01
- **A11Y-f51bdfad** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/news/earthquakes_feedback.html — last seen 2027-01-01
- **A11Y-22e30e41** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/news/earthquakes_feedback.html — last seen 2027-01-01
- **A11Y-6f1522b6** `rule:region|light` (axe) — https://mgs.md.gov/news/earthquakes_feedback.html — last seen 2027-01-01
- **A11Y-a065b340** `wcag:wcag258|light` (axe) — https://mgs.md.gov/news/earthquakes_feedback.html — last seen 2027-01-01
- **A11Y-30f30f2a** `wcag:wcag258|light` (axe) — https://mgs.md.gov/news/earthquakes_feedback.html — last seen 2027-01-01
- **A11Y-e43f2864** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/news/earthquakes_feedback.html — last seen 2027-01-01
- **A11Y-130206a4** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/news/earthquakes_feedback.html — last seen 2027-01-01
- **A11Y-64fc7c9d** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/news/earthquakes_feedback.html — last seen 2027-01-01
- **A11Y-3ddc3473** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/news/earthquakes_feedback.html — last seen 2027-01-01
- **A11Y-4506dc90** `rule:image-alt|light` (semantica11y) — https://mgs.md.gov/news/earthquakes_feedback.html — last seen 2027-01-01
- **A11Y-0960e1de** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/news/earthquakes_feedback.html — last seen 2027-01-01
- **A11Y-52134532** `rule:reflow-risk|light` (reflowRisk) — https://mgs.md.gov/news/earthquakes_feedback.html — last seen 2027-01-01
- **A11Y-9159ce9b** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/news/index.html — last seen 2027-01-01
- **A11Y-86a0d65e** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/news/index.html — last seen 2027-01-01
- **A11Y-e84bc633** `rule:region|light` (axe) — https://mgs.md.gov/news/index.html — last seen 2027-01-01
- **A11Y-c19abedf** `wcag:wcag258|light` (axe) — https://mgs.md.gov/news/index.html — last seen 2027-01-01
- **A11Y-d5fda181** `wcag:wcag258|light` (axe) — https://mgs.md.gov/news/index.html — last seen 2027-01-01
- **A11Y-4beee2dd** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/news/index.html — last seen 2027-01-01
- **A11Y-54113c19** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/news/index.html — last seen 2027-01-01
- **A11Y-c7efcb57** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/news/index.html — last seen 2027-01-01
- **A11Y-5497dbbd** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/news/index.html — last seen 2027-01-01
- **A11Y-bc68ad1c** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/news/index.html — last seen 2027-01-01
- **A11Y-afb58917** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/seismic/index.html — last seen 2027-01-01
- **A11Y-82b7de26** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/seismic/index.html — last seen 2027-01-01
- **A11Y-19636f18** `rule:region|light` (axe) — https://mgs.md.gov/seismic/index.html — last seen 2027-01-01
- **A11Y-4e29b67d** `wcag:wcag258|light` (axe) — https://mgs.md.gov/seismic/index.html — last seen 2027-01-01
- **A11Y-8110493b** `wcag:wcag258|light` (axe) — https://mgs.md.gov/seismic/index.html — last seen 2027-01-01
- **A11Y-37fed3c2** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/seismic/index.html — last seen 2027-01-01
- **A11Y-446a7028** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/seismic/index.html — last seen 2027-01-01
- **A11Y-30c34fd2** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/seismic/index.html — last seen 2027-01-01
- **A11Y-9740f295** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/seismic/index.html — last seen 2027-01-01
- **A11Y-24c748be** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/seismic/index.html — last seen 2027-01-01
- **A11Y-0b163765** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html — last seen 2027-01-01
- **A11Y-f4600a7c** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html — last seen 2027-01-01
- **A11Y-192d5d94** `rule:region|light` (axe) — https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html — last seen 2027-01-01
- **A11Y-f27a4c7f** `wcag:wcag258|light` (axe) — https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html — last seen 2027-01-01
- **A11Y-32f4f851** `wcag:wcag258|light` (axe) — https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html — last seen 2027-01-01
- **A11Y-09fd4d59** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html — last seen 2027-01-01
- **A11Y-211e5deb** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html — last seen 2027-01-01
- **A11Y-71e31842** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html — last seen 2027-01-01
- **A11Y-f70ee50d** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html — last seen 2027-01-01
- **A11Y-360ec85d** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html — last seen 2027-01-01
- **A11Y-cc40762b** `rule:heading-order|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_89.html — last seen 2027-01-01
- **A11Y-88203d04** `wcag:wcag111|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_89.html — last seen 2027-01-01
- **A11Y-b86d9fd5** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_89.html — last seen 2027-01-01
- **A11Y-8c7c3848** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_89.html — last seen 2027-01-01
- **A11Y-a95a2436** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_89.html — last seen 2027-01-01
- **A11Y-748d3e87** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_89.html — last seen 2027-01-01
- **A11Y-34260043** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_89.html — last seen 2027-01-01
- **A11Y-51c4caee** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_89.html — last seen 2027-01-01
- **A11Y-06dd1297** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_89.html — last seen 2027-01-01
- **A11Y-e63ea2dd** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_89.html — last seen 2027-01-01
- **A11Y-82166973** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_89.html — last seen 2027-01-01
- **A11Y-22c21178** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_89.html — last seen 2027-01-01
- **A11Y-76bda885** `rule:image-alt|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_89.html — last seen 2027-01-01
- **A11Y-8957cd06** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_89.html — last seen 2027-01-01
- **A11Y-7b175cdc** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/index.html — last seen 2027-01-01
- **A11Y-ef787893** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/index.html — last seen 2027-01-01
- **A11Y-da3f9960** `rule:region|light` (axe) — https://mgs.md.gov/publications/index.html — last seen 2027-01-01
- **A11Y-b14b909e** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/index.html — last seen 2027-01-01
- **A11Y-7fcccc8f** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/index.html — last seen 2027-01-01
- **A11Y-44832f15** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/index.html — last seen 2027-01-01
- **A11Y-df6a0674** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/index.html — last seen 2027-01-01
- **A11Y-f9266bbe** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/index.html — last seen 2027-01-01
- **A11Y-e644419d** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/index.html — last seen 2027-01-01
- **A11Y-74b488be** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/index.html — last seen 2027-01-01
- **A11Y-b772208f** `rule:heading-order|light` (axe) — https://mgs.md.gov/publications/interactive_maps.html — last seen 2027-01-01
- **A11Y-46c07ae4** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/interactive_maps.html — last seen 2027-01-01
- **A11Y-18e85966** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/interactive_maps.html — last seen 2027-01-01
- **A11Y-05b11072** `rule:region|light` (axe) — https://mgs.md.gov/publications/interactive_maps.html — last seen 2027-01-01
- **A11Y-6216c5eb** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/interactive_maps.html — last seen 2027-01-01
- **A11Y-72bd7f82** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/interactive_maps.html — last seen 2027-01-01
- **A11Y-52a665c0** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/interactive_maps.html — last seen 2027-01-01
- **A11Y-260024dc** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/interactive_maps.html — last seen 2027-01-01
- **A11Y-6b5e9b9f** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/interactive_maps.html — last seen 2027-01-01
- **A11Y-a2a316d6** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/publications/interactive_maps.html — last seen 2027-01-01
- **A11Y-df974efe** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/interactive_maps.html — last seen 2027-01-01
- **A11Y-49ff9bf3** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/interactive_maps.html — last seen 2027-01-01
- **A11Y-ea2ed76e** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/ — last seen 2027-01-01
- **A11Y-030a07d8** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/accessibility-policy — last seen 2027-01-01
- **A11Y-e01964a7** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services — last seen 2027-01-01
- **A11Y-443f87d8** `wcag:wcag221|light` (axe) — https://www.maryland.gov/business-and-work/service-and-volunteerism — last seen 2027-01-01
- **A11Y-e5c58e7a** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/business-and-work/service-and-volunteerism — last seen 2027-01-01
- **A11Y-52d570b9** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/service-and-volunteerism — last seen 2027-01-01
- **A11Y-119967c1** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/service-and-volunteerism — last seen 2027-01-01
- **A11Y-5b905b9e** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/business-and-work/service-and-volunteerism — last seen 2027-01-01
- **A11Y-cc2578af** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/certificates-and-public-records — last seen 2027-01-01
- **A11Y-1e46f8fd** `wcag:wcag221|light` (axe) — https://www.maryland.gov/services/driving-and-transportation — last seen 2027-01-01
- **A11Y-f0e345fb** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/services/driving-and-transportation — last seen 2027-01-01
- **A11Y-2813abf4** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation — last seen 2027-01-01
- **A11Y-b13c3e85** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation — last seen 2027-01-01
- **A11Y-4a3176e0** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation — last seen 2027-01-01
- **A11Y-ca215cea** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/education — last seen 2027-01-01
- **A11Y-cfb4e699** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/public-safety — last seen 2027-01-01
- **A11Y-ab18c07b** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/recreational-permits-and-licenses — last seen 2027-01-01
- **A11Y-2dfb10f5** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/taxes — last seen 2027-01-01
- **A11Y-e59df494** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation/boating — last seen 2027-01-01
- **A11Y-ef324acf** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation/commuting — last seen 2027-01-01
- **A11Y-cad704f5** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles — last seen 2027-01-01
- **A11Y-0852a6b7** `wcag:wcag221|light` (axe) — https://www.maryland.gov/business-and-work/job-and-career-support — last seen 2027-01-01
- **A11Y-a403d48f** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/business-and-work/job-and-career-support — last seen 2027-01-01
- **A11Y-096473d0** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/job-and-career-support — last seen 2027-01-01
- **A11Y-6512e6cb** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/job-and-career-support — last seen 2027-01-01
- **A11Y-6b30ada8** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/business-and-work/job-and-career-support — last seen 2027-01-01
- **A11Y-fe1d7390** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/403 — last seen 2027-01-01
- **A11Y-21db44d8** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/404 — last seen 2027-01-01
- **A11Y-f326d66c** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits — last seen 2027-01-01
- **A11Y-54a70540** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work — last seen 2027-01-01
- **A11Y-5190c2d7** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/privacy-and-security-policy — last seen 2027-01-01
- **A11Y-96316949** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/terms-use — last seen 2027-01-01
- **A11Y-461fe0ff** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/visit-and-explore — last seen 2027-01-01
- **A11Y-6fb62f88** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/ — last seen 2027-01-01
- **A11Y-0153d69e** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government — last seen 2027-01-01
- **A11Y-900e3921** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/families-and-children — last seen 2027-01-01
- **A11Y-cee5cd59** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/financial-assistance — last seen 2027-01-01
- **A11Y-177294d8** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/food-and-nutrition — last seen 2027-01-01
- **A11Y-7be97c1e** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/health-and-medical — last seen 2027-01-01
- **A11Y-76820fb8** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/housing-and-property — last seen 2027-01-01
- **A11Y-f47b9c27** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/older-adults — last seen 2027-01-01
- **A11Y-a50f03d1** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/partners — last seen 2027-01-01
- **A11Y-7876b42b** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/people-disabilities — last seen 2027-01-01
- **A11Y-9d93163c** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/unemployment — last seen 2027-01-01
- **A11Y-59af7842** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/doing-business-maryland — last seen 2027-01-01
- **A11Y-b81c94fd** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/doing-business-maryland-government — last seen 2027-01-01
- **A11Y-86d37d6a** `wcag:wcag221|light` (axe) — https://www.maryland.gov/business-and-work/professional-licenses-and-permits — last seen 2027-01-01
- **A11Y-8ad4b6c5** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/business-and-work/professional-licenses-and-permits — last seen 2027-01-01
- **A11Y-3bd35a88** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/professional-licenses-and-permits — last seen 2027-01-01
- **A11Y-d87899a6** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/professional-licenses-and-permits — last seen 2027-01-01
- **A11Y-173c624c** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/business-and-work/professional-licenses-and-permits — last seen 2027-01-01
- **A11Y-68f129ac** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/state-employees — last seen 2027-01-01
- **A11Y-df760d45** `wcag:wcag221|light` (axe) — https://www.maryland.gov/business-and-work/unemployment-employers-and-businesses — last seen 2027-01-01
- **A11Y-0b568b97** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/business-and-work/unemployment-employers-and-businesses — last seen 2027-01-01
- **A11Y-38f3458d** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/unemployment-employers-and-businesses — last seen 2027-01-01
- **A11Y-7419cb77** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/unemployment-employers-and-businesses — last seen 2027-01-01
- **A11Y-0baa66fc** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/business-and-work/unemployment-employers-and-businesses — last seen 2027-01-01
- **A11Y-271329b5** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/visit-and-explore/explore-maryland — last seen 2027-01-01
- **A11Y-b52ad2f3** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/visit-and-explore/move-maryland — last seen 2027-01-01
- **A11Y-c3cd767e** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/elections-and-voting — last seen 2027-01-01
- **A11Y-fc1b0768** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/federal-representatives — last seen 2027-01-01
- **A11Y-0eb72f8d** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/government-documents — last seen 2027-01-01
- **A11Y-a65e4d0a** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/public-records — last seen 2027-01-01
- **A11Y-9c18b24d** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/state-agencies-and-departments — last seen 2027-01-01
- **A11Y-50ff24db** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/state-government — last seen 2027-01-01
- **A11Y-55730c6a** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent — last seen 2027-01-01
- **A11Y-43a1ad75** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/public-safety/emergency-preparedness — last seen 2027-01-01
- **A11Y-ab903d1e** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/public-safety/environment — last seen 2027-01-01
- **A11Y-f5c2c67b** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/taxes/individual-taxes — last seen 2027-01-01
- **A11Y-79db4297** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/veterans — last seen 2027-01-01
- **A11Y-4d9bef5b** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation/public-transportation — last seen 2027-01-01
- **A11Y-d977a884** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/public-safety/safety-and-crime-prevention — last seen 2027-01-01
- **A11Y-83cd4e33** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/taxes/business-taxes — last seen 2027-01-01

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Total Unique | Page Title |
|---|---:|---:|---:|---:|---:|---|
| [View Page](https://www.maryland.gov/) | 2 | 2 | 4 | 0 | **8** | Maryland.gov |
| [View Page](https://www.maryland.gov/services/public-safety) | 2 | 2 | 4 | 0 | **8** | Public Safety \| Maryland.gov |
| [View Page](https://www.maryland.gov/visit-and-explore/explore-maryland) | 2 | 2 | 4 | 0 | **8** | Explore Maryland \| Maryland.gov |
| [View Page](https://www.maryland.gov/visit-and-explore/move-maryland) | 2 | 2 | 4 | 0 | **8** | Move to Maryland \| Maryland.gov |
| [View Page](https://www.maryland.gov/your-government/elections-and-voting) | 2 | 2 | 4 | 0 | **8** | Elections and Voting \| Maryland.gov |
| [View Page](https://www.maryland.gov/your-government/federal-representatives) | 2 | 2 | 4 | 0 | **8** | Federal Representatives \| Maryland.gov |
| [View Page](https://www.maryland.gov/your-government/public-records) | 2 | 2 | 4 | 0 | **8** | Public Records \| Maryland.gov |
| [View Page](https://www.maryland.gov/your-government/state-agencies-and-departments) | 2 | 2 | 4 | 0 | **8** | State Agencies and Departments \| Maryland.gov |
| [View Page](https://www.maryland.gov/your-government/state-government) | 2 | 2 | 4 | 0 | **8** | State Government \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/taxes) | 2 | 2 | 4 | 0 | **8** | Taxes \| Maryland.gov |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

✅ No horizontal overflow detected at 320px width on any scanned page!

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://www.maryland.gov/) | 0 | 2 | 1 | - | Maryland.gov |
| [View Page](https://www.maryland.gov/services/public-safety) | 0 | 2 | 1 | - | Public Safety \| Maryland.gov |
| [View Page](https://www.maryland.gov/visit-and-explore/explore-maryland) | 0 | 2 | 1 | - | Explore Maryland \| Maryland.gov |
| [View Page](https://www.maryland.gov/visit-and-explore/move-maryland) | 0 | 2 | 1 | - | Move to Maryland \| Maryland.gov |
| [View Page](https://www.maryland.gov/your-government/elections-and-voting) | 0 | 2 | 1 | - | Elections and Voting \| Maryland.gov |
| [View Page](https://www.maryland.gov/your-government/federal-representatives) | 0 | 2 | 1 | - | Federal Representatives \| Maryland.gov |
| [View Page](https://www.maryland.gov/your-government/public-records) | 0 | 2 | 1 | - | Public Records \| Maryland.gov |
| [View Page](https://www.maryland.gov/your-government/state-agencies-and-departments) | 0 | 2 | 1 | - | State Agencies and Departments \| Maryland.gov |
| [View Page](https://www.maryland.gov/your-government/state-government) | 0 | 2 | 1 | - | State Government \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/taxes) | 0 | 2 | 1 | - | Taxes \| Maryland.gov |
| [View Page](https://www.maryland.gov/your-government/government-documents) | 0 | 2 | 1 | - | Government Documents \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits/financial-assistance) | 0 | 2 | 1 | - | Financial Assistance \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits/food-and-nutrition) | 0 | 2 | 1 | - | Food and Nutrition \| Maryland.gov |
| [View Page](https://www.maryland.gov/) | 0 | 2 | 1 | - | Maryland.gov |
| [View Page](https://www.maryland.gov/benefits/families-and-children) | 0 | 2 | 1 | - | Benefits for Families and Children \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits/partners) | 0 | 2 | 1 | - | Benefits for Partners \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits/people-disabilities) | 0 | 2 | 1 | - | Benefits for People with Disabilities \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits/older-adults) | 0 | 2 | 1 | - | Benefits for Older Adults \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits) | 0 | 2 | 1 | - | Benefits \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits/veterans) | 0 | 2 | 1 | - | Benefits for Veterans \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits/health-and-medical) | 0 | 2 | 1 | - | Health and Medical \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits/housing-and-property) | 0 | 2 | 1 | - | Housing and Property \| Maryland.gov |
| [View Page](https://www.maryland.gov/accessibility-policy) | 0 | 2 | 1 | - | Statewide Accessibility Policy \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits/unemployment) | 0 | 2 | 1 | - | Unemployment \| Maryland.gov |
| [View Page](https://www.maryland.gov/privacy-and-security-policy) | 0 | 2 | 1 | - | Privacy Notice \| Maryland.gov |
| [View Page](https://www.maryland.gov/404) | 0 | 2 | 1 | - | Page not found \| Maryland.gov |
| [View Page](https://www.maryland.gov/403) | 0 | 2 | 1 | - | We’re sorry, you don’t have permission to access this page. \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/driving-and-transportation/boating) | 0 | 2 | 1 | - | Boating \| Maryland.gov |
| [View Page](https://www.maryland.gov/terms-use) | 0 | 2 | 1 | - | Maryland.gov Acceptable Use &amp; Linking Policy \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits/families-and-children/resources-expecting-and-new-parents) | 0 | 2 | 1 | - | Resources for expecting and new parents \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/immigrant-services) | 0 | 2 | 1 | - | Immigrant Services \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/driving-and-transportation/commuting) | 0 | 2 | 1 | - | Commuting \| Maryland.gov |
| [View Page](https://www.maryland.gov/services) | 0 | 2 | 1 | - | Services \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles) | 0 | 2 | 1 | - | Drivers and Motor Vehicles \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/driving-and-transportation/public-transportation) | 0 | 2 | 1 | - | Public Transportation \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/taxes/individual-taxes) | 0 | 2 | 1 | - | Individual Taxes \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/taxes/business-taxes) | 0 | 2 | 1 | - | Business Taxes \| Maryland.gov |
| [View Page](https://www.maryland.gov/business-and-work) | 0 | 2 | 1 | - | Business and Work \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent) | 0 | 2 | 1 | - | Property Taxes and Ground Rent \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/public-safety/emergency-preparedness) | 0 | 2 | 1 | - | Emergency Preparedness \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/public-safety/environment) | 0 | 2 | 1 | - | Environment \| Maryland.gov |
| [View Page](https://www.maryland.gov/visit-and-explore) | 0 | 2 | 1 | - | Visit and Explore \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/public-safety/safety-and-crime-prevention) | 0 | 2 | 1 | - | Safety and Crime Prevention \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/certificates-and-public-records) | 0 | 2 | 1 | - | Certificates and Public Records \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/education) | 0 | 2 | 1 | - | Education \| Maryland.gov |
| [View Page](https://www.maryland.gov/your-government) | 0 | 2 | 1 | - | Your Government \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/recreational-permits-and-licenses) | 0 | 2 | 1 | - | Recreational Permits and Licenses \| Maryland.gov |
| [View Page](https://www.maryland.gov/business-and-work/doing-business-maryland) | 0 | 2 | 1 | - | Doing Business in Maryland \| Maryland.gov |
| [View Page](https://www.maryland.gov/business-and-work/doing-business-maryland-government) | 0 | 2 | 1 | - | Doing Business with Maryland Government \| Maryland.gov |
| [View Page](https://www.maryland.gov/business-and-work/state-employees) | 0 | 2 | 1 | - | For State Employees \| Maryland.gov |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9) | **50** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r9) |
| [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96) | **50** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r96) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue.


## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| meta-refresh | **50** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/meta-refresh) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

### 🎯 Top Patterns to Fix (Highest Impact)

#### Pattern 1: Affects 50 page(s) - 100 occurrence(s)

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
- https://www.maryland.gov/
- https://www.maryland.gov/services/public-safety
- https://www.maryland.gov/visit-and-explore/explore-maryland
- https://www.maryland.gov/visit-and-explore/move-maryland
- https://www.maryland.gov/your-government/elections-and-voting
- *...and 45 more page(s)*

---

> 💡 **Pro Tip**: These patterns likely come from shared components or templates in your codebase. Fix them in the component/template source, and the fix will propagate to all affected pages.

## 🧭 Pattern and Container Inventory

**59 unique patterns** across 49 page(s) and 550 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 7 pattern(s) with selectors, 0 mixed, 52 HTML-only, 0 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Footer | 1 | 50 | 49 |
| Document/page-level | 8 | 450 | 49 |
| Main content | 50 | 50 | 49 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Document/page-level (document) | meta-refresh | axe-core | 100 | 49 | A11Y-PAT-A67D0F9548D9 |
| Document/page-level (document) | element_attribute_deprecated | IBM Equal Access | 50 | 49 | A11Y-PAT-0B451C280E09 |
| Document/page-level (document) | missing-key-landmark | Semantica11y | 50 | 49 | A11Y-PAT-1E2169CD4AA1 |
| Document/page-level (document) | https://alfa.siteimprove.com/rules/sia-r96 | Siteimprove ALFA | 50 | 49 | A11Y-PAT-738C7E40F588 |
| Document/page-level (document) | element_attribute_deprecated | IBM Equal Access | 50 | 49 | A11Y-PAT-7E060C5A603F |
| Document/page-level (document) | element_attribute_deprecated | IBM Equal Access | 50 | 49 | A11Y-PAT-8CAD7DD5E295 |
| Footer (contentinfo) | aria-landmarks | Semantica11y | 50 | 49 | A11Y-PAT-C13AE4130D3E |
| Document/page-level (document) | element_attribute_deprecated | IBM Equal Access | 50 | 49 | A11Y-PAT-E2273332D0BB |
| Document/page-level (document) | https://alfa.siteimprove.com/rules/sia-r9 | Siteimprove ALFA | 50 | 49 | A11Y-PAT-EC28BF72BFF8 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-01840895CCFA |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-13C511C636AC |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-1A05D7406287 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-1D316D80A125 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-25429930A4C1 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-25B5BC8FCE67 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-2601FCDA0B8D |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-28A897EA679F |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-2AE3F8D524C5 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-2B5F6110B86D |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-2C2066F7B4F7 |

_Showing the first 20 of 59 patterns; see `patterns.csv` for all rows._

## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://www.maryland.gov/ | https://www.maryland.gov/ | OK | 200 | no | 21040 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-Vpq67FBfA4CfErUvWoCwtr' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/services/public-safety | https://www.maryland.gov/services/public-safety | OK | 200 | no | 30615 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-l1bKAebw8HDqvFQtDsr4af' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/visit-and-explore/explore-maryland | https://www.maryland.gov/visit-and-explore/explore-maryland | OK | 200 | no | 33247 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-6mMoU2nsdoXLC88ZtVt6NS' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/visit-and-explore/move-maryland | https://www.maryland.gov/visit-and-explore/move-maryland | OK | 200 | no | 36787 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-jm6yYNNauGTefDWr9RnfEN' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/your-government/elections-and-voting | https://www.maryland.gov/your-government/elections-and-voting | OK | 200 | no | 38019 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-iKvSKABG5NhhBS7OwWPQNz' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/your-government/federal-representatives | https://www.maryland.gov/your-government/federal-representatives | OK | 200 | no | 39547 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-PZUPxQXvrGvIqf25AbGmNF' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/your-government/public-records | https://www.maryland.gov/your-government/public-records | OK | 200 | no | 41330 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-YDfXhB82WFls2XHYvjJCOZ' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/your-government/state-agencies-and-departments | https://www.maryland.gov/your-government/state-agencies-and-departments | OK | 200 | no | 42947 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-xuLLVAtaJEKugg3CZTAXHr' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/your-government/state-government | https://www.maryland.gov/your-government/state-government | OK | 200 | no | 44539 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-5dbwksenXkOldArr261c1e' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/services/taxes | https://www.maryland.gov/services/taxes | OK | 200 | no | 43573 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-MfYl6bbEYvp750k3fXkuBf' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/your-government/government-documents | https://www.maryland.gov/your-government/government-documents | OK | 200 | no | 45019 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-E422uRp1YBlBflRdFvqlXk' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/benefits/financial-assistance | https://www.maryland.gov/benefits/financial-assistance | OK | 200 | no | 44829 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-tocRNn9Es3iZxSnFXGslZB' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/benefits/food-and-nutrition | https://www.maryland.gov/benefits/food-and-nutrition | OK | 200 | no | 43544 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-9n3ZSn2AnrBZBV7ihKzD7r' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/welcome-maryland | https://www.maryland.gov/ | OK | 200 | yes | 43869 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-qRK24TjmLsZW1Zroz1Ct10' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/benefits/families-and-children | https://www.maryland.gov/benefits/families-and-children | OK | 200 | no | 43984 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-eo3QMbSoKyXKaLhxuGrSmL' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/benefits/partners | https://www.maryland.gov/benefits/partners | OK | 200 | no | 45418 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-3bJsuYoGyAKPZb5fvDR7Qn' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/benefits/people-disabilities | https://www.maryland.gov/benefits/people-disabilities | OK | 200 | no | 44222 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-wQ5GRYXRTvGIh9VQm3qeIX' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/benefits/older-adults | https://www.maryland.gov/benefits/older-adults | OK | 200 | no | 42822 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-J9hGFhXcC0QoCkyZavnI0M' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/benefits | https://www.maryland.gov/benefits | OK | 200 | no | 45510 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-nBd2YDWGFBogKMMpKwRLHJ' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/benefits/veterans | https://www.maryland.gov/benefits/veterans | OK | 200 | no | 45205 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-VrzaatomSA1zB0S0BrPFNm' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/benefits/health-and-medical | https://www.maryland.gov/benefits/health-and-medical | OK | 200 | no | 44416 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-06IOKDFiW22NbualLDkGlX' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/benefits/housing-and-property | https://www.maryland.gov/benefits/housing-and-property | OK | 200 | no | 44917 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-qqvYg1P6HuKWIbUgfyT961' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/accessibility-policy | https://www.maryland.gov/accessibility-policy | OK | 200 | no | 46348 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-PevuuyY1XxdiTyCSxCHk9B' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/benefits/unemployment | https://www.maryland.gov/benefits/unemployment | OK | 200 | no | 43397 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-4w2n5tTfFTK8CRr8Di2ODt' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/privacy-and-security-policy | https://www.maryland.gov/privacy-and-security-policy | OK | 200 | no | 44480 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-V2ZeWOd6CAtNyhwGWgPYmJ' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/404 | https://www.maryland.gov/404 | OK | 200 | no | 43844 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-wmJ2acZbbwJ0DxIIel57nq' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/403 | https://www.maryland.gov/403 | OK | 200 | no | 43999 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-Z9Txf8e1TC5R0qIGa6xJHX' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/services/driving-and-transportation/boating | https://www.maryland.gov/services/driving-and-transportation/boating | OK | 200 | no | 42928 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-HVXurNGCy6qj5QEVqMdtZp' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/terms-use | https://www.maryland.gov/terms-use | OK | 200 | no | 44315 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-yrK5LFzHls32ER5YhiqbEB' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/benefits/families-and-children/resources-expecting-and-new-parents | https://www.maryland.gov/benefits/families-and-children/resources-expecting-and-new-parents | OK | 200 | no | 43796 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-1KyoDj6eZKme1blmAXxyYR' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/services/immigrant-services | https://www.maryland.gov/services/immigrant-services | OK | 200 | no | 44522 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-HIIVNZVmBcuhmX5EL1JXWv' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/services/driving-and-transportation/commuting | https://www.maryland.gov/services/driving-and-transportation/commuting | OK | 200 | no | 45353 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-ri8O0ahlz6C62gnhovXHgo' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/services | https://www.maryland.gov/services | OK | 200 | no | 42911 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-aGtghFmYP9mrdCG9i5YbWP' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles | https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles | OK | 200 | no | 44229 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-xhhZuT1PWbpRZdFPqh08sG' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/services/driving-and-transportation/public-transportation | https://www.maryland.gov/services/driving-and-transportation/public-transportation | OK | 200 | no | 43288 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-ToKmettWNYjJCTaFB2cjBp' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/services/taxes/individual-taxes | https://www.maryland.gov/services/taxes/individual-taxes | OK | 200 | no | 44605 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-jF7R1gjjmAVkmSxSrMHd2K' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/services/taxes/business-taxes | https://www.maryland.gov/services/taxes/business-taxes | OK | 200 | no | 42811 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-XhuPmeA3SsGyAXD4dyQuqQ' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/business-and-work | https://www.maryland.gov/business-and-work | OK | 200 | no | 43545 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-kShI5WfcMe2zGpj5uBMfpg' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent | https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent | OK | 200 | no | 43397 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-T6gjCNetyfBCcRbJxf5JoH' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/services/public-safety/emergency-preparedness | https://www.maryland.gov/services/public-safety/emergency-preparedness | OK | 200 | no | 43597 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-F6dAyhwGbRaOzHBtw4JFWc' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/services/public-safety/environment | https://www.maryland.gov/services/public-safety/environment | OK | 200 | no | 43372 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-YkI3TIPRf7ju8bvLFypQ37' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/visit-and-explore | https://www.maryland.gov/visit-and-explore | OK | 200 | no | 43532 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-Rin3aNWpLG7EowIgOSzDMC' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/services/public-safety/safety-and-crime-prevention | https://www.maryland.gov/services/public-safety/safety-and-crime-prevention | OK | 200 | no | 45464 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-xW7n4JW5TKNAdcF0dLEgWl' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/services/certificates-and-public-records | https://www.maryland.gov/services/certificates-and-public-records | OK | 200 | no | 43450 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-YChCCTvzlhepE7IMxogRzX' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/services/education | https://www.maryland.gov/services/education | OK | 200 | no | 44262 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-WAYizOO1Any6D6Yx32sdnc' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/your-government | https://www.maryland.gov/your-government | OK | 200 | no | 44038 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-807jK1bIIiQoAraMCSIgN7' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/services/recreational-permits-and-licenses | https://www.maryland.gov/services/recreational-permits-and-licenses | OK | 200 | no | 42643 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-rbv3H8qgfmqLJ33MgpvaRm' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/business-and-work/doing-business-maryland | https://www.maryland.gov/business-and-work/doing-business-maryland | OK | 200 | no | 43303 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-2FWp3rYRfbPzAjkZvsdT7H' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/business-and-work/doing-business-maryland-government | https://www.maryland.gov/business-and-work/doing-business-maryland-government | OK | 200 | no | 43143 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-Rxe0sIPOOGMrURDwSAetOS' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://www.maryland.gov/business-and-work/state-employees | https://www.maryland.gov/business-and-work/state-employees | OK | 200 | no | 44087 | 2 | 2 | 4 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-xmz6ZKc8emeqMWWebPwyNQ' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |

## Detailed Failure Information (ALFA)

### https://www.maryland.gov/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/services/public-safety

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/visit-and-explore/explore-maryland

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/visit-and-explore/move-maryland

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/your-government/elections-and-voting

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/your-government/federal-representatives

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/your-government/public-records

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/your-government/state-agencies-and-departments

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/your-government/state-government

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/services/taxes

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/your-government/government-documents

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/benefits/financial-assistance

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/benefits/food-and-nutrition

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/welcome-maryland

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/benefits/families-and-children

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/benefits/partners

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/benefits/people-disabilities

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/benefits/older-adults

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/benefits

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/benefits/veterans

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/benefits/health-and-medical

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/benefits/housing-and-property

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/accessibility-policy

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/benefits/unemployment

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/privacy-and-security-policy

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/404

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/403

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/services/driving-and-transportation/boating

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/terms-use

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/benefits/families-and-children/resources-expecting-and-new-parents

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/services/immigrant-services

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/services/driving-and-transportation/commuting

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/services

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/services/driving-and-transportation/public-transportation

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/services/taxes/individual-taxes

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/services/taxes/business-taxes

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/business-and-work

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/services/public-safety/emergency-preparedness

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/services/public-safety/environment

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/visit-and-explore

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/services/public-safety/safety-and-crime-prevention

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/services/certificates-and-public-records

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/services/education

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/your-government

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/services/recreational-permits-and-licenses

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/business-and-work/doing-business-maryland

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/business-and-work/doing-business-maryland-government

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.maryland.gov/business-and-work/state-employees

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

## Detailed Failure Information (axe)

### https://www.maryland.gov/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/services/public-safety

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/visit-and-explore/explore-maryland

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/visit-and-explore/move-maryland

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/your-government/elections-and-voting

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/your-government/federal-representatives

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/your-government/public-records

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/your-government/state-agencies-and-departments

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/your-government/state-government

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/services/taxes

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/your-government/government-documents

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/benefits/financial-assistance

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/benefits/food-and-nutrition

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/welcome-maryland

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/benefits/families-and-children

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/benefits/partners

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/benefits/people-disabilities

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/benefits/older-adults

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/benefits

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/benefits/veterans

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/benefits/health-and-medical

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/benefits/housing-and-property

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/accessibility-policy

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/benefits/unemployment

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/privacy-and-security-policy

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/404

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/403

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/services/driving-and-transportation/boating

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/terms-use

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/benefits/families-and-children/resources-expecting-and-new-parents

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/services/immigrant-services

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/services/driving-and-transportation/commuting

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/services

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/services/driving-and-transportation/public-transportation

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/services/taxes/individual-taxes

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/services/taxes/business-taxes

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/business-and-work

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/services/public-safety/emergency-preparedness

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/services/public-safety/environment

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/visit-and-explore

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/services/public-safety/safety-and-crime-prevention

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/services/certificates-and-public-records

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/services/education

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/your-government

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/services/recreational-permits-and-licenses

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/business-and-work/doing-business-maryland

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/business-and-work/doing-business-maryland-government

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.maryland.gov/business-and-work/state-employees

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`


## Accessibility assessment coverage

**Automated accessibility findings are evidence, not proof of conformance.** Automated rules evaluate specific conditions and do not establish that a WCAG success criterion is met.

- Catalogue: `wcag-spine-2.2-2026-11-26`
- Conformance target: WCAG 2.2, Level AA
- Criteria with a mapped automated rule: 48 of 86
- Criteria where a rule produced a result: 18 of 86
- Criteria with no mapped automated rule: 38 of 86
- Criteria with a manual procedure: 39 of 86
- Criteria with a recorded human assessment: 0 in this report

No human assessment records are stored in the scan artifacts. The downloadable HTML report contains guided manual procedures and an assessment workspace that stores records in your browser or in a JSON file you export. Manual testing may also have been performed elsewhere and is not recorded here.

Limitations of this scan's automation:

- Equal Access records rule identifiers only for failures, so a rule's execution is unknown unless it failed.
- AccessLint did not run in this scan: page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-Vpq67FBfA4CfErUvWoCwtr' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a no. Its mapped checks have no evidence here.
- Sa11y did not run in this scan: Sa11y bundle could not be loaded: page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-OolQYUKQ1x8Glcn8dklTmV' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-xKWGDa8HqlYF2eanZHLzq. Its mapped checks have no evidence here.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.
- Every accepted page was scanned.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 400
- Correlated issues (2+ engines, same resolved target): 49
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 49
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 51
- Related but distinct findings: 0
- Target disagreements: 1
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 197

### Observations per page and engine

| Page | alfa | axe | equalAccess |
|:---|---:---:|---:|---:|
| https://www.maryland.gov/ | 4 | 4 | 8 |
| https://www.maryland.gov/403 | 2 | 2 | 4 |
| https://www.maryland.gov/404 | 2 | 2 | 4 |
| https://www.maryland.gov/accessibility-policy | 2 | 2 | 4 |
| https://www.maryland.gov/benefits | 2 | 2 | 4 |
| https://www.maryland.gov/benefits/families-and-children | 2 | 2 | 4 |
| https://www.maryland.gov/benefits/families-and-children/resources-expecting-and-new-parents | 2 | 2 | 4 |
| https://www.maryland.gov/benefits/financial-assistance | 2 | 2 | 4 |
| https://www.maryland.gov/benefits/food-and-nutrition | 2 | 2 | 4 |
| https://www.maryland.gov/benefits/health-and-medical | 2 | 2 | 4 |
| https://www.maryland.gov/benefits/housing-and-property | 2 | 2 | 4 |
| https://www.maryland.gov/benefits/older-adults | 2 | 2 | 4 |
| https://www.maryland.gov/benefits/partners | 2 | 2 | 4 |
| https://www.maryland.gov/benefits/people-disabilities | 2 | 2 | 4 |
| https://www.maryland.gov/benefits/unemployment | 2 | 2 | 4 |
| https://www.maryland.gov/benefits/veterans | 2 | 2 | 4 |
| https://www.maryland.gov/business-and-work | 2 | 2 | 4 |
| https://www.maryland.gov/business-and-work/doing-business-maryland | 2 | 2 | 4 |
| https://www.maryland.gov/business-and-work/doing-business-maryland-government | 2 | 2 | 4 |
| https://www.maryland.gov/business-and-work/state-employees | 2 | 2 | 4 |
| https://www.maryland.gov/privacy-and-security-policy | 2 | 2 | 4 |
| https://www.maryland.gov/services | 2 | 2 | 4 |
| https://www.maryland.gov/services/certificates-and-public-records | 2 | 2 | 4 |
| https://www.maryland.gov/services/driving-and-transportation/boating | 2 | 2 | 4 |
| https://www.maryland.gov/services/driving-and-transportation/commuting | 2 | 2 | 4 |

### Correlated findings

#### ACT bc659a — https://www.maryland.gov/

- Target: `dom:v1:08864621bc40e1a6d06dcf9f5c0ced961b416a7176de171c7d4680c2d7bf4ed2:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/0/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/0/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/0/axe/failures/1` |

#### ACT bc659a — https://www.maryland.gov/403

- Target: `dom:v1:d079c529f7e098217738487b707585882ed43ee45d881ea6afaa4919903c2360:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/26/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/26/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/26/axe/failures/1` |

#### ACT bc659a — https://www.maryland.gov/404

- Target: `dom:v1:d3c43d4ef6453aa34bbada833edc5ba683cb7e32d85164cb55751037438bd765:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/25/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/25/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/25/axe/failures/1` |

#### ACT bc659a — https://www.maryland.gov/accessibility-policy

- Target: `dom:v1:9dbe1526d07b7354c7369b4eaf81a74c305a68127827a9b29df7f918f3aeab8d:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/22/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/22/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/22/axe/failures/1` |

#### ACT bc659a — https://www.maryland.gov/benefits/families-and-children/resources-expecting-and-new-parents

- Target: `dom:v1:9c28e3534f0ec7d39e47e3b8804655da3e4308401106d999a7c9cfbcd52634df:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/29/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/29/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/29/axe/failures/0` |

#### ACT bc659a — https://www.maryland.gov/benefits/families-and-children

- Target: `dom:v1:ccf98d4963cad4af0aae184db2aff5f54bb6e76261c92ca7a7ce3fed523a4452:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/14/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/14/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/14/axe/failures/0` |

#### ACT bc659a — https://www.maryland.gov/benefits/financial-assistance

- Target: `dom:v1:5f4e425c3b2c77fa67989682d97b28979141c1efb2aeed7eaf84bd751c3c91ef:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/11/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/11/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/11/alfa/failures/0` |

#### ACT bc659a — https://www.maryland.gov/benefits/food-and-nutrition

- Target: `dom:v1:a28db4e452de5c0147e86bfa1ce262df2048a932e781450908aed1eaafcc81ec:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/12/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/12/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/12/alfa/failures/0` |

#### ACT bc659a — https://www.maryland.gov/benefits/health-and-medical

- Target: `dom:v1:42553c8f966f058770b920d02fd198c2af8db3ad46492aa7d1c428a1decb461f:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/20/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/20/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/20/alfa/failures/0` |

#### ACT bc659a — https://www.maryland.gov/benefits/housing-and-property

- Target: `dom:v1:a2a0638ac8b1b7c86971ad24697398b5c1b69c4b1d810a3f1e58e9a77294e964:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/21/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/21/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/21/axe/failures/1` |

#### ACT bc659a — https://www.maryland.gov/benefits/older-adults

- Target: `dom:v1:def63abc99e0d7c3bf059febb0f36af11b31c1e29e4cfa6d5445a3cff7ff79cb:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/17/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/17/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/17/axe/failures/1` |

#### ACT bc659a — https://www.maryland.gov/benefits/partners

- Target: `dom:v1:aa402dc464256d75cd6e41183741f21051ac62a40ee09b06fbdf69e9d489dfd6:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/15/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/15/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/15/axe/failures/0` |

#### ACT bc659a — https://www.maryland.gov/benefits/people-disabilities

- Target: `dom:v1:2a3e82bfe76bb1f1d55ee5e26afb422f51699fa518ab0620a88037850dc80972:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/16/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/16/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/16/axe/failures/1` |

#### ACT bc659a — https://www.maryland.gov/benefits/unemployment

- Target: `dom:v1:5b0fc6e4cfe837082cfcb2280b50e5a039d4c1e4cdda67833e3247bcefcabeed:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/23/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/23/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/23/alfa/failures/0` |

#### ACT bc659a — https://www.maryland.gov/benefits/veterans

- Target: `dom:v1:1401371dcbb1649488225084b3ed57cfba6bac8657d7ba012a955e30f551eafd:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/19/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/19/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/19/axe/failures/0` |

#### ACT bc659a — https://www.maryland.gov/benefits

- Target: `dom:v1:c8872f0f040e27ca2ad91b1cfe87e2e80b79c81bea0a7f083a432e58d8b76300:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/18/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/18/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/18/alfa/failures/0` |

#### ACT bc659a — https://www.maryland.gov/business-and-work/doing-business-maryland-government

- Target: `dom:v1:f35cac710e38c579edc2c8ed52974cb51273b535ce02a4e1c9f44b818c1d863e:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/48/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/48/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/48/alfa/failures/0` |

#### ACT bc659a — https://www.maryland.gov/business-and-work/doing-business-maryland

- Target: `dom:v1:d3787c25aac5094786d6fe3bae905f4bef71711f28382c2ca869c458f2f7616d:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/47/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/47/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/47/axe/failures/1` |

#### ACT bc659a — https://www.maryland.gov/business-and-work/state-employees

- Target: `dom:v1:3d0e51e32530daaabb0528d1f8cf8ec5e52ac7ffe89ade0f9e6fa9d0937151f8:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/49/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/49/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/49/axe/failures/1` |

#### ACT bc659a — https://www.maryland.gov/business-and-work

- Target: `dom:v1:89f9aa5cad689c9d14493c643631144b700cf172baf54951d4f423fa0c057fbc:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/37/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/37/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/37/alfa/failures/0` |

#### ACT bc659a — https://www.maryland.gov/privacy-and-security-policy

- Target: `dom:v1:d5cd50d3e5f958b513287d01ca3b3a1956821d3268d2fa7095e4eee4319832e2:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/24/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/24/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/24/axe/failures/0` |

#### ACT bc659a — https://www.maryland.gov/services/certificates-and-public-records

- Target: `dom:v1:0bf057d33de2dcbc82bfd51e77c5e40870c0347fa660e22a8066908ad2c2fdea:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/43/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/43/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/43/axe/failures/0` |

#### ACT bc659a — https://www.maryland.gov/services/driving-and-transportation/boating

- Target: `dom:v1:799f003ebc3009b4b048e793614c826f33d2bed26c3daebd5292c8476e01c9a9:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/27/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/27/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/27/axe/failures/0` |

#### ACT bc659a — https://www.maryland.gov/services/driving-and-transportation/commuting

- Target: `dom:v1:aeef056f6c3f1170431d3e77c8da01c682a272052489541899099c3dd35ce261:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/31/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/31/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/31/alfa/failures/0` |

#### ACT bc659a — https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles

- Target: `dom:v1:f4950f986384cbe0f6927240adb77c827018cea951a22077c3062839e6d3c7b9:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/33/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/33/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/33/axe/failures/0` |

#### ACT bc659a — https://www.maryland.gov/services/driving-and-transportation/public-transportation

- Target: `dom:v1:5666f1b061dab0cf47dad6ae2eefd3ddae2fd41ef2a03d69920ed84dad2a4fa7:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/34/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/34/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/34/alfa/failures/0` |

#### ACT bc659a — https://www.maryland.gov/services/education

- Target: `dom:v1:50bae1aaf29579d363b6b6a0cbbf3e0a2ee3da6ef28270c29c58a05d03e5a545:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/44/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/44/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/44/alfa/failures/0` |

#### ACT bc659a — https://www.maryland.gov/services/immigrant-services

- Target: `dom:v1:3921c9c285e59bf67a9cdc82984aca57cd3d1f7bd2d0ed752afc15cbc91876b5:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/30/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/30/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/30/axe/failures/0` |

#### ACT bc659a — https://www.maryland.gov/services/public-safety/emergency-preparedness

- Target: `dom:v1:1c77a4ec6ddaa18e8826432d2bd906d47b920411d8caea4057218545c36fb0a7:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/39/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/39/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/39/axe/failures/0` |

#### ACT bc659a — https://www.maryland.gov/services/public-safety/environment

- Target: `dom:v1:c1e064929464e9390cf9c3a1a0dc92a8e544c9b4f51c5710977d3202deaa19f0:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/40/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/40/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/40/alfa/failures/0` |

#### ACT bc659a — https://www.maryland.gov/services/public-safety/safety-and-crime-prevention

- Target: `dom:v1:3f1066240a25c993afe5bec112af3a0af322aa82a56b1315a7f5db2142009349:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/42/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/42/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/42/alfa/failures/0` |

#### ACT bc659a — https://www.maryland.gov/services/public-safety

- Target: `dom:v1:6c24288fd5535f2513fb477f933b2b3a599597d9906c11e5d62b8a1900d86634:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/1/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/1/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/1/axe/failures/0` |

#### ACT bc659a — https://www.maryland.gov/services/recreational-permits-and-licenses

- Target: `dom:v1:f344022cc360e022e0f58989e19aa9cb2178e0c04bb292729d6eff61924a0610:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/46/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/46/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/46/alfa/failures/0` |

#### ACT bc659a — https://www.maryland.gov/services/taxes/business-taxes

- Target: `dom:v1:a1619720c9e48f2eff6d3655cb9ba17e93eb9391f866769bc5b36181aab4dd74:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/36/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/36/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/36/axe/failures/0` |

#### ACT bc659a — https://www.maryland.gov/services/taxes/individual-taxes

- Target: `dom:v1:a5c2d3f92aa9bdcadc01d026e15deba974a85e37e30027dae85c862220681478:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/35/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/35/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/35/axe/failures/1` |

#### ACT bc659a — https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent

- Target: `dom:v1:a853f7c48dfd63d6cba1d6ce5dd6af51843f72121b723f37fe98415c94b48c72:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/38/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/38/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/38/axe/failures/1` |

#### ACT bc659a — https://www.maryland.gov/services/taxes

- Target: `dom:v1:1bde42aa78b4bbe8ff4a07ed8987d784329a47018d43879a0fdd0307b86f5d16:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/9/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/9/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/9/alfa/failures/0` |

#### ACT bc659a — https://www.maryland.gov/services

- Target: `dom:v1:3af07d28c098980f47ce9de45de41675c6539df65e8cb1b685a9f5e32e14ae6e:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/32/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/32/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/32/alfa/failures/0` |

#### ACT bc659a — https://www.maryland.gov/terms-use

- Target: `dom:v1:faf05e980b0d13e35c824cd2920e4cf4e02bdbe2d6d934a408b282393d34db0e:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/28/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/28/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/28/axe/failures/1` |

#### ACT bc659a — https://www.maryland.gov/visit-and-explore/explore-maryland

- Target: `dom:v1:1d1c1eab3ee0dcb830a99b1f01cd07d71b1c6c4c49014d35b41baf7ec7c8e959:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/2/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/2/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/2/alfa/failures/0` |

#### ACT bc659a — https://www.maryland.gov/visit-and-explore/move-maryland

- Target: `dom:v1:ca8a08dae32cec7d84bfb90f7cc39073489e80a33c14654d15c7052c268be3b5:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/3/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/3/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/3/axe/failures/0` |

#### ACT bc659a — https://www.maryland.gov/visit-and-explore

- Target: `dom:v1:05b0840a69c7084b538347fe64dd0a35434deb4506f3f18138b910209b6c4dde:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/41/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/41/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/41/alfa/failures/0` |

#### ACT bc659a — https://www.maryland.gov/your-government/elections-and-voting

- Target: `dom:v1:fce1079cde359d557db05626d72e8c0c80cb3b24463da657329623712225348c:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/4/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/4/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/4/alfa/failures/0` |

#### ACT bc659a — https://www.maryland.gov/your-government/federal-representatives

- Target: `dom:v1:7263bef69a062bfda7c1ee05ae780214b807ab08834d0fc279b4f3a9e3141dd0:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/5/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/5/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/5/alfa/failures/0` |

#### ACT bc659a — https://www.maryland.gov/your-government/government-documents

- Target: `dom:v1:51c93f2eff6759a15dc9fb96ecfd10540a7baf895688d2bd0940ed60c1d29143:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/10/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/10/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/10/axe/failures/1` |

#### ACT bc659a — https://www.maryland.gov/your-government/public-records

- Target: `dom:v1:a286774686cf4d0bab38a366a523f3ef1b602ee14cef76a1746fa5ceff881da7:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/6/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/6/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/6/axe/failures/0` |

#### ACT bc659a — https://www.maryland.gov/your-government/state-agencies-and-departments

- Target: `dom:v1:17dd840b3002fa67efaad3a63d2aba623869145ef99ab2a99879c58968daae8b:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/7/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/7/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/7/axe/failures/1` |

#### ACT bc659a — https://www.maryland.gov/your-government/state-government

- Target: `dom:v1:1b15c479db884852e348c88a87fcf585a2c0450b1b28b4cab9da12d73688bff5:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/8/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/8/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/8/alfa/failures/0` |

#### ACT bc659a — https://www.maryland.gov/your-government

- Target: `dom:v1:22933357dfe8d226f5b6201fcef80308cce337dc0ca33030720c5280f729b431:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/45/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/45/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/45/alfa/failures/0` |

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT bisz58 — https://www.maryland.gov/your-government/public-records
  - Target: `dom:v1:a286774686cf4d0bab38a366a523f3ef1b602ee14cef76a1746fa5ceff881da7:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/benefits/housing-and-property
  - Target: `dom:v1:a2a0638ac8b1b7c86971ad24697398b5c1b69c4b1d810a3f1e58e9a77294e964:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/services/public-safety
  - Target: `dom:v1:6c24288fd5535f2513fb477f933b2b3a599597d9906c11e5d62b8a1900d86634:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/services/taxes/business-taxes
  - Target: `dom:v1:a1619720c9e48f2eff6d3655cb9ba17e93eb9391f866769bc5b36181aab4dd74:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/services/taxes/individual-taxes
  - Target: `dom:v1:a5c2d3f92aa9bdcadc01d026e15deba974a85e37e30027dae85c862220681478:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/benefits/financial-assistance
  - Target: `dom:v1:5f4e425c3b2c77fa67989682d97b28979141c1efb2aeed7eaf84bd751c3c91ef:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/services/immigrant-services
  - Target: `dom:v1:3921c9c285e59bf67a9cdc82984aca57cd3d1f7bd2d0ed752afc15cbc91876b5:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/benefits
  - Target: `dom:v1:c8872f0f040e27ca2ad91b1cfe87e2e80b79c81bea0a7f083a432e58d8b76300:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/terms-use
  - Target: `dom:v1:faf05e980b0d13e35c824cd2920e4cf4e02bdbe2d6d934a408b282393d34db0e:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/visit-and-explore
  - Target: `dom:v1:05b0840a69c7084b538347fe64dd0a35434deb4506f3f18138b910209b6c4dde:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles
  - Target: `dom:v1:f4950f986384cbe0f6927240adb77c827018cea951a22077c3062839e6d3c7b9:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/benefits/people-disabilities
  - Target: `dom:v1:2a3e82bfe76bb1f1d55ee5e26afb422f51699fa518ab0620a88037850dc80972:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/services/public-safety/environment
  - Target: `dom:v1:c1e064929464e9390cf9c3a1a0dc92a8e544c9b4f51c5710977d3202deaa19f0:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/your-government
  - Target: `dom:v1:22933357dfe8d226f5b6201fcef80308cce337dc0ca33030720c5280f729b431:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/benefits/partners
  - Target: `dom:v1:aa402dc464256d75cd6e41183741f21051ac62a40ee09b06fbdf69e9d489dfd6:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bc659a — https://www.maryland.gov/
  - Target: `dom:v1:59152275909cebaaf2a3ebf90d333933de475d43fbe9357c725148690dc1b323:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
- ACT bisz58 — https://www.maryland.gov/benefits/families-and-children/resources-expecting-and-new-parents
  - Target: `dom:v1:9c28e3534f0ec7d39e47e3b8804655da3e4308401106d999a7c9cfbcd52634df:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/your-government/federal-representatives
  - Target: `dom:v1:7263bef69a062bfda7c1ee05ae780214b807ab08834d0fc279b4f3a9e3141dd0:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent
  - Target: `dom:v1:a853f7c48dfd63d6cba1d6ce5dd6af51843f72121b723f37fe98415c94b48c72:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/your-government/state-agencies-and-departments
  - Target: `dom:v1:17dd840b3002fa67efaad3a63d2aba623869145ef99ab2a99879c58968daae8b:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/services/public-safety/safety-and-crime-prevention
  - Target: `dom:v1:3f1066240a25c993afe5bec112af3a0af322aa82a56b1315a7f5db2142009349:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/services/driving-and-transportation/boating
  - Target: `dom:v1:799f003ebc3009b4b048e793614c826f33d2bed26c3daebd5292c8476e01c9a9:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bc659a — https://www.maryland.gov/
  - Target: `dom:v1:59152275909cebaaf2a3ebf90d333933de475d43fbe9357c725148690dc1b323:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
- ACT bisz58 — https://www.maryland.gov/privacy-and-security-policy
  - Target: `dom:v1:d5cd50d3e5f958b513287d01ca3b3a1956821d3268d2fa7095e4eee4319832e2:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/services/driving-and-transportation/public-transportation
  - Target: `dom:v1:5666f1b061dab0cf47dad6ae2eefd3ddae2fd41ef2a03d69920ed84dad2a4fa7:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/services/education
  - Target: `dom:v1:50bae1aaf29579d363b6b6a0cbbf3e0a2ee3da6ef28270c29c58a05d03e5a545:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/
  - Target: `dom:v1:08864621bc40e1a6d06dcf9f5c0ced961b416a7176de171c7d4680c2d7bf4ed2:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/services/public-safety/emergency-preparedness
  - Target: `dom:v1:1c77a4ec6ddaa18e8826432d2bd906d47b920411d8caea4057218545c36fb0a7:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/business-and-work
  - Target: `dom:v1:89f9aa5cad689c9d14493c643631144b700cf172baf54951d4f423fa0c057fbc:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/403
  - Target: `dom:v1:d079c529f7e098217738487b707585882ed43ee45d881ea6afaa4919903c2360:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/benefits/older-adults
  - Target: `dom:v1:def63abc99e0d7c3bf059febb0f36af11b31c1e29e4cfa6d5445a3cff7ff79cb:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/business-and-work/doing-business-maryland-government
  - Target: `dom:v1:f35cac710e38c579edc2c8ed52974cb51273b535ce02a4e1c9f44b818c1d863e:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/accessibility-policy
  - Target: `dom:v1:9dbe1526d07b7354c7369b4eaf81a74c305a68127827a9b29df7f918f3aeab8d:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/business-and-work/doing-business-maryland
  - Target: `dom:v1:d3787c25aac5094786d6fe3bae905f4bef71711f28382c2ca869c458f2f7616d:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/404
  - Target: `dom:v1:d3c43d4ef6453aa34bbada833edc5ba683cb7e32d85164cb55751037438bd765:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/your-government/government-documents
  - Target: `dom:v1:51c93f2eff6759a15dc9fb96ecfd10540a7baf895688d2bd0940ed60c1d29143:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/your-government/state-government
  - Target: `dom:v1:1b15c479db884852e348c88a87fcf585a2c0450b1b28b4cab9da12d73688bff5:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/services/taxes
  - Target: `dom:v1:1bde42aa78b4bbe8ff4a07ed8987d784329a47018d43879a0fdd0307b86f5d16:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/benefits/veterans
  - Target: `dom:v1:1401371dcbb1649488225084b3ed57cfba6bac8657d7ba012a955e30f551eafd:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/benefits/food-and-nutrition
  - Target: `dom:v1:a28db4e452de5c0147e86bfa1ce262df2048a932e781450908aed1eaafcc81ec:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/services/driving-and-transportation/commuting
  - Target: `dom:v1:aeef056f6c3f1170431d3e77c8da01c682a272052489541899099c3dd35ce261:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/business-and-work/state-employees
  - Target: `dom:v1:3d0e51e32530daaabb0528d1f8cf8ec5e52ac7ffe89ade0f9e6fa9d0937151f8:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/benefits/health-and-medical
  - Target: `dom:v1:42553c8f966f058770b920d02fd198c2af8db3ad46492aa7d1c428a1decb461f:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/visit-and-explore/move-maryland
  - Target: `dom:v1:ca8a08dae32cec7d84bfb90f7cc39073489e80a33c14654d15c7052c268be3b5:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/your-government/elections-and-voting
  - Target: `dom:v1:fce1079cde359d557db05626d72e8c0c80cb3b24463da657329623712225348c:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/benefits/families-and-children
  - Target: `dom:v1:ccf98d4963cad4af0aae184db2aff5f54bb6e76261c92ca7a7ce3fed523a4452:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/services
  - Target: `dom:v1:3af07d28c098980f47ce9de45de41675c6539df65e8cb1b685a9f5e32e14ae6e:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/benefits/unemployment
  - Target: `dom:v1:5b0fc6e4cfe837082cfcb2280b50e5a039d4c1e4cdda67833e3247bcefcabeed:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/services/certificates-and-public-records
  - Target: `dom:v1:0bf057d33de2dcbc82bfd51e77c5e40870c0347fa660e22a8066908ad2c2fdea:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/services/recreational-permits-and-licenses
  - Target: `dom:v1:f344022cc360e022e0f58989e19aa9cb2178e0c04bb292729d6eff61924a0610:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.maryland.gov/visit-and-explore/explore-maryland
  - Target: `dom:v1:1d1c1eab3ee0dcb830a99b1f01cd07d71b1c6c4c49014d35b41baf7ec7c8e959:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| Equal Access | `element_attribute_deprecated` | 197 |

### Target disagreements

- act:bc659a on https://www.maryland.gov/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.

### Related but distinct

No target had two different failure mechanisms reported.

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)

- W3C ACT rule: [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa
- Silent but executed: equalAccess (not a pass)
- Findings: 150 across 50 resolved target(s)
- Coverage: multiple-engines-with-silence — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-refresh` (verified) | 100 |
| alfa | `sia-r9` (verified) | 50 |
| equalAccess | `meta_refresh_delay` (verified) | 0 |
| accesslint | `enough-time/meta-refresh` (verified) | 0 |
| sa11y | `META_REFRESH` (verified) | 0 |

### [bisz58](https://www.w3.org/WAI/standards-guidelines/act/rules/bisz58/)

- W3C ACT rule: [bisz58](https://www.w3.org/WAI/standards-guidelines/act/rules/bisz58/)
- Engines mapped: axe, alfa, accesslint, sa11y
- Engines reporting: axe, alfa
- Findings: 150 across 50 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-refresh` (verified), `meta-refresh-no-exceptions` (verified) | 100 |
| alfa | `sia-r96` (verified) | 50 |
| accesslint | `enough-time/meta-refresh-no-exception` (verified) | 0 |
| sa11y | `META_REFRESH` (verified) | 0 |
