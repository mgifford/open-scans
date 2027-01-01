# Scan Report: https://maryland.gov/

- Issue: https://github.com/mgifford/open-scans/issues/598
- Submitted by: mgifford
- Scanned at: 2027-01-01T06:51:22.297Z
- Engines requested: axe, AccessLint
- Engines executed: axe
- ⚠️ AccessLint did not run: page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-uq9Pn0ubJ9il0yT1tI6HH6' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a no
- Observed engine versions: axe 4.14.1
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 106
- Unique reported occurrences: 106
- Unique remediation opportunities: 1
- Reported potential failures: 106
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 0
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

- Scan duration: 50.9 minutes
- Total URLs submitted: 53
- Accepted public URLs: 53
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 **Dark mode:** 53 of 53 URLs (100%) support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 53 of 53 URLs (100%) support `prefers-reduced-motion: reduce`
  - 🔍 High contrast: None of the scanned URLs support `prefers-contrast: more`
  - 🖥️ Forced colors: None of the scanned URLs support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 0 passed, 0 failed, 0 cantTell, 0 inapplicable
- axe outcomes: 7526 passed, 106 failed, 0 cantTell, 6360 inapplicable
- Equal Access outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- AccessLint outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 warnings, 0 cantTell, 0 inapplicable
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 0 failed, 0 potential, 53 passed, 0 cantTell, 0 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 0 errors, 106 warnings, 53 suggestions, 0 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 106
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 0 (0 ACT-verified, 0 inferred)
- Single-engine findings: 106; target disagreements: 1
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **261 new unique issue(s)** detected for the first time in this scan
- ✅ **394 previously-tracked issue(s)** not detected in this scan (not necessarily resolved — see below)

### 🆕 New Issues

- **A11Y-b4ee32e7** `wcag:wcag221|light` (axe) — https://www.maryland.gov/
- **A11Y-2e60cf10** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/
- **A11Y-ea2ed76e** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/
- **A11Y-472dbea1** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/
- **A11Y-dcc26603** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/
- **A11Y-ba93c3db** `wcag:wcag221|light` (axe) — https://www.maryland.gov/accessibility-policy
- **A11Y-97f2d8d5** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/accessibility-policy
- **A11Y-030a07d8** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/accessibility-policy
- **A11Y-3db3bf24** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/accessibility-policy
- **A11Y-02e057d9** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/accessibility-policy
- **A11Y-98319018** `wcag:wcag221|light` (axe) — https://www.maryland.gov/services
- **A11Y-8dced802** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/services
- **A11Y-e01964a7** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services
- **A11Y-d431d46f** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services
- **A11Y-8c42405a** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/services
- **A11Y-443f87d8** `wcag:wcag221|light` (axe) — https://www.maryland.gov/business-and-work/service-and-volunteerism
- **A11Y-e5c58e7a** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/business-and-work/service-and-volunteerism
- **A11Y-52d570b9** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/service-and-volunteerism
- **A11Y-119967c1** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/service-and-volunteerism
- **A11Y-5b905b9e** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/business-and-work/service-and-volunteerism
- **A11Y-b74d60fd** `wcag:wcag221|light` (axe) — https://www.maryland.gov/services/certificates-and-public-records
- **A11Y-a157d503** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/services/certificates-and-public-records
- **A11Y-cc2578af** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/certificates-and-public-records
- **A11Y-98c97d02** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/certificates-and-public-records
- **A11Y-906c76c8** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/services/certificates-and-public-records
- **A11Y-1e46f8fd** `wcag:wcag221|light` (axe) — https://www.maryland.gov/services/driving-and-transportation
- **A11Y-f0e345fb** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/services/driving-and-transportation
- **A11Y-2813abf4** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation
- **A11Y-b13c3e85** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation
- **A11Y-4a3176e0** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation
- **A11Y-2d3faade** `wcag:wcag221|light` (axe) — https://www.maryland.gov/services/education
- **A11Y-8fe680d5** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/services/education
- **A11Y-ca215cea** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/education
- **A11Y-81912965** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/education
- **A11Y-374ea5f8** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/services/education
- **A11Y-66665ecc** `wcag:wcag221|light` (axe) — https://www.maryland.gov/services/public-safety
- **A11Y-5600f234** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/services/public-safety
- **A11Y-cfb4e699** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/public-safety
- **A11Y-1d28a8cb** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/public-safety
- **A11Y-fff84ac6** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/services/public-safety
- **A11Y-c20ac257** `wcag:wcag221|light` (axe) — https://www.maryland.gov/services/recreational-permits-and-licenses
- **A11Y-f57e1d1c** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/services/recreational-permits-and-licenses
- **A11Y-ab18c07b** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/recreational-permits-and-licenses
- **A11Y-71bfc35d** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/recreational-permits-and-licenses
- **A11Y-fc54fc13** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/services/recreational-permits-and-licenses
- **A11Y-4cefe14e** `wcag:wcag221|light` (axe) — https://www.maryland.gov/services/taxes
- **A11Y-f21caada** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/services/taxes
- **A11Y-2dfb10f5** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/taxes
- **A11Y-973835a3** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/taxes
- **A11Y-c8e07ef2** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/services/taxes
- **A11Y-f8b32cc4** `wcag:wcag221|light` (axe) — https://www.maryland.gov/services/driving-and-transportation/boating
- **A11Y-21cb1a11** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/services/driving-and-transportation/boating
- **A11Y-e59df494** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation/boating
- **A11Y-2c574eb5** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation/boating
- **A11Y-ea88022f** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation/boating
- **A11Y-76bf6001** `wcag:wcag221|light` (axe) — https://www.maryland.gov/services/driving-and-transportation/commuting
- **A11Y-348c3472** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/services/driving-and-transportation/commuting
- **A11Y-ef324acf** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation/commuting
- **A11Y-deb67332** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation/commuting
- **A11Y-4e6d7875** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation/commuting
- **A11Y-7c036310** `wcag:wcag221|light` (axe) — https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles
- **A11Y-e0fbe704** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles
- **A11Y-cad704f5** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles
- **A11Y-4f880a21** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles
- **A11Y-4b97abae** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles
- **A11Y-0852a6b7** `wcag:wcag221|light` (axe) — https://www.maryland.gov/business-and-work/job-and-career-support
- **A11Y-a403d48f** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/business-and-work/job-and-career-support
- **A11Y-096473d0** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/job-and-career-support
- **A11Y-6512e6cb** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/job-and-career-support
- **A11Y-6b30ada8** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/business-and-work/job-and-career-support
- **A11Y-08151b07** `wcag:wcag221|light` (axe) — https://www.maryland.gov/403
- **A11Y-0669e60f** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/403
- **A11Y-fe1d7390** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/403
- **A11Y-2e2a53ee** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/403
- **A11Y-41fa89b8** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/403
- **A11Y-b6cf1aca** `wcag:wcag221|light` (axe) — https://www.maryland.gov/404
- **A11Y-52bb0309** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/404
- **A11Y-21db44d8** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/404
- **A11Y-5c2f2f3e** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/404
- **A11Y-12e837d1** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/404
- **A11Y-6214116e** `wcag:wcag221|light` (axe) — https://www.maryland.gov/benefits
- **A11Y-ecca2445** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/benefits
- **A11Y-f326d66c** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits
- **A11Y-8be4a597** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits
- **A11Y-7798ec53** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/benefits
- **A11Y-e6613735** `wcag:wcag221|light` (axe) — https://www.maryland.gov/business-and-work
- **A11Y-39238f9e** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/business-and-work
- **A11Y-54a70540** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work
- **A11Y-53d8b612** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work
- **A11Y-af807988** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/business-and-work
- **A11Y-05c4d909** `wcag:wcag221|light` (axe) — https://www.maryland.gov/privacy-and-security-policy
- **A11Y-17f4433e** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/privacy-and-security-policy
- **A11Y-5190c2d7** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/privacy-and-security-policy
- **A11Y-e7055d03** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/privacy-and-security-policy
- **A11Y-b33fc08b** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/privacy-and-security-policy
- **A11Y-0308e1d4** `wcag:wcag221|light` (axe) — https://www.maryland.gov/terms-use
- **A11Y-9f20e9b0** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/terms-use
- **A11Y-96316949** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/terms-use
- **A11Y-00b99248** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/terms-use
- **A11Y-6ef552ba** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/terms-use
- **A11Y-a80a6a47** `wcag:wcag221|light` (axe) — https://www.maryland.gov/visit-and-explore
- **A11Y-e3facdf7** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/visit-and-explore
- **A11Y-461fe0ff** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/visit-and-explore
- **A11Y-d6750909** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/visit-and-explore
- **A11Y-54f5287f** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/visit-and-explore
- **A11Y-6fb62f88** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/
- **A11Y-45b34b02** `wcag:wcag221|light` (axe) — https://www.maryland.gov/your-government
- **A11Y-220ea0b3** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/your-government
- **A11Y-0153d69e** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government
- **A11Y-07092d0a** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government
- **A11Y-3643b76a** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/your-government
- **A11Y-e9f5e102** `wcag:wcag221|light` (axe) — https://www.maryland.gov/benefits/families-and-children
- **A11Y-7744a8c9** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/benefits/families-and-children
- **A11Y-900e3921** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/families-and-children
- **A11Y-27b163e1** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/families-and-children
- **A11Y-4925fb2e** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/benefits/families-and-children
- **A11Y-bbf6df82** `wcag:wcag221|light` (axe) — https://www.maryland.gov/benefits/financial-assistance
- **A11Y-3eebca50** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/benefits/financial-assistance
- **A11Y-cee5cd59** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/financial-assistance
- **A11Y-1f6bb376** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/financial-assistance
- **A11Y-367b7b87** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/benefits/financial-assistance
- **A11Y-4cba3b3e** `wcag:wcag221|light` (axe) — https://www.maryland.gov/benefits/food-and-nutrition
- **A11Y-444fef03** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/benefits/food-and-nutrition
- **A11Y-177294d8** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/food-and-nutrition
- **A11Y-5c04f845** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/food-and-nutrition
- **A11Y-b9148208** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/benefits/food-and-nutrition
- **A11Y-9acfe527** `wcag:wcag221|light` (axe) — https://www.maryland.gov/benefits/health-and-medical
- **A11Y-358d8c23** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/benefits/health-and-medical
- **A11Y-7be97c1e** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/health-and-medical
- **A11Y-980fcc24** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/health-and-medical
- **A11Y-7369ee18** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/benefits/health-and-medical
- **A11Y-7fb8f1d0** `wcag:wcag221|light` (axe) — https://www.maryland.gov/benefits/housing-and-property
- **A11Y-6db096d3** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/benefits/housing-and-property
- **A11Y-76820fb8** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/housing-and-property
- **A11Y-712001b8** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/housing-and-property
- **A11Y-75232945** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/benefits/housing-and-property
- **A11Y-0eaeca18** `wcag:wcag221|light` (axe) — https://www.maryland.gov/benefits/older-adults
- **A11Y-d82837ed** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/benefits/older-adults
- **A11Y-f47b9c27** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/older-adults
- **A11Y-0aa33766** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/older-adults
- **A11Y-4906715f** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/benefits/older-adults
- **A11Y-d11ea1ff** `wcag:wcag221|light` (axe) — https://www.maryland.gov/benefits/partners
- **A11Y-ceed0781** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/benefits/partners
- **A11Y-a50f03d1** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/partners
- **A11Y-3a04b864** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/partners
- **A11Y-f156a863** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/benefits/partners
- **A11Y-39669a67** `wcag:wcag221|light` (axe) — https://www.maryland.gov/benefits/people-disabilities
- **A11Y-14b77f70** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/benefits/people-disabilities
- **A11Y-7876b42b** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/people-disabilities
- **A11Y-7aa299be** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/people-disabilities
- **A11Y-a81e658c** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/benefits/people-disabilities
- **A11Y-c803a597** `wcag:wcag221|light` (axe) — https://www.maryland.gov/benefits/unemployment
- **A11Y-59b92277** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/benefits/unemployment
- **A11Y-9d93163c** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/unemployment
- **A11Y-d3720c30** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/unemployment
- **A11Y-d75198f8** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/benefits/unemployment
- **A11Y-4c65a04a** `wcag:wcag221|light` (axe) — https://www.maryland.gov/business-and-work/doing-business-maryland
- **A11Y-aa1bbaa4** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/business-and-work/doing-business-maryland
- **A11Y-59af7842** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/doing-business-maryland
- **A11Y-7660d22d** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/doing-business-maryland
- **A11Y-e9502e70** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/business-and-work/doing-business-maryland
- **A11Y-ebf30063** `wcag:wcag221|light` (axe) — https://www.maryland.gov/business-and-work/doing-business-maryland-government
- **A11Y-90c7d436** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/business-and-work/doing-business-maryland-government
- **A11Y-b81c94fd** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/doing-business-maryland-government
- **A11Y-46af656f** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/doing-business-maryland-government
- **A11Y-ea5481d5** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/business-and-work/doing-business-maryland-government
- **A11Y-86d37d6a** `wcag:wcag221|light` (axe) — https://www.maryland.gov/business-and-work/professional-licenses-and-permits
- **A11Y-8ad4b6c5** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/business-and-work/professional-licenses-and-permits
- **A11Y-3bd35a88** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/professional-licenses-and-permits
- **A11Y-d87899a6** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/professional-licenses-and-permits
- **A11Y-173c624c** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/business-and-work/professional-licenses-and-permits
- **A11Y-e0312b3a** `wcag:wcag221|light` (axe) — https://www.maryland.gov/business-and-work/state-employees
- **A11Y-5131e132** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/business-and-work/state-employees
- **A11Y-68f129ac** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/state-employees
- **A11Y-4d76c3c9** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/state-employees
- **A11Y-145d86fd** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/business-and-work/state-employees
- **A11Y-df760d45** `wcag:wcag221|light` (axe) — https://www.maryland.gov/business-and-work/unemployment-employers-and-businesses
- **A11Y-0b568b97** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/business-and-work/unemployment-employers-and-businesses
- **A11Y-38f3458d** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/unemployment-employers-and-businesses
- **A11Y-7419cb77** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/business-and-work/unemployment-employers-and-businesses
- **A11Y-0baa66fc** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/business-and-work/unemployment-employers-and-businesses
- **A11Y-6100eb78** `wcag:wcag221|light` (axe) — https://www.maryland.gov/visit-and-explore/explore-maryland
- **A11Y-4aab669c** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/visit-and-explore/explore-maryland
- **A11Y-271329b5** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/visit-and-explore/explore-maryland
- **A11Y-27229650** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/visit-and-explore/explore-maryland
- **A11Y-01d02584** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/visit-and-explore/explore-maryland
- **A11Y-385376b8** `wcag:wcag221|light` (axe) — https://www.maryland.gov/visit-and-explore/move-maryland
- **A11Y-117a0810** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/visit-and-explore/move-maryland
- **A11Y-b52ad2f3** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/visit-and-explore/move-maryland
- **A11Y-5fc687f7** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/visit-and-explore/move-maryland
- **A11Y-59801a03** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/visit-and-explore/move-maryland
- **A11Y-c362d92c** `wcag:wcag221|light` (axe) — https://www.maryland.gov/your-government/elections-and-voting
- **A11Y-9c78246e** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/your-government/elections-and-voting
- **A11Y-c3cd767e** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/elections-and-voting
- **A11Y-73120e49** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/elections-and-voting
- **A11Y-ba39d7eb** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/your-government/elections-and-voting
- **A11Y-0e75261a** `wcag:wcag221|light` (axe) — https://www.maryland.gov/your-government/federal-representatives
- **A11Y-d54f74b3** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/your-government/federal-representatives
- **A11Y-fc1b0768** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/federal-representatives
- **A11Y-e4e27449** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/federal-representatives
- **A11Y-9685f7e5** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/your-government/federal-representatives
- **A11Y-b95fd808** `wcag:wcag221|light` (axe) — https://www.maryland.gov/your-government/government-documents
- **A11Y-a761da62** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/your-government/government-documents
- **A11Y-0eb72f8d** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/government-documents
- **A11Y-6d12b5ad** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/government-documents
- **A11Y-41cf474a** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/your-government/government-documents
- **A11Y-cac246ec** `wcag:wcag221|light` (axe) — https://www.maryland.gov/your-government/public-records
- **A11Y-bac5b3b9** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/your-government/public-records
- **A11Y-a65e4d0a** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/public-records
- **A11Y-5e164848** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/public-records
- **A11Y-b2fb9aff** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/your-government/public-records
- **A11Y-de064430** `wcag:wcag221|light` (axe) — https://www.maryland.gov/your-government/state-agencies-and-departments
- **A11Y-7c6593c2** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/your-government/state-agencies-and-departments
- **A11Y-9c18b24d** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/state-agencies-and-departments
- **A11Y-223a0bfe** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/state-agencies-and-departments
- **A11Y-41c29bef** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/your-government/state-agencies-and-departments
- **A11Y-06d10e0a** `wcag:wcag221|light` (axe) — https://www.maryland.gov/your-government/state-government
- **A11Y-44b144b4** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/your-government/state-government
- **A11Y-50ff24db** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/state-government
- **A11Y-3b57c7c3** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/your-government/state-government
- **A11Y-18e0fbd9** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/your-government/state-government
- **A11Y-545f9000** `wcag:wcag221|light` (axe) — https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent
- **A11Y-29956677** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent
- **A11Y-55730c6a** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent
- **A11Y-776fea0f** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent
- **A11Y-bf9ceb6b** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent
- **A11Y-79008fc5** `wcag:wcag221|light` (axe) — https://www.maryland.gov/services/public-safety/emergency-preparedness
- **A11Y-7094595f** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/services/public-safety/emergency-preparedness
- **A11Y-43a1ad75** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/public-safety/emergency-preparedness
- **A11Y-490bdae5** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/public-safety/emergency-preparedness
- **A11Y-3ab0c313** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/services/public-safety/emergency-preparedness
- **A11Y-92bf8ab6** `wcag:wcag221|light` (axe) — https://www.maryland.gov/services/public-safety/environment
- **A11Y-cd5cda9e** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/services/public-safety/environment
- **A11Y-ab903d1e** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/public-safety/environment
- **A11Y-f32632f8** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/public-safety/environment
- **A11Y-2a645382** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/services/public-safety/environment
- **A11Y-a7e6b5c6** `wcag:wcag221|light` (axe) — https://www.maryland.gov/services/taxes/individual-taxes
- **A11Y-e3899bdd** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/services/taxes/individual-taxes
- **A11Y-f5c2c67b** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/taxes/individual-taxes
- **A11Y-3354e442** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/taxes/individual-taxes
- **A11Y-2e761f73** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/services/taxes/individual-taxes
- **A11Y-6ba68929** `wcag:wcag221|light` (axe) — https://www.maryland.gov/benefits/veterans
- **A11Y-6c67f0fb** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/benefits/veterans
- **A11Y-79db4297** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/veterans
- **A11Y-48b7fbbe** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/benefits/veterans
- **A11Y-ef35eaf2** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/benefits/veterans
- **A11Y-5c04291f** `wcag:wcag221|light` (axe) — https://www.maryland.gov/services/driving-and-transportation/public-transportation
- **A11Y-c9518e7d** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/services/driving-and-transportation/public-transportation
- **A11Y-4d9bef5b** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation/public-transportation
- **A11Y-413f8757** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation/public-transportation
- **A11Y-1fdfe58e** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/services/driving-and-transportation/public-transportation
- **A11Y-86e162a1** `wcag:wcag221|light` (axe) — https://www.maryland.gov/services/public-safety/safety-and-crime-prevention
- **A11Y-2e69bd24** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/services/public-safety/safety-and-crime-prevention
- **A11Y-d977a884** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/public-safety/safety-and-crime-prevention
- **A11Y-cd8d98c0** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/public-safety/safety-and-crime-prevention
- **A11Y-68fd6ab6** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/services/public-safety/safety-and-crime-prevention
- **A11Y-318b9847** `wcag:wcag221|light` (axe) — https://www.maryland.gov/services/taxes/business-taxes
- **A11Y-f12aa0a1** `wcag:wcag221|dark` (axe) — https://www.maryland.gov/services/taxes/business-taxes
- **A11Y-83cd4e33** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/taxes/business-taxes
- **A11Y-c7737c94** `rule:aria-landmarks|light` (semantica11y) — https://www.maryland.gov/services/taxes/business-taxes
- **A11Y-88ad9d09** `rule:missing-key-landmark|light` (semantica11y) — https://www.maryland.gov/services/taxes/business-taxes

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

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | AccessLint Errors | Total Unique | Page Title |
|---|---:|---:|---:|---|
| [View Page](https://www.maryland.gov/) | 2 | 0 | **2** | Maryland.gov |
| [View Page](https://www.maryland.gov/accessibility-policy) | 2 | 0 | **2** | Statewide Accessibility Policy \| Maryland.gov |
| [View Page](https://www.maryland.gov/services) | 2 | 0 | **2** | Services \| Maryland.gov |
| [View Page](https://www.maryland.gov/business-and-work/service-and-volunteerism) | 2 | 0 | **2** | Service and Volunteerism \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/certificates-and-public-records) | 2 | 0 | **2** | Certificates and Public Records \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/driving-and-transportation) | 2 | 0 | **2** | Driving and Transportation \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/education) | 2 | 0 | **2** | Education \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/public-safety) | 2 | 0 | **2** | Public Safety \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/recreational-permits-and-licenses) | 2 | 0 | **2** | Recreational Permits and Licenses \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/taxes) | 2 | 0 | **2** | Taxes \| Maryland.gov |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

✅ No horizontal overflow detected at 320px width on any scanned page!

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://www.maryland.gov/) | 0 | 2 | 1 | - | Maryland.gov |
| [View Page](https://www.maryland.gov/accessibility-policy) | 0 | 2 | 1 | - | Statewide Accessibility Policy \| Maryland.gov |
| [View Page](https://www.maryland.gov/services) | 0 | 2 | 1 | - | Services \| Maryland.gov |
| [View Page](https://www.maryland.gov/business-and-work/service-and-volunteerism) | 0 | 2 | 1 | - | Service and Volunteerism \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/certificates-and-public-records) | 0 | 2 | 1 | - | Certificates and Public Records \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/driving-and-transportation) | 0 | 2 | 1 | - | Driving and Transportation \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/education) | 0 | 2 | 1 | - | Education \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/public-safety) | 0 | 2 | 1 | - | Public Safety \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/recreational-permits-and-licenses) | 0 | 2 | 1 | - | Recreational Permits and Licenses \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/taxes) | 0 | 2 | 1 | - | Taxes \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/driving-and-transportation/boating) | 0 | 2 | 1 | - | Boating \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/driving-and-transportation/commuting) | 0 | 2 | 1 | - | Commuting \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles) | 0 | 2 | 1 | - | Drivers and Motor Vehicles \| Maryland.gov |
| [View Page](https://www.maryland.gov/business-and-work/job-and-career-support) | 0 | 2 | 1 | - | Job and Career Support \| Maryland.gov |
| [View Page](https://www.maryland.gov/403) | 0 | 2 | 1 | - | We’re sorry, you don’t have permission to access this page. \| Maryland.gov |
| [View Page](https://www.maryland.gov/404) | 0 | 2 | 1 | - | Page not found \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits) | 0 | 2 | 1 | - | Benefits \| Maryland.gov |
| [View Page](https://www.maryland.gov/business-and-work) | 0 | 2 | 1 | - | Business and Work \| Maryland.gov |
| [View Page](https://www.maryland.gov/privacy-and-security-policy) | 0 | 2 | 1 | - | Privacy Notice \| Maryland.gov |
| [View Page](https://www.maryland.gov/terms-use) | 0 | 2 | 1 | - | Maryland.gov Acceptable Use &amp; Linking Policy \| Maryland.gov |
| [View Page](https://www.maryland.gov/visit-and-explore) | 0 | 2 | 1 | - | Visit and Explore \| Maryland.gov |
| [View Page](https://www.maryland.gov/) | 0 | 2 | 1 | - | Maryland.gov |
| [View Page](https://www.maryland.gov/your-government) | 0 | 2 | 1 | - | Your Government \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits/families-and-children) | 0 | 2 | 1 | - | Benefits for Families and Children \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits/financial-assistance) | 0 | 2 | 1 | - | Financial Assistance \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits/food-and-nutrition) | 0 | 2 | 1 | - | Food and Nutrition \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits/health-and-medical) | 0 | 2 | 1 | - | Health and Medical \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits/housing-and-property) | 0 | 2 | 1 | - | Housing and Property \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits/older-adults) | 0 | 2 | 1 | - | Benefits for Older Adults \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits/partners) | 0 | 2 | 1 | - | Benefits for Partners \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits/people-disabilities) | 0 | 2 | 1 | - | Benefits for People with Disabilities \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits/unemployment) | 0 | 2 | 1 | - | Unemployment \| Maryland.gov |
| [View Page](https://www.maryland.gov/business-and-work/doing-business-maryland) | 0 | 2 | 1 | - | Doing Business in Maryland \| Maryland.gov |
| [View Page](https://www.maryland.gov/business-and-work/doing-business-maryland-government) | 0 | 2 | 1 | - | Doing Business with Maryland Government \| Maryland.gov |
| [View Page](https://www.maryland.gov/business-and-work/professional-licenses-and-permits) | 0 | 2 | 1 | - | Professional Licenses and Permits \| Maryland.gov |
| [View Page](https://www.maryland.gov/business-and-work/state-employees) | 0 | 2 | 1 | - | For State Employees \| Maryland.gov |
| [View Page](https://www.maryland.gov/business-and-work/unemployment-employers-and-businesses) | 0 | 2 | 1 | - | Unemployment for Employers and Businesses \| Maryland.gov |
| [View Page](https://www.maryland.gov/visit-and-explore/explore-maryland) | 0 | 2 | 1 | - | Explore Maryland \| Maryland.gov |
| [View Page](https://www.maryland.gov/visit-and-explore/move-maryland) | 0 | 2 | 1 | - | Move to Maryland \| Maryland.gov |
| [View Page](https://www.maryland.gov/your-government/elections-and-voting) | 0 | 2 | 1 | - | Elections and Voting \| Maryland.gov |
| [View Page](https://www.maryland.gov/your-government/federal-representatives) | 0 | 2 | 1 | - | Federal Representatives \| Maryland.gov |
| [View Page](https://www.maryland.gov/your-government/government-documents) | 0 | 2 | 1 | - | Government Documents \| Maryland.gov |
| [View Page](https://www.maryland.gov/your-government/public-records) | 0 | 2 | 1 | - | Public Records \| Maryland.gov |
| [View Page](https://www.maryland.gov/your-government/state-agencies-and-departments) | 0 | 2 | 1 | - | State Agencies and Departments \| Maryland.gov |
| [View Page](https://www.maryland.gov/your-government/state-government) | 0 | 2 | 1 | - | State Government \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent) | 0 | 2 | 1 | - | Property Taxes and Ground Rent \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/public-safety/emergency-preparedness) | 0 | 2 | 1 | - | Emergency Preparedness \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/public-safety/environment) | 0 | 2 | 1 | - | Environment \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/taxes/individual-taxes) | 0 | 2 | 1 | - | Individual Taxes \| Maryland.gov |
| [View Page](https://www.maryland.gov/benefits/veterans) | 0 | 2 | 1 | - | Benefits for Veterans \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/driving-and-transportation/public-transportation) | 0 | 2 | 1 | - | Public Transportation \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/public-safety/safety-and-crime-prevention) | 0 | 2 | 1 | - | Safety and Crime Prevention \| Maryland.gov |
| [View Page](https://www.maryland.gov/services/taxes/business-taxes) | 0 | 2 | 1 | - | Business Taxes \| Maryland.gov |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

✅ No ALFA failed rules detected!

## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| meta-refresh | **53** of 53 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/meta-refresh) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

### 🎯 Top Patterns to Fix (Highest Impact)

#### Pattern 1: Affects 53 page(s) - 106 occurrence(s)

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
- https://maryland.gov/
- https://maryland.gov/accessibility-policy
- https://maryland.gov/services
- https://maryland.gov/business-and-work/service-and-volunteerism
- https://maryland.gov/services/certificates-and-public-records
- *...and 48 more page(s)*

---

> 💡 **Pro Tip**: These patterns likely come from shared components or templates in your codebase. Fix them in the component/template source, and the fix will propagate to all affected pages.

## 🧭 Pattern and Container Inventory

**56 unique patterns** across 52 page(s) and 265 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 1 pattern(s) with selectors, 0 mixed, 55 HTML-only, 0 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Footer | 1 | 53 | 52 |
| Document/page-level | 2 | 159 | 52 |
| Main content | 53 | 53 | 52 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Document/page-level (document) | meta-refresh | axe-core | 106 | 52 | A11Y-PAT-A67D0F9548D9 |
| Document/page-level (document) | missing-key-landmark | Semantica11y | 53 | 52 | A11Y-PAT-1E2169CD4AA1 |
| Footer (contentinfo) | aria-landmarks | Semantica11y | 53 | 52 | A11Y-PAT-C13AE4130D3E |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-0117FC286F2D |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-0CAEC781AFC6 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-0E95EA5BF69A |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-0EA0C135CF79 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-0F85247A0430 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-0F9664454290 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-0FA5F00A5B39 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-15AA3FA88549 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-1763166E984E |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-18118DD7CF98 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-1B9DB67D4FA8 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-1EA0B2E7E0C4 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-219A5151190C |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-21CEB5A75BAB |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-25199F934D33 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-27AEDCF9ED15 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-2B7431D6B706 |

_Showing the first 20 of 56 patterns; see `patterns.csv` for all rows._

## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://maryland.gov/ | https://www.maryland.gov/ | OK | 200 | yes | 13090 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/accessibility-policy | https://www.maryland.gov/accessibility-policy | OK | 200 | yes | 19008 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/services | https://www.maryland.gov/services | OK | 200 | yes | 23020 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/business-and-work/service-and-volunteerism | https://www.maryland.gov/business-and-work/service-and-volunteerism | OK | 200 | yes | 24547 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/services/certificates-and-public-records | https://www.maryland.gov/services/certificates-and-public-records | OK | 200 | yes | 25672 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/services/driving-and-transportation | https://www.maryland.gov/services/driving-and-transportation | OK | 200 | yes | 26461 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/services/education | https://www.maryland.gov/services/education | OK | 200 | yes | 28263 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/services/public-safety | https://www.maryland.gov/services/public-safety | OK | 200 | yes | 29209 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/services/recreational-permits-and-licenses | https://www.maryland.gov/services/recreational-permits-and-licenses | OK | 200 | yes | 29146 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/services/taxes | https://www.maryland.gov/services/taxes | OK | 200 | yes | 29713 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/services/driving-and-transportation/boating | https://www.maryland.gov/services/driving-and-transportation/boating | OK | 200 | yes | 29078 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/services/driving-and-transportation/commuting | https://www.maryland.gov/services/driving-and-transportation/commuting | OK | 200 | yes | 29703 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles | https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles | OK | 200 | yes | 29195 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/business-and-work/job-and-career-support | https://www.maryland.gov/business-and-work/job-and-career-support | OK | 200 | yes | 29375 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/403 | https://www.maryland.gov/403 | OK | 200 | yes | 29984 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/404 | https://www.maryland.gov/404 | OK | 200 | yes | 29287 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/benefits | https://www.maryland.gov/benefits | OK | 200 | yes | 28941 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/business-and-work | https://www.maryland.gov/business-and-work | OK | 200 | yes | 29209 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/privacy-and-security-policy | https://www.maryland.gov/privacy-and-security-policy | OK | 200 | yes | 28920 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/terms-use | https://www.maryland.gov/terms-use | OK | 200 | yes | 31305 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/visit-and-explore | https://www.maryland.gov/visit-and-explore | OK | 200 | yes | 28520 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/welcome-maryland | https://www.maryland.gov/ | OK | 200 | yes | 29680 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/your-government | https://www.maryland.gov/your-government | OK | 200 | yes | 29821 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/benefits/families-and-children | https://www.maryland.gov/benefits/families-and-children | OK | 200 | yes | 30125 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/benefits/financial-assistance | https://www.maryland.gov/benefits/financial-assistance | OK | 200 | yes | 30437 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/benefits/food-and-nutrition | https://www.maryland.gov/benefits/food-and-nutrition | OK | 200 | yes | 30488 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/benefits/health-and-medical | https://www.maryland.gov/benefits/health-and-medical | OK | 200 | yes | 29239 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/benefits/housing-and-property | https://www.maryland.gov/benefits/housing-and-property | OK | 200 | yes | 29084 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/benefits/older-adults | https://www.maryland.gov/benefits/older-adults | OK | 200 | yes | 30694 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/benefits/partners | https://www.maryland.gov/benefits/partners | OK | 200 | yes | 30006 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/benefits/people-disabilities | https://www.maryland.gov/benefits/people-disabilities | OK | 200 | yes | 30211 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/benefits/unemployment | https://www.maryland.gov/benefits/unemployment | OK | 200 | yes | 29166 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/business-and-work/doing-business-maryland | https://www.maryland.gov/business-and-work/doing-business-maryland | OK | 200 | yes | 31187 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/business-and-work/doing-business-maryland-government | https://www.maryland.gov/business-and-work/doing-business-maryland-government | OK | 200 | yes | 29742 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/business-and-work/professional-licenses-and-permits | https://www.maryland.gov/business-and-work/professional-licenses-and-permits | OK | 200 | yes | 29433 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/business-and-work/state-employees | https://www.maryland.gov/business-and-work/state-employees | OK | 200 | yes | 29002 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/business-and-work/unemployment-employers-and-businesses | https://www.maryland.gov/business-and-work/unemployment-employers-and-businesses | OK | 200 | yes | 29488 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/visit-and-explore/explore-maryland | https://www.maryland.gov/visit-and-explore/explore-maryland | OK | 200 | yes | 29477 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/visit-and-explore/move-maryland | https://www.maryland.gov/visit-and-explore/move-maryland | OK | 200 | yes | 29993 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/your-government/elections-and-voting | https://www.maryland.gov/your-government/elections-and-voting | OK | 200 | yes | 29620 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/your-government/federal-representatives | https://www.maryland.gov/your-government/federal-representatives | OK | 200 | yes | 29993 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/your-government/government-documents | https://www.maryland.gov/your-government/government-documents | OK | 200 | yes | 29615 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/your-government/public-records | https://www.maryland.gov/your-government/public-records | OK | 200 | yes | 29548 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/your-government/state-agencies-and-departments | https://www.maryland.gov/your-government/state-agencies-and-departments | OK | 200 | yes | 30867 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/your-government/state-government | https://www.maryland.gov/your-government/state-government | OK | 200 | yes | 29827 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/services/taxes/property-taxes-and-ground-rent | https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent | OK | 200 | yes | 29545 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/services/public-safety/emergency-preparedness | https://www.maryland.gov/services/public-safety/emergency-preparedness | OK | 200 | yes | 29231 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/services/public-safety/environment | https://www.maryland.gov/services/public-safety/environment | OK | 200 | yes | 30184 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/services/taxes/individual-taxes | https://www.maryland.gov/services/taxes/individual-taxes | OK | 200 | yes | 29343 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/benefits/veterans | https://www.maryland.gov/benefits/veterans | OK | 200 | yes | 29503 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/services/driving-and-transportation/public-transportation | https://www.maryland.gov/services/driving-and-transportation/public-transportation | OK | 200 | yes | 30354 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/services/public-safety/safety-and-crime-prevention | https://www.maryland.gov/services/public-safety/safety-and-crime-prevention | OK | 200 | yes | 29876 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://maryland.gov/services/taxes/business-taxes | https://www.maryland.gov/services/taxes/business-taxes | OK | 200 | yes | 29050 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |

## Detailed Failure Information (ALFA)

## Detailed Failure Information (axe)

### https://maryland.gov/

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

### https://maryland.gov/accessibility-policy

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

### https://maryland.gov/services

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

### https://maryland.gov/business-and-work/service-and-volunteerism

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

### https://maryland.gov/services/certificates-and-public-records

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

### https://maryland.gov/services/driving-and-transportation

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

### https://maryland.gov/services/education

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

### https://maryland.gov/services/public-safety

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

### https://maryland.gov/services/recreational-permits-and-licenses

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

### https://maryland.gov/services/taxes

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

### https://maryland.gov/services/driving-and-transportation/boating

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

### https://maryland.gov/services/driving-and-transportation/commuting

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

### https://maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles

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

### https://maryland.gov/business-and-work/job-and-career-support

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

### https://maryland.gov/403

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

### https://maryland.gov/404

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

### https://maryland.gov/benefits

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

### https://maryland.gov/business-and-work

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

### https://maryland.gov/privacy-and-security-policy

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

### https://maryland.gov/terms-use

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

### https://maryland.gov/visit-and-explore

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

### https://maryland.gov/welcome-maryland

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

### https://maryland.gov/your-government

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

### https://maryland.gov/benefits/families-and-children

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

### https://maryland.gov/benefits/financial-assistance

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

### https://maryland.gov/benefits/food-and-nutrition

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

### https://maryland.gov/benefits/health-and-medical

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

### https://maryland.gov/benefits/housing-and-property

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

### https://maryland.gov/benefits/older-adults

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

### https://maryland.gov/benefits/partners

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

### https://maryland.gov/benefits/people-disabilities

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

### https://maryland.gov/benefits/unemployment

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

### https://maryland.gov/business-and-work/doing-business-maryland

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

### https://maryland.gov/business-and-work/doing-business-maryland-government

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

### https://maryland.gov/business-and-work/professional-licenses-and-permits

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

### https://maryland.gov/business-and-work/state-employees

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

### https://maryland.gov/business-and-work/unemployment-employers-and-businesses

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

### https://maryland.gov/visit-and-explore/explore-maryland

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

### https://maryland.gov/visit-and-explore/move-maryland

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

### https://maryland.gov/your-government/elections-and-voting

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

### https://maryland.gov/your-government/federal-representatives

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

### https://maryland.gov/your-government/government-documents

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

### https://maryland.gov/your-government/public-records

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

### https://maryland.gov/your-government/state-agencies-and-departments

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

### https://maryland.gov/your-government/state-government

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

### https://maryland.gov/services/taxes/property-taxes-and-ground-rent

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

### https://maryland.gov/services/public-safety/emergency-preparedness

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

### https://maryland.gov/services/public-safety/environment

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

### https://maryland.gov/services/taxes/individual-taxes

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

### https://maryland.gov/benefits/veterans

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

### https://maryland.gov/services/driving-and-transportation/public-transportation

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

### https://maryland.gov/services/public-safety/safety-and-crime-prevention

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

### https://maryland.gov/services/taxes/business-taxes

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
- Criteria where a rule produced a result: 14 of 86
- Criteria with no mapped automated rule: 38 of 86
- Criteria with a manual procedure: 39 of 86
- Criteria with a recorded human assessment: 0 in this report

No human assessment records are stored in the scan artifacts. The downloadable HTML report contains guided manual procedures and an assessment workspace that stores records in your browser or in a JSON file you export. Manual testing may also have been performed elsewhere and is not recorded here.

Limitations of this scan's automation:

- AccessLint did not run in this scan: page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src 'nonce-uq9Pn0ubJ9il0yT1tI6HH6' 'unsafe-eval' https://challenges.cloudflare.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-BVuFNlUvEKHJ82N1G6b4yUbTodGLhiPw4yI4OeDh/gc='), or a no. Its mapped checks have no evidence here.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.
- Every accepted page was scanned.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 106
- Correlated issues (2+ engines, same resolved target): 0
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 0
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 106
- Related but distinct findings: 0
- Target disagreements: 1
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 0

### Observations per page and engine

| Page | axe |
|:---|---:---:|
| https://www.maryland.gov/ | 4 |
| https://www.maryland.gov/403 | 2 |
| https://www.maryland.gov/404 | 2 |
| https://www.maryland.gov/accessibility-policy | 2 |
| https://www.maryland.gov/benefits | 2 |
| https://www.maryland.gov/benefits/families-and-children | 2 |
| https://www.maryland.gov/benefits/financial-assistance | 2 |
| https://www.maryland.gov/benefits/food-and-nutrition | 2 |
| https://www.maryland.gov/benefits/health-and-medical | 2 |
| https://www.maryland.gov/benefits/housing-and-property | 2 |
| https://www.maryland.gov/benefits/older-adults | 2 |
| https://www.maryland.gov/benefits/partners | 2 |
| https://www.maryland.gov/benefits/people-disabilities | 2 |
| https://www.maryland.gov/benefits/unemployment | 2 |
| https://www.maryland.gov/benefits/veterans | 2 |
| https://www.maryland.gov/business-and-work | 2 |
| https://www.maryland.gov/business-and-work/doing-business-maryland | 2 |
| https://www.maryland.gov/business-and-work/doing-business-maryland-government | 2 |
| https://www.maryland.gov/business-and-work/job-and-career-support | 2 |
| https://www.maryland.gov/business-and-work/professional-licenses-and-permits | 2 |
| https://www.maryland.gov/business-and-work/service-and-volunteerism | 2 |
| https://www.maryland.gov/business-and-work/state-employees | 2 |
| https://www.maryland.gov/business-and-work/unemployment-employers-and-businesses | 2 |
| https://www.maryland.gov/privacy-and-security-policy | 2 |
| https://www.maryland.gov/services | 2 |

### Correlated findings

No two engines reported the same failure mechanism on the same resolved target in this scan.

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT bc659a — https://www.maryland.gov/services
  - Target: `dom:v1:0da7cd2aefe72f56abc85c4dd501c3f87523f5432b979090edbd63ca0447ef89:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/
  - Target: `dom:v1:6ec92e698ef76b2f72b5cbe764cf36de1bbe7dd005b48ae2e99b201e23ba99cf:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/your-government/elections-and-voting
  - Target: `dom:v1:a9d21e4fee962c98b4153f2f2af65fe5db8a5f83abfd686f501a82abe73b3afa:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/driving-and-transportation
  - Target: `dom:v1:451da3cf4bf846da91eb70a0e604e03b4666deeef1350713c95f6fc7d4a8feaf:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/business-and-work
  - Target: `dom:v1:60084656dae60fab791e7de148dd328a81044d102bd46a066187b8bc5110f538:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits/families-and-children
  - Target: `dom:v1:14c3a7b5c861c250b57bd9cf800011da46bca8fb8751bf38362f29af8c3058df:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/visit-and-explore
  - Target: `dom:v1:6436f2642fa64c000fb24ba0e198604715e152290c78356014d8a159fa45c664:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits/food-and-nutrition
  - Target: `dom:v1:619bd9482d3a9696d434b4a366410c35fa5d27b279d29e5244b595fd9164bbf1:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/business-and-work/doing-business-maryland
  - Target: `dom:v1:558c41b5c056664e9782766d739b4b57fdf11649685b47fa728174a810309d8d:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent
  - Target: `dom:v1:739fdc54949ecc70f91d395b104fa0545c3c0dfe561c3c1dc5366c6f111fd8e1:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/your-government/public-records
  - Target: `dom:v1:38ef6169a1eddd51fe15f85d9be7af6588eae1e983c92c6b594bf15737f24510:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/business-and-work/job-and-career-support
  - Target: `dom:v1:50f9fbbbf77c2d86df1e67512dfe796ee41ba37538137d3f5ec5a9e2eeefdfd2:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/driving-and-transportation/public-transportation
  - Target: `dom:v1:79fc675ef39d38be4eb795cad7378a145ff21c987bff9a621344317d46a16be1:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/accessibility-policy
  - Target: `dom:v1:1c94b3d2725c100cc628bcf88a7b66ba3c6cbaaad3b1cd5b6dfad26ecd58a6e4:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/visit-and-explore/explore-maryland
  - Target: `dom:v1:ce940932903cb8b089cfddfffa65479c45307a54581689f794b4194faf3071a8:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/driving-and-transportation/commuting
  - Target: `dom:v1:815ed17252743f1db3247bcd7c1b2994f6680daab1fb2f52ae27cc65c2d970be:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits/financial-assistance
  - Target: `dom:v1:ea58dac0b615afdb3f6f5b844649b359b80da9f84610183e377dc3b0b6a16066:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/driving-and-transportation/public-transportation
  - Target: `dom:v1:79fc675ef39d38be4eb795cad7378a145ff21c987bff9a621344317d46a16be1:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/visit-and-explore/explore-maryland
  - Target: `dom:v1:ce940932903cb8b089cfddfffa65479c45307a54581689f794b4194faf3071a8:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/taxes/business-taxes
  - Target: `dom:v1:7061d196ab1290a9231bb63b37511a94de5e8828ad9f57b3dc6f06a929a88bf6:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/business-and-work
  - Target: `dom:v1:60084656dae60fab791e7de148dd328a81044d102bd46a066187b8bc5110f538:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/your-government/government-documents
  - Target: `dom:v1:9c165fdb046ed4e442aab1edce8e4d22662eaf878ab664b5bf1f9826a4aeab24:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits/partners
  - Target: `dom:v1:22c7c5254ec7bcf4293e2408b86f5a9953690fa1259eb62d341c6217c70dca44:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/terms-use
  - Target: `dom:v1:4da23948eed0a985815988f26fefcdb0ed66a699d56881ac8bcc528e1fe15ffa:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/your-government
  - Target: `dom:v1:d855a9808bdc9fe5eac0c484c8bbddd63f406e18e25308d58840a4a6116b9821:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits
  - Target: `dom:v1:eee4a081dc0ae84c8cb0d09d2924f30727eb21ba52422302d1c28a91e416b2e7:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/driving-and-transportation/commuting
  - Target: `dom:v1:815ed17252743f1db3247bcd7c1b2994f6680daab1fb2f52ae27cc65c2d970be:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits/health-and-medical
  - Target: `dom:v1:fc7657d9ef6b72a448c34aba67f168991337737ba2816971b6af70979ef363a9:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/taxes/individual-taxes
  - Target: `dom:v1:2669569b7cb005d6525ab04a20f5f9fe24a4dee4c8e0a1d889335dcbb1b2cb99:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/education
  - Target: `dom:v1:33754bd9da2304b4d73eecabf32b5a1c870dbf0f6d01f87fa3401548629d55e1:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/visit-and-explore/move-maryland
  - Target: `dom:v1:21db771bb93056154b7a7b5317a48d803e1a1ff01051621e1ce8153266d6d3fb:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/taxes
  - Target: `dom:v1:a6e8f592ea2bf1e6a39a34e03b30802cf351b98eec55768cb8479bb02076f726:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/recreational-permits-and-licenses
  - Target: `dom:v1:c50431f436c277efdaa1bca74997e7ce88686d303e104ce9d966ac7b1d996fcb:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/recreational-permits-and-licenses
  - Target: `dom:v1:c50431f436c277efdaa1bca74997e7ce88686d303e104ce9d966ac7b1d996fcb:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/your-government/federal-representatives
  - Target: `dom:v1:82918ec17c6f414107e8a49e1cb248df39be61745fc812bc5ba7a710de27fd17:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits/housing-and-property
  - Target: `dom:v1:db470f4058b4c3fdcd06e72c70990e43fbcb44c41ddafb6482cd3deb1172b466:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits/food-and-nutrition
  - Target: `dom:v1:619bd9482d3a9696d434b4a366410c35fa5d27b279d29e5244b595fd9164bbf1:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/taxes/business-taxes
  - Target: `dom:v1:7061d196ab1290a9231bb63b37511a94de5e8828ad9f57b3dc6f06a929a88bf6:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/
  - Target: `dom:v1:6b03dd1ee25a294918ec5e4b724743441fefd81df8840de6c0c7dc82ab33bda7:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/your-government/state-government
  - Target: `dom:v1:7b94cee144b62798b185d159fe000d668e5303e9555b480025b0a8de9c65dc43:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/your-government/government-documents
  - Target: `dom:v1:9c165fdb046ed4e442aab1edce8e4d22662eaf878ab664b5bf1f9826a4aeab24:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/your-government/elections-and-voting
  - Target: `dom:v1:a9d21e4fee962c98b4153f2f2af65fe5db8a5f83abfd686f501a82abe73b3afa:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits/people-disabilities
  - Target: `dom:v1:ab44469ee2d6567995357ad4e10a83015530c4719f5228ae52ce4307f00b60dd:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/business-and-work/doing-business-maryland-government
  - Target: `dom:v1:b9cb1776dbf07adcd6866bd3a572b138f9a71d987d5ec70121da8ecc88c32870:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits/financial-assistance
  - Target: `dom:v1:ea58dac0b615afdb3f6f5b844649b359b80da9f84610183e377dc3b0b6a16066:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/business-and-work/doing-business-maryland-government
  - Target: `dom:v1:b9cb1776dbf07adcd6866bd3a572b138f9a71d987d5ec70121da8ecc88c32870:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/visit-and-explore
  - Target: `dom:v1:6436f2642fa64c000fb24ba0e198604715e152290c78356014d8a159fa45c664:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits/unemployment
  - Target: `dom:v1:ec9e842cb2108de1f9ea25c43b9446ea9116d5d2634715098c8bb30cf0da88f2:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits
  - Target: `dom:v1:eee4a081dc0ae84c8cb0d09d2924f30727eb21ba52422302d1c28a91e416b2e7:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/certificates-and-public-records
  - Target: `dom:v1:4895831487cdd9e88dd439867ad11b2f6470caffba6754202350e69d4b1da380:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/certificates-and-public-records
  - Target: `dom:v1:4895831487cdd9e88dd439867ad11b2f6470caffba6754202350e69d4b1da380:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/business-and-work/service-and-volunteerism
  - Target: `dom:v1:f1cf6b40d8acb8041b91bc6237bdbb4cddd75bd942d02e9368557c46a6676b05:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/taxes
  - Target: `dom:v1:a6e8f592ea2bf1e6a39a34e03b30802cf351b98eec55768cb8479bb02076f726:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/public-safety
  - Target: `dom:v1:e499df8413bb8336ed75ef9f85085645eaa0fed004f0a71cf8069f7047a3daee:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/
  - Target: `dom:v1:6b03dd1ee25a294918ec5e4b724743441fefd81df8840de6c0c7dc82ab33bda7:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/taxes/individual-taxes
  - Target: `dom:v1:2669569b7cb005d6525ab04a20f5f9fe24a4dee4c8e0a1d889335dcbb1b2cb99:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/business-and-work/state-employees
  - Target: `dom:v1:69e04b3c2474614c4fbdb5a65845393bf25e416efcfb717d657150a5500fccdf:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits/older-adults
  - Target: `dom:v1:ad8b688e249f0696e8543b9ad9728552f88177ee25bc5ff63ec75560ef835b10:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/public-safety/environment
  - Target: `dom:v1:b31e7c515122a5d5e4a1864974eeed49cac6d2336fd600b69065d13dcf0dcdec:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/business-and-work/service-and-volunteerism
  - Target: `dom:v1:f1cf6b40d8acb8041b91bc6237bdbb4cddd75bd942d02e9368557c46a6676b05:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/education
  - Target: `dom:v1:33754bd9da2304b4d73eecabf32b5a1c870dbf0f6d01f87fa3401548629d55e1:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/your-government/state-agencies-and-departments
  - Target: `dom:v1:ff13893de98eee19dbd0ee7d947b706920d1c26769bfb6f35af4c02bad89df2a:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles
  - Target: `dom:v1:14b9f7c6d6ab43fe535c023c22d394313fb0c882346e449cfbb79e5251cb671b:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/your-government/federal-representatives
  - Target: `dom:v1:82918ec17c6f414107e8a49e1cb248df39be61745fc812bc5ba7a710de27fd17:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/terms-use
  - Target: `dom:v1:4da23948eed0a985815988f26fefcdb0ed66a699d56881ac8bcc528e1fe15ffa:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/404
  - Target: `dom:v1:2635ce93570dd1129837230d90d3a94d063b47351ca49100042fbc0c12e256ad:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/your-government/state-government
  - Target: `dom:v1:7b94cee144b62798b185d159fe000d668e5303e9555b480025b0a8de9c65dc43:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/business-and-work/doing-business-maryland
  - Target: `dom:v1:558c41b5c056664e9782766d739b4b57fdf11649685b47fa728174a810309d8d:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/business-and-work/unemployment-employers-and-businesses
  - Target: `dom:v1:4dabcb46685b7206d58fac77139d47718742b19b855e9a4379ab2719682d8e0d:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/public-safety/safety-and-crime-prevention
  - Target: `dom:v1:efba76fd346d7d8342b768418cea060b9727171ecadc5ecf1b203dd560d8eb02:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/driving-and-transportation
  - Target: `dom:v1:451da3cf4bf846da91eb70a0e604e03b4666deeef1350713c95f6fc7d4a8feaf:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services
  - Target: `dom:v1:0da7cd2aefe72f56abc85c4dd501c3f87523f5432b979090edbd63ca0447ef89:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/public-safety/safety-and-crime-prevention
  - Target: `dom:v1:efba76fd346d7d8342b768418cea060b9727171ecadc5ecf1b203dd560d8eb02:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/
  - Target: `dom:v1:6ec92e698ef76b2f72b5cbe764cf36de1bbe7dd005b48ae2e99b201e23ba99cf:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/public-safety/emergency-preparedness
  - Target: `dom:v1:0a836db442336641c7e807a5931b1a996e7786eb3688e56707a5e147c8a0647e:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/visit-and-explore/move-maryland
  - Target: `dom:v1:21db771bb93056154b7a7b5317a48d803e1a1ff01051621e1ce8153266d6d3fb:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/business-and-work/state-employees
  - Target: `dom:v1:69e04b3c2474614c4fbdb5a65845393bf25e416efcfb717d657150a5500fccdf:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits/veterans
  - Target: `dom:v1:7ed6cc620380a16d15689fc9f0d96978eace94ec90531b86301bdf9faaaef9a2:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/your-government/public-records
  - Target: `dom:v1:38ef6169a1eddd51fe15f85d9be7af6588eae1e983c92c6b594bf15737f24510:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits/older-adults
  - Target: `dom:v1:ad8b688e249f0696e8543b9ad9728552f88177ee25bc5ff63ec75560ef835b10:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits/families-and-children
  - Target: `dom:v1:14c3a7b5c861c250b57bd9cf800011da46bca8fb8751bf38362f29af8c3058df:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/your-government/state-agencies-and-departments
  - Target: `dom:v1:ff13893de98eee19dbd0ee7d947b706920d1c26769bfb6f35af4c02bad89df2a:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/your-government
  - Target: `dom:v1:d855a9808bdc9fe5eac0c484c8bbddd63f406e18e25308d58840a4a6116b9821:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/driving-and-transportation/drivers-and-motor-vehicles
  - Target: `dom:v1:14b9f7c6d6ab43fe535c023c22d394313fb0c882346e449cfbb79e5251cb671b:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/accessibility-policy
  - Target: `dom:v1:1c94b3d2725c100cc628bcf88a7b66ba3c6cbaaad3b1cd5b6dfad26ecd58a6e4:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/business-and-work/professional-licenses-and-permits
  - Target: `dom:v1:275e4ca659942c6b35444c26c4c75505eb493a69f2e3f2448fd069caeced16c9:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/privacy-and-security-policy
  - Target: `dom:v1:96007f87533fbee04788e13ecf9e6f664b2623a8d201c181f25ad2041a0fd010:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits/health-and-medical
  - Target: `dom:v1:fc7657d9ef6b72a448c34aba67f168991337737ba2816971b6af70979ef363a9:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits/unemployment
  - Target: `dom:v1:ec9e842cb2108de1f9ea25c43b9446ea9116d5d2634715098c8bb30cf0da88f2:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/privacy-and-security-policy
  - Target: `dom:v1:96007f87533fbee04788e13ecf9e6f664b2623a8d201c181f25ad2041a0fd010:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/403
  - Target: `dom:v1:bc259c3625aff3056edbe5d021856b24e32824813102b47691ecb43fe0fc263b:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/business-and-work/unemployment-employers-and-businesses
  - Target: `dom:v1:4dabcb46685b7206d58fac77139d47718742b19b855e9a4379ab2719682d8e0d:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/public-safety/environment
  - Target: `dom:v1:b31e7c515122a5d5e4a1864974eeed49cac6d2336fd600b69065d13dcf0dcdec:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/403
  - Target: `dom:v1:bc259c3625aff3056edbe5d021856b24e32824813102b47691ecb43fe0fc263b:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits/housing-and-property
  - Target: `dom:v1:db470f4058b4c3fdcd06e72c70990e43fbcb44c41ddafb6482cd3deb1172b466:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits/veterans
  - Target: `dom:v1:7ed6cc620380a16d15689fc9f0d96978eace94ec90531b86301bdf9faaaef9a2:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/public-safety/emergency-preparedness
  - Target: `dom:v1:0a836db442336641c7e807a5931b1a996e7786eb3688e56707a5e147c8a0647e:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/404
  - Target: `dom:v1:2635ce93570dd1129837230d90d3a94d063b47351ca49100042fbc0c12e256ad:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/driving-and-transportation/boating
  - Target: `dom:v1:5057cfe92a42b2431ec15f9a224f274cb1d735f9aac2fe4624783b2cb22c8313:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/taxes/property-taxes-and-ground-rent
  - Target: `dom:v1:739fdc54949ecc70f91d395b104fa0545c3c0dfe561c3c1dc5366c6f111fd8e1:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/driving-and-transportation/boating
  - Target: `dom:v1:5057cfe92a42b2431ec15f9a224f274cb1d735f9aac2fe4624783b2cb22c8313:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/business-and-work/professional-licenses-and-permits
  - Target: `dom:v1:275e4ca659942c6b35444c26c4c75505eb493a69f2e3f2448fd069caeced16c9:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/business-and-work/job-and-career-support
  - Target: `dom:v1:50f9fbbbf77c2d86df1e67512dfe796ee41ba37538137d3f5ec5a9e2eeefdfd2:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/services/public-safety
  - Target: `dom:v1:e499df8413bb8336ed75ef9f85085645eaa0fed004f0a71cf8069f7047a3daee:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits/partners
  - Target: `dom:v1:22c7c5254ec7bcf4293e2408b86f5a9953690fa1259eb62d341c6217c70dca44:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
- ACT bc659a — https://www.maryland.gov/benefits/people-disabilities
  - Target: `dom:v1:ab44469ee2d6567995357ad4e10a83015530c4719f5228ae52ce4307f00b60dd:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)

### Target disagreements

- act:bc659a on https://www.maryland.gov/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.

### Related but distinct

No target had two different failure mechanisms reported.

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)

- W3C ACT rule: [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe
- Findings: 106 across 53 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-refresh` (verified) | 106 |
| alfa | `sia-r9` (verified) | 0 |
| equalAccess | `meta_refresh_delay` (verified) | 0 |
| accesslint | `enough-time/meta-refresh` (verified) | 0 |
| sa11y | `META_REFRESH` (verified) | 0 |

### [bisz58](https://www.w3.org/WAI/standards-guidelines/act/rules/bisz58/)

- W3C ACT rule: [bisz58](https://www.w3.org/WAI/standards-guidelines/act/rules/bisz58/)
- Engines mapped: axe, alfa, accesslint, sa11y
- Engines reporting: axe
- Findings: 106 across 53 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-refresh` (verified), `meta-refresh-no-exceptions` (verified) | 106 |
| alfa | `sia-r96` (verified) | 0 |
| accesslint | `enough-time/meta-refresh-no-exception` (verified) | 0 |
| sa11y | `META_REFRESH` (verified) | 0 |
