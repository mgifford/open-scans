# Scan Report: Complete audit - Report a Goose

- Issue: https://github.com/mgifford/open-scans/issues/401
- Submitted by: scheduled-scan
- Scanned at: 2026-12-19T06:52:02.654Z
- Engines requested: all supported engines
- Engines executed: axe, ALFA, Equal Access, AccessLint, Sa11y
- ⚠️ axe failed on 1 page(s): URL scan timeout exceeded
- ⚠️ ALFA failed on 1 page(s): URL scan timeout exceeded
- ⚠️ Equal Access failed on 1 page(s): URL scan timeout exceeded
- ⚠️ AccessLint failed on 1 page(s): URL scan timeout exceeded
- Observed engine versions: axe 4.14.0, ALFA 0.84.2, Equal Access 4.0.30, AccessLint 0.17.0, Sa11y 5.1.0
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 2673
- Unique reported occurrences: 2673
- Unique remediation opportunities: 35
- Reported potential failures: 2673
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 2538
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

- Scan duration: 33.2 minutes
- Total URLs submitted: 50
- Accepted public URLs: 50
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 **Dark mode:** 34 of 50 URLs (68%) support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 44 of 50 URLs (88%) support `prefers-reduced-motion: reduce`
  - 🔍 **High contrast:** 34 of 50 URLs (68%) support `prefers-contrast: more`
  - 🖥️ **Forced colors:** 49 of 50 URLs (98%) support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 51307 passed, 1637 failed, 19 cantTell, 2658 inapplicable
- axe outcomes: 52532 passed, 4 failed, 525 cantTell, 4400 inapplicable
- Equal Access outcomes: 76902 passed, 893 failed (892 unique, 1 duplicate), 689 cantTell, 0 inapplicable
- AccessLint outcomes: 7764 passed, 38 failed (38 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 13 passed, 101 failed (101 unique, 0 duplicate), 112 warnings, 0 cantTell, 0 inapplicable
- Native warnings (not counted as WCAG failures): LINK_IDENTICAL_NAME (98), IMAGE_DECORATIVE (5), QA_FAKE_LIST (3), LINK_FILE_EXT (2), CONTRAST_WARNING_GRAPHIC (1), LINK_NEW_TAB (1), QA_FAKE_HEADING (1), QA_UNDERLINE (1)
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 3 failed, 0 potential, 46 passed, 0 cantTell, 1 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 0 errors, 77 warnings, 5 suggestions, 1 not executed
- Repeated observations within one engine: 1 (never merged across engines)
- Raw engine observations retained: 2673
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 0 (0 ACT-verified, 0 inferred)
- Single-engine findings: 135; target disagreements: 49
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **1408 new unique issue(s)** detected for the first time in this scan
- ✅ **806 previously-tracked issue(s)** not detected in this scan (not necessarily resolved — see below)

### 🆕 New Issues

- **A11Y-de3ed4fb** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-9ac536c9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-5f58c709** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-d2bf0517** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-afbc7ae7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-b0fedf3b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-fb596650** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-2d04d922** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-165a934e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-dfabafb0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-025593a5** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-f90986c1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-ed721f22** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-f0ae7bdd** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-bbd1b265** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-7e5f057b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-024332bc** `rule:https://alfa.siteimprove.com/rules/sia-r78|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-8d76b148** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-2f0f94c0** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-49bf2138** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-67d53517** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-97f352ac** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-aa17d8ca** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-9dfd678f** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-91f63c15** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-ce1197ba** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-ad0c16a9** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-16ca6a0d** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-f02946b2** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-9f0bc064** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-c600b148** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-43947743** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-ec2d3659** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-8325c23d** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-f73f001b** `rule:aria-actions|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-2151015a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-1bf0f50f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-14d709ae** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-fb880a25** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-c0165a24** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-79ce4195** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-562e5ad1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-73061e30** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-f881168d** `rule:https://alfa.siteimprove.com/rules/sia-r68|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-70409a77** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-8c1f8937** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-c93b3826** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-f2a166ca** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-8a6502e9** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-b02d3e2d** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-35a77e3f** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-d367ca7e** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-d26b65eb** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-22e0479b** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-6f102c35** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-cc1a189c** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-6e6953a4** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-500c41a5** `rule:text_block_heading|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-687224ca** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-54ef2786** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-a4a8698e** `rule:aria_child_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-dcc4e2e5** `rule:element_tabbable_unobscured|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-51e3e6eb** `rule:element_tabbable_unobscured|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-11cd4019** `rule:element_tabbable_unobscured|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-61692a4b** `rule:element_tabbable_unobscured|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-6b9ee98b** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-44361a24** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-a0a10142** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/search/
- **A11Y-079b6936** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-98b92289** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-e0be3578** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-0b58c77c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-c77719eb** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-3a09a7c7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-4fb76323** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-b9063cdd** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-b76de00e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-8fa6f80a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-e2074203** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-e3fbf1c3** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-11ab1a77** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-b1c4f279** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-49af1dfb** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-3f6c3d6a** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-a0e339ef** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-22725c37** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-ce2c9fde** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-88ad0bdf** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-3437acda** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-baf2f3a6** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-188f9dc0** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-ab5a5af7** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-498a2e9e** `rule:form_submit_button_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-38de23c7** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-c071832d** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-978c4946** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-b1a8ab42** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/settings/
- **A11Y-2e7069a0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-f3d2324f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-9b405b30** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-66f94f34** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-d254e080** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-809de602** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-c4866aa1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-6c7e041f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-640fa099** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-6dfaf969** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-9c920195** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-7be6f86f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-f5a8ef02** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-073f34ce** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-3361150b** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-6db1e933** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-bef62e73** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-a7a00112** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-9ebf9a24** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-61d7379d** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-e62ae19b** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-8886453a** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-45d75bf4** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-cd125cfb** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-83ba77b5** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-47d36969** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-1c9d2962** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-86134566** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-29e59057** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/explore/
- **A11Y-db5d3585** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-d65ff383** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-f16686ba** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-0c860828** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-ed922724** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-b21104bf** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-00b8e890** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-6b8cbba0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-4b9d71f9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-3bbde504** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-dbe4cf86** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-d29bdc6f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-6cc672b4** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-094ae8af** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-ee19e31b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-ec733006** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-249158e0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-56231c15** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-aae26eb3** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-06bc3157** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-381edc30** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-dde8fb06** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-f9f7250b** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-dbd2e0d4** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-728683ec** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-43c74683** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-bf029fb9** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-1007ff3b** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-f4c2c174** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-e98fcfe1** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-fde0b1e0** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-23f47b63** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-6700427e** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-2e0652fb** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-b5cb26c6** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-7296b9a8** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/
- **A11Y-117f38b2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-55129d20** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-9fc94ba2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-3b497ebe** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-67bf16db** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-836dec2e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-52fc66bc** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-1bf1141e** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-b344560d** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-38196dec** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-f4d947ef** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-186ed6a0** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-b8d6eee1** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-c5e44079** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-58c53aa9** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-146d9a77** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-ee589373** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-e350e950** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-4c410a96** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-1b35aa16** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-f7938964** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-f2a73321** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-7c2c6851** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-9168e736** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-3503e247** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-5846a6c4** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-ffe42180** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-729d8bdf** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-f0d2772d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-f758e097** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-55808c90** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-035510d7** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-dcb69a85** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-6d39b433** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-4a315116** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-9c04bb6b** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-2b992fa6** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-9e71472b** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-c0d75d1b** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-59bc768c** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-e9fb9069** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-3c6337bb** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-722c0ea9** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-97be8493** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-12bfca4e** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/learn/
- **A11Y-2ab7d7a6** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-9249a36a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-7ade9f17** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-28a9052d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-c7f512a7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-61391f04** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-ae6658b1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-d5ca57d5** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-02fe6158** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-122fc014** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-c8586780** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-8bd71e45** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-5ba9d47b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-ffdd3b96** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-dea07c2d** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-8c212ba9** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-55d5c6f3** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-f8d4262f** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-b705c957** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-0bb3e202** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-82d3c7af** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-a4aef5ca** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-9ff6cd6c** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-8adabe26** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-e6371674** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-5f80bc94** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-d4afe318** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-329af283** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-972f8d38** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-332dd1f4** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-2fc2bca7** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-017e2352** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-6f264d28** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-10c0e18e** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-86311918** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-5e0fdf4a** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-a77161ec** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-e18216a0** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/results/
- **A11Y-ca67a0b1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-41b96605** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-3f1960d8** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-cf6e0e9a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-ccdf090e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-3732df3d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-4b50aeac** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-b3bac27b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-9927eeeb** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-ebc4e410** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-8a4c9777** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-1bc132a8** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-452d6ae2** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-d8e06347** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-f8d5429e** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-cc5e49b8** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-3be81e2f** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-8c3fedb7** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-9669e266** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-1c05474c** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-dbad6941** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-22967e55** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-164640e6** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-7beaef52** `rule:element_tabbable_unobscured|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-b7e08cab** `rule:element_tabbable_unobscured|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-61b33598** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-5eba35cc** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-4784dae7** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-855e8665** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-2bbe5416** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-4666857a** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-cc2f908f** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-fbafbca0** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-ce1b8c98** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/reference/
- **A11Y-bd92ac45** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-187bcb77** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-7b0257fb** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-a8461273** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-829ce8ba** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-277bfed6** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-ecb46597** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-b2fc5814** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-c8460e4f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-09cda809** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-3fb354a3** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-3a212abb** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-bddadf99** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-3ed84e08** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-0f934044** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-8319ed81** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-ee76428c** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-5d766d83** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-3e16caf2** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-07c2bfd0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-d804d316** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-ad172fdf** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-acca1275** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-cad3ecbb** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-4baaa6e5** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-89c4aaa1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-4f255e77** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-3fb17d1d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-bfb7b747** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-465b5319** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-a1e318b5** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-7287f5a3** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-299cf6af** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-6b557c9d** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-2798f870** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-257216ea** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-3c1d8a16** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-5f91fec2** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-bfefb96b** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-110a9bdb** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-63743389** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-b681b246** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-41c59188** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-cb519ca9** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-38be1f4f** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-faf1e919** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-21784f92** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-fda8fe2c** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-9c707acd** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-69973ed7** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-f99fc0f3** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-2594b7b1** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-e6cf80af** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-51aa84cd** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-0620a4af** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-cd194655** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-f7d41ee1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-87c4dd68** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-ed19b50e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-72d772f9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-298688d3** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-9656a9be** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-420c4c93** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-c2d3b04b** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-a51c980b** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-3bb53e29** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-988bef69** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-52bef486** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-33e6fea5** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-2e6a9fac** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-35b6a754** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-776ced79** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-9813c4a9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-b92cddc1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-57bb0088** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-6f34015c** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-2b6c1067** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-1c9a7199** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-01c35103** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-0f1b88b7** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-f1088308** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-16c45d0b** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-70ba5b61** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-072d05a8** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-0e5d5ea2** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-b30b81c3** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-0df1325a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-a4fa5bbf** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-888120ac** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-ba1a67b7** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-2625b455** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-ebc33111** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-f2ba71f0** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-a9502f8c** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-56e207be** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-0e3ec8e5** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-dcfce3bb** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-fecf1ebf** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-7735531a** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-5f4fab96** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-86e1a230** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-42bfb63c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-4321b385** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-6bf4c0b9** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-f5283c98** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-92669ec4** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-feaa3558** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-1da37528** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-1a7d55f5** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-66377230** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-e1f5ff4d** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-cf7ee203** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-d436b314** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-29dd64f4** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-e387f994** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-d5f3c854** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-e1359dd5** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-8a592232** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-98471ec4** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-280d22eb** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-e84a30db** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-018713fa** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-1e86fb78** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-b54f602c** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-6e9ca709** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-094bd27e** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-c000b33f** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-22cee8a8** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-fdb24d5b** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-37a7b12a** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-b85f1845** `rule:element_tabbable_unobscured|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-988c638c** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-4a9dd497** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-304b76f7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-00a00a72** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-a94d9591** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-f2f59472** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-04bff4ff** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-8418b06a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-5f3b543f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-6f2e3fa9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-76edf140** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-a5605436** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-cbdf25f2** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-f94760f5** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-a4f7e845** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-e35e8cfd** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-7638428e** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-4318b5e3** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-c9c36335** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-ec47d5aa** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-9ebf1c4e** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-3397ef51** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-5c068cee** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-fbab49c7** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-295fba5a** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-624b9bac** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-569061b3** `rule:element_tabbable_unobscured|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-c176e99d** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-b5222131** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-e86d6c52** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-6f0dca0f** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-daa8ec40** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
- **A11Y-bc285fa7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-6fc2b46e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-3262f41a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-f4393011** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-2ed502f9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-277f994f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-8b4b7e27** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-c09c03ec** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-7223aa59** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-20a7d60f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-ba598e0a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-fd63ac79** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-01e60049** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-f216537d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-e1ff57b6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-36b906b6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-395490c1** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-18db5ed0** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-afcd1045** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-bfb76f8c** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-8657da87** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-639fa17f** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-7ceee6da** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-41222f82** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-0ded4abb** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-6601a604** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-31cbdc82** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-674e0fc2** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-6892bc2e** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-287b9109** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-b32bec05** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-6e26b859** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-f09505fa** `rule:reflow-risk|light` (reflowRisk) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-30a21cee** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-49e2fef0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-4fd0bae6** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-1827404a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5a07a6df** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-be3d8eeb** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ed4f119d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a4522133** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-96068d15** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-90d2ae55** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-70aad687** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d5ee44f2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6e4e6c4c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6aeaea07** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ed2aea7c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ad1ae377** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-92617f5d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a6bb1924** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-cbb4a8b6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-13a09a82** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a886bfc5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f35499d4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-35685e70** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f369e622** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-08736da2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-66c232c9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f4f06efa** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-52150cd2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a4da89da** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-bde61cae** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-daa8742a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-4ed4686e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f262a1fc** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-22f8fc45** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d1a58d9c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-0d55ff43** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a958b843** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-640d1477** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-2b6c0f22** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b5988c90** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-48f4f3a5** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-4b1c2167** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f8823553** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6ababddc** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f199fc3a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-683a2e69** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ff79aa0b** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-66bb6718** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-61bddaff** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6c387d32** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-543899b0** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-802c2f42** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-1b5027d3** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-607ce0ad** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-1d9d20bd** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a8f493f4** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e7d16957** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-9ab0025e** `rule:element_tabbable_unobscured|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-4d145f4a** `rule:element_tabbable_unobscured|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b9f7dc97** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-02a657fa** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-517088b1** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b1505347** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6620ed01** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-69aaa97e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-d593a976** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-d30e3c44** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-7fb4bc83** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-c38af9ce** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-d494d685** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-92758dd2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-95fea68f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-30f2e807** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-d81d0fe8** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-d3b13ba0** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-d9289fd3** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-9c0c612d** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-7991b8aa** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-0b655c25** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-7044eae8** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-4050a3d4** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-e76c56eb** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-a374bf19** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-908cc623** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-be134f72** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-347131c3** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-6432b173** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-17522dcf** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-d599c30f** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-1adbb43a** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-aac6cc3a** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-74547739** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-cbd77c50** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-bef7adc8** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
- **A11Y-ced66eb4** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-7e5d32e7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-0e23aaab** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-48d958bb** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-a59b3c20** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-4c423fdd** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-066faed4** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-35a7bf48** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-c0fee4c9** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-2e21a1b6** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-3cdaf2dd** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-1b0bdf77** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-8b9eed7b** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-fcef68f4** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-060d72db** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-d4c9b242** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-cdb131aa** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-c45e9210** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-15cd3c09** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-5d59755f** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-fb12c3f0** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-2887dbe3** `rule:figure_label_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-755d6368** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-164728bc** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-7d290924** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-39732bf6** `rule:figure_label_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-51920f45** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-24d7504e** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-1b79dd5e** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-bcb45241** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-4829546c** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-ddfe5975** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-dd6c0988** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-dafad3ec** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-f804d855** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-7faee135** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-326b6f19** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-42fe7232** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-a77d8679** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-c465b332** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
- **A11Y-8e3411a0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-be7841b9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-a9f9d278** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-4b5e90f2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-3cb8a500** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-521485c3** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-74202b48** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-76e2b05d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-c334c62c** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-8e0e7f2f** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-6780825c** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-fc3c9f27** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-a51418c8** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-5ec71dd4** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-8637e358** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-e2311134** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-b027c03e** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-2d1bef83** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-e5d5343f** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-1d501df5** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-632c2a78** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-674d23b3** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-221f4176** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-8c3c690a** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-0e6a6959** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-31aa6def** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-9c416743** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-8e073dab** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-fbfcfbdd** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-ade8d61f** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
- **A11Y-431b7f24** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-3e151570** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-00b29873** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-73b3c536** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-687f0ae7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-b310598e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-5ab3bd71** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-4c3365b1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-049adbf2** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-879624f5** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-932fde6f** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-5e918f32** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-b031ea8f** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-c48e50c4** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-ddfd904f** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-705fe441** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-e8aec244** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-ecc0179c** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-55dd40b2** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-950f8c7e** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-61850876** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-a2e533c3** `rule:figure_label_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-daa97bb4** `rule:svg_graphics_labelled|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-cafab0e4** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-a1b09ae1** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-36c7eb59** `rule:figure_label_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-bd90a0c0** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-8f361133** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-d4973605** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-61b27e4a** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-9ae51137** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-cc324826** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-1cfee8ea** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-26320583** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-72afc929** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-35963be9** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-8ab0ec4d** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-bb37dce6** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-be0b3531** `rule:reflow-risk|light` (reflowRisk) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-120fc29a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-7a915ed3** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-54ee30aa** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-64881d09** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-59f4424b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-b479a67d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-5486e449** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-d4d74efc** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-99773787** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-f85cd1e4** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-1e7617c3** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-9fc96365** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-f19861a4** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-1e71001b** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-d0508f37** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-50c9b375** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-9316710d** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-44168e2e** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-bf51a1f3** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-ec756b55** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-095c48cd** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-93665840** `rule:figure_label_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-a6ac239e** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-5897e2b5** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-402286f3** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-54fc740a** `rule:figure_label_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-0d15a6a2** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-adb9519d** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-66ec93b8** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-ad966851** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-f917d37f** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-9cabd358** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-4574480b** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-25f0b2b4** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-57fec59c** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-32dff3a3** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-99997220** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-db973567** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-1c897bc6** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-25506b40** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-72d2aa32** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
- **A11Y-60cc7909** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-fdd52dee** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-2c74bee2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-5d859004** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-78812307** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-92380cbc** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-85e32c0f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-a8a23e11** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-f4d6432d** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-b2136dc0** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-a25b7bab** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-27e1f0b9** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-581c46ef** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-056295ba** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-ef8ef71d** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-19434ce7** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-42458783** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-2407a84c** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-86c41fb7** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-c5702476** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-d9c84a10** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-bf895ffc** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-a2a43430** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-9e9f3e7c** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
- **A11Y-91b0dee5** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-0dc19a29** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-0966b51e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-1f1b7cd0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-f1c3907f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-43371268** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-c6a1ff66** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-0d90837e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-064c8c7b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-f32bad14** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-03caf233** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-b656b0ae** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-8dfae63c** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-a44bc069** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-9db6c009** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-e140bcfd** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-66d412fd** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-db40e559** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-5eb3a3d1** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-96c74b21** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-068aca03** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-bb59211c** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-b58b93cb** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-21880b19** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-6d78cfd5** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-f34034a5** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-3960b29c** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-fa5475e8** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-bee3c43c** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-678671ad** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-cc3ac03f** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-fe4b888e** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/explore/species/
- **A11Y-0a4ed2c1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-6a621353** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-4d430e56** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-6c95dbfa** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-f45fe432** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-f03d7984** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-c82fec7f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-c0011e1f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-93416f57** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-7ea00de1** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-9992d7c5** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-a1f3afe9** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-d7319e33** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-56544c03** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-4bf0ec64** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-78ff625b** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-f670e9fd** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-b3148cdc** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-1b16fd7e** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-099219fe** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-d5eb9134** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-37b85ba3** `rule:figure_label_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-483b9bfe** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-91d20bfa** `rule:figure_label_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-0c78e77d** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-93dc7eb0** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-fbd7b8f8** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-c16c1e6a** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-60d276c3** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-76d232fd** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-4e69e7c1** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-6eae4695** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-fa450aff** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-14eb0bb0** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-8b808b7f** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-f22ea921** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
- **A11Y-05e237ed** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-910adbf1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-240980d1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-b91e6fc8** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-3ed12e1e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-62de485f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-08b8b573** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-96a34110** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-904bdc34** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-1ccccf58** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-bbaaceab** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-c98e1ed2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-c0ed4d70** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-91875d40** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-93482a7e** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-3c652d3d** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-83090eea** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-fad90849** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-c219ac90** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-daac8463** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-6181a9aa** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-5de40700** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-3ec17cf9** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-ec815013** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-07bb0587** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-52cd5ca4** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-160a014e** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-b086d676** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-7d2af010** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-f3959bf4** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-ac54fb8a** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-8a5f5b0d** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-cadd7f2a** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-e6308911** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-186f598f** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-73e287d3** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-153d2c74** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-27f19e76** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-0e906e8f** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-e07f54fa** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-a4697055** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-63d8b361** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-4b407f2c** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-f1516278** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-49403a00** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/map/
- **A11Y-1569f540** `rule:landmark-unique|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-8e1f1662** `rule:landmark-unique|dark` (axe) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-78f73233** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-5ce153d9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-b5605d8c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-681e35fc** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-531e7048** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-6c0878a5** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-ab5967b6** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-7d0bf154** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-fa7451bd** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-379cb848** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-5150a755** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-5790a60e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-86cde0b7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-f614e12c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-858d0690** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-e4290dca** `rule:https://alfa.siteimprove.com/rules/sia-r56|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-66b83989** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-c0e43b16** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-b1ee1a36** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-9aedc403** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-0a706ee7** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-9a237e89** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-0f7459c0** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-6d1de92a** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-a6e969ee** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-b98c6b8b** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-bc85b568** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-b62bdb16** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-5344533f** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-fd2d2a6b** `rule:figure_label_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-66d0e957** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-828b57e1** `rule:aria_landmark_name_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-abb69598** `rule:aria_region_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-d0330240** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-1380a310** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-4a8dbff6** `rule:aria_landmark_name_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-417442ea** `rule:aria_region_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-364580b8** `rule:figure_label_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-d4236479** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-51a1d592** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-591c2a69** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-7719687c** `rule:landmarks/landmark-unique|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-0eaf6c71** `rule:landmarks/landmark-unique|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-bd24057e** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-cdb03d89** `rule:landmarks/landmark-unique|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-615e9ee5** `rule:landmarks/landmark-unique|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-5b24efa7** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-b5253955** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-fdfb2942** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-9345443e** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-a6adf165** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-3b3fc6ce** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-2296248d** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-2fef0382** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-aa0189b1** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-6d745b26** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
- **A11Y-65dab3e6** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-857a6dba** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-5f16303b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-e4fd0cb2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-dff0f0ac** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-3757374a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-25d76c4a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-917e9cd0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-b31c3482** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-a82d485b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-6a0b46a2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-642a0220** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-8783f0d7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-d557d0a5** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-1be71700** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-80d8eb6a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-4a8e31e9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-028cc9c2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-e091a609** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-97fb1a2d** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-ea05eae3** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-d25ea91f** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-9389f95f** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-e6e0b7ff** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-458453d5** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-05aab314** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-a8ebf01f** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-f8a2706d** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-a6c960f0** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-f3b8a6e5** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-42f03df8** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-c149b891** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-6d47808b** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-cfd83e38** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-333bcea6** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-0a1326e1** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-467e4036** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-4b58688f** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-837a1792** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-6bcb6eca** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-74ea1c1c** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-d6c88156** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-827274fc** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-542f0bb4** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-788f92af** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-d23dadcd** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-f06eaa87** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-d0409e03** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-ac69bd43** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-f608446c** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-b2341371** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-e8cbe2c1** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-2779b2af** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-506e1f85** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-feb5bd03** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-e5be24dc** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-b14c5b0b** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-cedc7478** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
- **A11Y-ede853a1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-beabefa8** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-9afe0ba0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-d87903c5** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-a391615e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-6c7ad03a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-0edbd486** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-e33ba824** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-b3fb36c6** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-1a40cf3a** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-fd9459ef** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-7654974a** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-11d15ccc** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-4401ff36** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-cbf0d8cc** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-ad049704** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-44e1583c** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-11f85d3b** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-59b132b4** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-838d667c** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-380a74af** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-806a05a1** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-951e2c80** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-a8018c46** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-a9a58374** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
- **A11Y-fc58d814** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-a11e7a75** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-1df7f307** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-eff84245** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-910ab866** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-6082b35d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-1f87aa31** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-bcf1abd4** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-bb43c42e** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-9fa85ecf** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-75ce1203** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-37459d1a** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-a94fb0e3** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-f45e1f64** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-492d2d03** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-a30898e7** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-77dfc0fd** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-f12cbcf9** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-390aa1b6** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-bdd5b0ec** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-b91a6374** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-3a0dd825** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-272c63ca** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-d6cf64e4** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-b51ae83f** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-d4804e0c** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-d4a57761** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-da11f1b2** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
- **A11Y-73bda937** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-f45b735f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-94c7f8f1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-58c18e99** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-1aa44263** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-1f2de3a6** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-baa51edd** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-8056a1b1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-01816ec9** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-21c8b3f5** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-c78065ed** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-091fb624** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-e5bef633** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-da09b9ec** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-e1bab7ff** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-b3cf9deb** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-aae6744e** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-d9ad18fc** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-d33e6c12** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-3e6e4c03** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-a94683ca** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-5c6217da** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-2522ff14** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-72497ca9** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
- **A11Y-c82ab54c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-725ed72d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-1219319d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-4566ffd8** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-41f83915** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-645733e1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-e595341f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-fe19e8d2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-3b674e78** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-6c4ba720** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-ef0cad18** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-070ae88a** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-92dc89e7** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-8974ddf0** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-4a42800a** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-48bef382** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-d7676173** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-c8cc87a3** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-67958a8d** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-74097e73** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-38faaf9f** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-5d3dc42f** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-088b9e7b** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-aacf4554** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
- **A11Y-fa09a08e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-fa343c11** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-80f776a9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-f66c0452** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-ea35d374** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-aba5ce67** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-144296c0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-78ab2110** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-fa2fa76a** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-b374b48d** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-3ddb2f29** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-8e876c8f** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-be453d23** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-dd1850f8** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-f3f5ff9d** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-a60d74b1** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-d7041dcc** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-b7f19646** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-fbadf3d3** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-2f4d9768** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-41bd21c4** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-d15ac251** `rule:list_markup_review|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-fe74db1d** `rule:list_markup_review|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-2e48684f** `rule:list_markup_review|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-4dc20c2f** `rule:list_markup_review|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-8923a81c** `rule:list_markup_review|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-fe92779d** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-facc79d5** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-402b4c71** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
- **A11Y-3b5fc354** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-98a24aaf** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-86afe4f7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-881cdddf** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-02bfc62e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-5ce11734** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-b2399f27** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-49f2ff5b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-239f6100** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-428f7f8e** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-4689e8f0** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-48a11eb4** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-3bceac26** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-05e3bb9e** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-420f6e78** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-2a5e7fa7** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-442409c5** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-3f3bfd66** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-814643a1** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-78d568e9** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-126d70ba** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-59bc0821** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-1e90ed96** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-567c49cb** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
- **A11Y-38b76e52** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-27afba5d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-6bd49f34** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-4114f5f6** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-c9727fa4** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-5c04f454** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-0e8307bc** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-02dfaa9c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-7688a91b** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-15e4a2ef** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-1acdc002** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-75a8f4b3** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-63176539** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-2b35d193** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-aa2bd553** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-851a9169** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-a19d68c2** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-7010f90f** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-a84451b5** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-1792554a** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-884464f4** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-7ef9c486** `rule:element_tabbable_role_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-49fc53bd** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-c977d077** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-aca531e2** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-1788f81e** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-064af746** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-e2a935c3** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
- **A11Y-f3db07c3** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-bfd3a55b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-a2797bb4** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-20959c92** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-fbbc1ce6** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-c69c04ba** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-f7c62728** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-21cc2a8e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-eb1754b4** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-8fac6f3d** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-3be46740** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-303b0387** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-e99ed218** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-565978a2** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-a633d165** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-d3e9f56e** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-b6fa1769** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-4f0a2da7** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-e11c5a59** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-cb3211b3** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-bdeffe79** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-2e360c2a** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-566bcb77** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-a77a358c** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-4b2e53a3** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-1a928fbc** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
- **A11Y-3b14eb3f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-a551030f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-4e674f2a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-e664b9e4** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-638ffd88** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-c5088f16** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-74164894** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-176242f2** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-8222f761** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-b6e1b6e2** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-0c3fb186** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-0a1f59f2** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-921a7490** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-1421df2a** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-3cf591cb** `rule:form_submit_button_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-eb4cdecc** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-18705717** `rule:input_label_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-24273fd2** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-20c384f9** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-cdd21d2f** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-902f9e41** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-69671686** `rule:reflow-risk|light` (reflowRisk) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-a3d8dbc5** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
- **A11Y-db68c1ce** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
- **A11Y-15c1508f** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
- **A11Y-f5a0e201** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
- **A11Y-241aa9a1** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
- **A11Y-e3c5e8c1** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
- **A11Y-79555d1d** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
- **A11Y-683890a2** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
- **A11Y-6c4f74eb** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
- **A11Y-3ed8259d** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
- **A11Y-b0fad768** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
- **A11Y-f43e10f6** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
- **A11Y-e337d0aa** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
- **A11Y-911c1eff** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-360a0814** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-980ed45b** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-0522032c** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-9c5daf43** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-d2ee311c** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-200cccdd** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-8e26a3ea** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-a48d630a** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-909ab977** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-859529df** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-fb3b882f** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-50fe8272** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-8168f631** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-7e83ecc4** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-8ece2d27** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-6cf56199** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-82a145b9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-492ab0d6** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-f13fa502** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-3ccfc9d5** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-32045900** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-172c75ad** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-a0a00514** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-7437918f** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-c70804cd** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-db35c38a** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-0cc367a1** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-f8f3a001** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-ac677b79** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-db20d2d4** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-f061d1a2** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-514c85b7** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-aedafa9a** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-2d1c1d2c** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-6794e639** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-29a67cae** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-dd1a61cb** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-c8b945b1** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
- **A11Y-0fb1be63** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
- **A11Y-517cdd49** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
- **A11Y-ce33939e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
- **A11Y-5a1aa081** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
- **A11Y-5146e963** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
- **A11Y-9e3297ad** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
- **A11Y-2ffcd8f5** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
- **A11Y-752b5306** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
- **A11Y-6b20602d** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
- **A11Y-d54d9eae** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
- **A11Y-b2de254a** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
- **A11Y-cdb5f392** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
- **A11Y-c37e6c75** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
- **A11Y-a3e62339** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
- **A11Y-8cd2888b** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
- **A11Y-81fba205** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
- **A11Y-57b6e965** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
- **A11Y-43ca73ca** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
- **A11Y-74b8d587** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
- **A11Y-0faefbb5** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
- **A11Y-ce61d762** `rule:aria-landmarks|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
- **A11Y-24fe345e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-adffc5a4** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-beaece83** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-c60e4872** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-68c02ed3** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-c0e8f4ef** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-dab8ac3a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-ffa4c3a8** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-4c5c4879** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-f9f1e4b3** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-e5294a21** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-13e99694** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-320e5853** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-8cc85141** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-de82d135** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-703081bb** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-852b8ec9** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-96f94f34** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-be3d3bf9** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-2f2c839e** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-5201ef73** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-a38d8aec** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-79953c00** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-709c4f52** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-e4a97545** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-d6ab2bec** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
- **A11Y-411680d9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-f1a6e2d0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-5989638d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-580e9f07** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-87a112e8** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-e57caaac** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-03203b65** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-110e3fe7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-f13bc4f8** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-5b46fd3e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-7a6222c0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-d9ef7b0d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-fb2065f8** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-84f473a8** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-712c63fe** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-860931ac** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-cc2c0ac1** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-c56c5581** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-21f86acd** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-e5c7a61e** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-4572e335** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-e254e667** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-90cb1936** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-eabe4911** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-ac425923** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-7f1fab6a** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-54a7c4ba** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-fd72d0d6** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-6b0128e2** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
- **A11Y-a4f04883** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-fcfbfac9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-00f0280a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-a8762381** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-430d4d1b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-760510a3** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-4bd909ba** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-9e5304e6** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-de9ccdf1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-88fd7df0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-b7eb9709** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-08a968c1** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-45d91dcd** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-28a101c7** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-b47fab1f** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-f29b4254** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-3f3830af** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-214f13c8** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-adea5541** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-7be73596** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-489a573d** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-4c6bce3d** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-719b43cb** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-cc9a7e3f** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-6b18bf60** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-f4b7f4c3** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
- **A11Y-dad42d14** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-b82d6a48** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-9a809f36** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-2b206f07** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-dce951ac** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-9cc6ed1d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-17944e2d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-ea0e7d0f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-985c7efe** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-d2c6baf7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-cf634095** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-574eeedb** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-435a43b1** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-9a858d2f** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-e3fa8480** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-d12b0df0** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-a8460103** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-15383eb0** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-aca74bb8** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-63cfbfad** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-ef49d967** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-61db84e7** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-8e871934** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-103bfe60** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-3209741c** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-02689c39** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
- **A11Y-93d8a0d1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-f908be67** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-0585abd7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-eb265c30** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-23680e6b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-6496858b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-c0871e03** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-c3701cde** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-ed85096e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-d0e79927** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-289ab9c2** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-9ecb46e0** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-b920014c** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-9db0c73b** `rule:style_viewport_resizable|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-b1deb03f** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-01a941e4** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-96a1e4f4** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-9686fbc2** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-d568585d** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-2e81d221** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-c8bc205d** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-f69d9160** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-a4ffd6a2** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-9f81e9f3** `rule:distinguishable/color-contrast|dark` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-661878cf** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
- **A11Y-a1d33d23** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/

### ✅ Not Observed in This Scan

_Absence from this scan is not proof of resolution — the page may not have loaded, the rule may not have run, or the element may have moved. Retest and verify before closing the tracked issue._

- **A11Y-9ab69731** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-808d8a10** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-e78b0126** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-088f6197** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-f13ea322** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-17a98eed** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-e22b8fb5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-482089e3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-d002d068** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-488109c7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-3d84c68e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-203c7556** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-5103080c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-1faf4c3e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-91c1aea0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-d76dfc80** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-adcab9e2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-ec65bb3b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-d5be07a6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-502dea41** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-c063b260** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-ad252898** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-68dbd80b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-e0694faf** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-50201314** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-aec56b11** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-8e07520a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-766be117** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-f109f01e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-a7ac006d** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-726bd476** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-a26d999d** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-a7ce3c74** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-894638a8** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-21ec0014** `element_attribute_deprecated` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-29bab906** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-0c469c12** `aria_role_redundant` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-09c8e5ac** `text_quoted_correctly` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-e2a8bf79** `text_quoted_correctly` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-00a72cc7** `text_block_heading` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-460755a3** `text_sensory_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-532d097c** `aria-actions` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-e6c0e436** `missing-key-landmark` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/ — last seen 2026-12-13
- **A11Y-3d01bf95** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ — last seen 2026-12-13
- **A11Y-1a1175bf** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ — last seen 2026-12-13
- **A11Y-20ec4b5d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ — last seen 2026-12-13
- **A11Y-399d6bc0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ — last seen 2026-12-13
- **A11Y-f46d746e** `button-name` (axe) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/ — last seen 2026-12-13
- **A11Y-8091dce6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/ — last seen 2026-12-13
- **A11Y-306e0022** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/ — last seen 2026-12-13
- **A11Y-b5a3683a** `https://alfa.siteimprove.com/rules/sia-r12` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/ — last seen 2026-12-13
- **A11Y-7d4ed1ef** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/ — last seen 2026-12-13
- **A11Y-b88c1c13** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/ — last seen 2026-12-13
- **A11Y-2d0f8f43** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/ — last seen 2026-12-13
- **A11Y-139ffe73** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/ — last seen 2026-12-13
- **A11Y-f59200d8** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/ — last seen 2026-12-13
- **A11Y-008478c9** `labels-and-names/button-name` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/ — last seen 2026-12-13
- **A11Y-dde4760d** `BTN_EMPTY` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/ — last seen 2026-12-13
- **A11Y-90fb3f51** `native-label` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/ — last seen 2026-12-13
- **A11Y-7098ac5f** `button-name` (axe) — https://mgifford.github.io/record-a-goose-sighting/wombat/ — last seen 2026-12-13
- **A11Y-a9a11cee** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/ — last seen 2026-12-13
- **A11Y-329dcfbb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/ — last seen 2026-12-13
- **A11Y-c358c005** `https://alfa.siteimprove.com/rules/sia-r12` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/ — last seen 2026-12-13
- **A11Y-b52d8215** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/ — last seen 2026-12-13
- **A11Y-8c46747f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/ — last seen 2026-12-13
- **A11Y-2d86738f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/ — last seen 2026-12-13
- **A11Y-154ae942** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/ — last seen 2026-12-13
- **A11Y-45f51b25** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/ — last seen 2026-12-13
- **A11Y-4c11d20d** `labels-and-names/button-name` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/wombat/ — last seen 2026-12-13
- **A11Y-dd9084f7** `BTN_EMPTY` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/wombat/ — last seen 2026-12-13
- **A11Y-ba3153c7** `native-label` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/wombat/ — last seen 2026-12-13
- **A11Y-ead369a2** `aria-roles` (axe) — https://mgifford.github.io/record-a-goose-sighting/paca/ — last seen 2026-12-13
- **A11Y-1281df68** `https://alfa.siteimprove.com/rules/sia-r110` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/ — last seen 2026-12-13
- **A11Y-3054d1b7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/ — last seen 2026-12-13
- **A11Y-7d07f447** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/ — last seen 2026-12-13
- **A11Y-9a51896c** `https://alfa.siteimprove.com/rules/sia-r21` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/ — last seen 2026-12-13
- **A11Y-416499a5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/ — last seen 2026-12-13
- **A11Y-6c8f44b5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/ — last seen 2026-12-13
- **A11Y-d86dbc4c** `aria_role_allowed` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/ — last seen 2026-12-13
- **A11Y-744ffe36** `element_tabbable_unobscured` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/ — last seen 2026-12-13
- **A11Y-a53207ef** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/ — last seen 2026-12-13
- **A11Y-6e43311e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/ — last seen 2026-12-13
- **A11Y-d95eedb4** `element_tabbable_unobscured` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/ — last seen 2026-12-13
- **A11Y-424aa3fe** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-13
- **A11Y-bf813004** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-13
- **A11Y-db0e2db5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-13
- **A11Y-c4549a5d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-13
- **A11Y-2b358d23** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-13
- **A11Y-09bec429** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-13
- **A11Y-43556e4f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-13
- **A11Y-3f44aec1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-13
- **A11Y-ceebf8fa** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-13
- **A11Y-412d769f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/ — last seen 2026-12-13
- **A11Y-2508647c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/ — last seen 2026-12-13
- **A11Y-19b9be56** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/ — last seen 2026-12-13
- **A11Y-5023d074** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/ — last seen 2026-12-13
- **A11Y-ff0c60b6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/ — last seen 2026-12-13
- **A11Y-7a7cff04** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/ — last seen 2026-12-13
- **A11Y-5bf3bea6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/ — last seen 2026-12-13
- **A11Y-938b11d7** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/ — last seen 2026-12-13
- **A11Y-edfac2fa** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/ — last seen 2026-12-13
- **A11Y-466bc699** `aria-actions` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/ — last seen 2026-12-13
- **A11Y-a1954336** `aria-roles` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/ — last seen 2026-12-13
- **A11Y-30c06650** `https://alfa.siteimprove.com/rules/sia-r110` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/ — last seen 2026-12-13
- **A11Y-7aa96f17** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/ — last seen 2026-12-13
- **A11Y-ab20796f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/ — last seen 2026-12-13
- **A11Y-0b81e146** `https://alfa.siteimprove.com/rules/sia-r21` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/ — last seen 2026-12-13
- **A11Y-1078b5d8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/ — last seen 2026-12-13
- **A11Y-ffe5cc00** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/ — last seen 2026-12-13
- **A11Y-5ca88cec** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/ — last seen 2026-12-13
- **A11Y-bdb8335c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/ — last seen 2026-12-13
- **A11Y-19b1293c** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/ — last seen 2026-12-13
- **A11Y-ad0d1301** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/ — last seen 2026-12-13
- **A11Y-08d5a5ce** `aria_role_allowed` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/ — last seen 2026-12-13
- **A11Y-ff65ece8** `aria/aria-roles` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/ — last seen 2026-12-13
- **A11Y-3dd00019** `missing-role-action` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/ — last seen 2026-12-13
- **A11Y-bb924417** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/ — last seen 2026-12-13
- **A11Y-ec748427** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/ — last seen 2026-12-13
- **A11Y-3d73540c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/ — last seen 2026-12-13
- **A11Y-6fa053a5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/ — last seen 2026-12-13
- **A11Y-9f78412a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/ — last seen 2026-12-13
- **A11Y-22d52c29** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/ — last seen 2026-12-13
- **A11Y-8751494b** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/ — last seen 2026-12-13
- **A11Y-db4b4350** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/ — last seen 2026-12-13
- **A11Y-bed24278** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/ — last seen 2026-12-13
- **A11Y-b0e4efef** `input_label_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/ — last seen 2026-12-13
- **A11Y-55485d62** `button-name` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/ — last seen 2026-12-13
- **A11Y-53d3d347** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/ — last seen 2026-12-13
- **A11Y-46f91b95** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/ — last seen 2026-12-13
- **A11Y-37c73b7f** `https://alfa.siteimprove.com/rules/sia-r12` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/ — last seen 2026-12-13
- **A11Y-46a5ae53** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/ — last seen 2026-12-13
- **A11Y-c4a416d8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/ — last seen 2026-12-13
- **A11Y-c20659bc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/ — last seen 2026-12-13
- **A11Y-ef46ec81** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/ — last seen 2026-12-13
- **A11Y-40c29fda** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/ — last seen 2026-12-13
- **A11Y-db5019b7** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/ — last seen 2026-12-13
- **A11Y-aea960bb** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/ — last seen 2026-12-13
- **A11Y-8e844df0** `input_label_exists` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/ — last seen 2026-12-13
- **A11Y-3a09c98b** `labels-and-names/button-name` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/ — last seen 2026-12-13
- **A11Y-d2cddc07** `BTN_EMPTY` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/ — last seen 2026-12-13
- **A11Y-7c5468f4** `button-name` (axe) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial — last seen 2026-12-13
- **A11Y-6a0351e5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial — last seen 2026-12-13
- **A11Y-f19276f7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial — last seen 2026-12-13
- **A11Y-30968ad7** `https://alfa.siteimprove.com/rules/sia-r12` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial — last seen 2026-12-13
- **A11Y-b2257b12** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial — last seen 2026-12-13
- **A11Y-fc7e94f5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial — last seen 2026-12-13
- **A11Y-275f7e23** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial — last seen 2026-12-13
- **A11Y-99f4abd7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial — last seen 2026-12-13
- **A11Y-aba56929** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial — last seen 2026-12-13
- **A11Y-f212ea99** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial — last seen 2026-12-13
- **A11Y-09b0abe0** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial — last seen 2026-12-13
- **A11Y-3662bce8** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial — last seen 2026-12-13
- **A11Y-9043ca63** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial — last seen 2026-12-13
- **A11Y-a4a89ee0** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial — last seen 2026-12-13
- **A11Y-8aecdbee** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial — last seen 2026-12-13
- **A11Y-be88b251** `labels-and-names/button-name` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial — last seen 2026-12-13
- **A11Y-37846b78** `BTN_EMPTY` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial — last seen 2026-12-13
- **A11Y-03b6a344** `native-label` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial — last seen 2026-12-13
- **A11Y-faf1a07d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated — last seen 2026-12-13
- **A11Y-32d953a1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated — last seen 2026-12-13
- **A11Y-9d0d107d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated — last seen 2026-12-13
- **A11Y-ee5e9ebd** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated — last seen 2026-12-13
- **A11Y-6c012b62** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated — last seen 2026-12-13
- **A11Y-7cd8d454** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated — last seen 2026-12-13
- **A11Y-7024d821** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated — last seen 2026-12-13
- **A11Y-fff6cc44** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated — last seen 2026-12-13
- **A11Y-4283de52** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated — last seen 2026-12-13
- **A11Y-434f60e8** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated — last seen 2026-12-13
- **A11Y-ae710d80** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated — last seen 2026-12-13
- **A11Y-6371de89** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated — last seen 2026-12-13
- **A11Y-17007097** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated — last seen 2026-12-13
- **A11Y-d74004d1** `native-label` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated — last seen 2026-12-13
- **A11Y-56c1d2bc** `button-name` (axe) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial — last seen 2026-12-13
- **A11Y-0324c2e0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial — last seen 2026-12-13
- **A11Y-bacfe387** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial — last seen 2026-12-13
- **A11Y-c9eab9b4** `https://alfa.siteimprove.com/rules/sia-r12` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial — last seen 2026-12-13
- **A11Y-f66b7d08** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial — last seen 2026-12-13
- **A11Y-7c9b8928** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial — last seen 2026-12-13
- **A11Y-83e02c3a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial — last seen 2026-12-13
- **A11Y-144374dc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial — last seen 2026-12-13
- **A11Y-77236bb5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial — last seen 2026-12-13
- **A11Y-cbb86760** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial — last seen 2026-12-13
- **A11Y-046da160** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial — last seen 2026-12-13
- **A11Y-745004c1** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial — last seen 2026-12-13
- **A11Y-cb0fa6b2** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial — last seen 2026-12-13
- **A11Y-b41dd767** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial — last seen 2026-12-13
- **A11Y-61d0382d** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial — last seen 2026-12-13
- **A11Y-847f3285** `labels-and-names/button-name` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial — last seen 2026-12-13
- **A11Y-0f226d5a** `BTN_EMPTY` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial — last seen 2026-12-13
- **A11Y-d7382b77** `native-label` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial — last seen 2026-12-13
- **A11Y-49607e16** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated — last seen 2026-12-13
- **A11Y-3e2ab53f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated — last seen 2026-12-13
- **A11Y-31eed5ad** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated — last seen 2026-12-13
- **A11Y-756f5d7f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated — last seen 2026-12-13
- **A11Y-6956c8ae** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated — last seen 2026-12-13
- **A11Y-083ece76** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated — last seen 2026-12-13
- **A11Y-51315bd5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated — last seen 2026-12-13
- **A11Y-58de85ec** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated — last seen 2026-12-13
- **A11Y-6018a3a4** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated — last seen 2026-12-13
- **A11Y-f6d7cc2f** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated — last seen 2026-12-13
- **A11Y-4e38aa11** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated — last seen 2026-12-13
- **A11Y-45ba2e45** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated — last seen 2026-12-13
- **A11Y-10539aa1** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated — last seen 2026-12-13
- **A11Y-21a736f9** `native-label` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated — last seen 2026-12-13
- **A11Y-3657f0c3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open — last seen 2026-12-13
- **A11Y-1c7cf609** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open — last seen 2026-12-13
- **A11Y-03439ca6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open — last seen 2026-12-13
- **A11Y-93953314** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open — last seen 2026-12-13
- **A11Y-454fcfbb** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open — last seen 2026-12-13
- **A11Y-c829a90e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open — last seen 2026-12-13
- **A11Y-438185a9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open — last seen 2026-12-13
- **A11Y-9ff5c185** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open — last seen 2026-12-13
- **A11Y-647821dd** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open — last seen 2026-12-13
- **A11Y-7a3d64bc** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open — last seen 2026-12-13
- **A11Y-fec23d98** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open — last seen 2026-12-13
- **A11Y-543eae16** `aria-roles` (axe) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open — last seen 2026-12-13
- **A11Y-9fb65bbd** `https://alfa.siteimprove.com/rules/sia-r110` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open — last seen 2026-12-13
- **A11Y-e810ce44** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open — last seen 2026-12-13
- **A11Y-14979c3b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open — last seen 2026-12-13
- **A11Y-32298bcf** `https://alfa.siteimprove.com/rules/sia-r21` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open — last seen 2026-12-13
- **A11Y-0228ce19** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open — last seen 2026-12-13
- **A11Y-41fac739** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open — last seen 2026-12-13
- **A11Y-3d53ca30** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open — last seen 2026-12-13
- **A11Y-fcc37846** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open — last seen 2026-12-13
- **A11Y-224747e9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open — last seen 2026-12-13
- **A11Y-3345871c** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open — last seen 2026-12-13
- **A11Y-3cd98bab** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open — last seen 2026-12-13
- **A11Y-634a0824** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open — last seen 2026-12-13
- **A11Y-c3ad2021** `aria_role_allowed` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open — last seen 2026-12-13
- **A11Y-6d973d37** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed — last seen 2026-12-13
- **A11Y-070766af** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed — last seen 2026-12-13
- **A11Y-cd518a34** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed — last seen 2026-12-13
- **A11Y-a70d3efc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed — last seen 2026-12-13
- **A11Y-92dbf0e9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed — last seen 2026-12-13
- **A11Y-b13c9b5a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed — last seen 2026-12-13
- **A11Y-fb1c1045** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed — last seen 2026-12-13
- **A11Y-51571375** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed — last seen 2026-12-13
- **A11Y-25e6ea9c** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed — last seen 2026-12-13
- **A11Y-82a8a15a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/ — last seen 2026-12-13
- **A11Y-b2ab5738** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/ — last seen 2026-12-13
- **A11Y-8c119c0d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/ — last seen 2026-12-13
- **A11Y-75d01710** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/ — last seen 2026-12-13
- **A11Y-1e25fdf4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/ — last seen 2026-12-13
- **A11Y-e069a726** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/ — last seen 2026-12-13
- **A11Y-235aebc4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/ — last seen 2026-12-13
- **A11Y-501b8375** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/ — last seen 2026-12-13
- **A11Y-717ce144** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/ — last seen 2026-12-13
- **A11Y-eb5d4b56** `link-name` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/ — last seen 2026-12-13
- **A11Y-593e19bc** `https://alfa.siteimprove.com/rules/sia-r11` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/ — last seen 2026-12-13
- **A11Y-7de5cb6d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/ — last seen 2026-12-13
- **A11Y-b9dfa84a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/ — last seen 2026-12-13
- **A11Y-228a300d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/ — last seen 2026-12-13
- **A11Y-bb7d517f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/ — last seen 2026-12-13
- **A11Y-aa40cf86** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/ — last seen 2026-12-13
- **A11Y-7e7a750b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/ — last seen 2026-12-13
- **A11Y-55a66b89** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/ — last seen 2026-12-13
- **A11Y-89efcece** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/ — last seen 2026-12-13
- **A11Y-c701ae65** `a_text_purpose` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/ — last seen 2026-12-13
- **A11Y-0319a3eb** `navigable/link-name` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/ — last seen 2026-12-13
- **A11Y-a17dd2c8** `LINK_EMPTY` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/ — last seen 2026-12-13
- **A11Y-04371b31** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/ — last seen 2026-12-13
- **A11Y-c1e027a0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/ — last seen 2026-12-13
- **A11Y-301a3c27** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/ — last seen 2026-12-13
- **A11Y-a7af3165** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/ — last seen 2026-12-13
- **A11Y-7271c6af** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/ — last seen 2026-12-13
- **A11Y-d1985410** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/ — last seen 2026-12-13
- **A11Y-873323b9** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/ — last seen 2026-12-13
- **A11Y-b9073d31** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/ — last seen 2026-12-13
- **A11Y-0c375df3** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/ — last seen 2026-12-13
- **A11Y-a7055f3f** `label` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/ — last seen 2026-12-13
- **A11Y-9fd5f0bc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/ — last seen 2026-12-13
- **A11Y-28e06942** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/ — last seen 2026-12-13
- **A11Y-23ed5806** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/ — last seen 2026-12-13
- **A11Y-511633ab** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/ — last seen 2026-12-13
- **A11Y-da7f5aee** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/ — last seen 2026-12-13
- **A11Y-18c949cb** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/ — last seen 2026-12-13
- **A11Y-ebe945c4** `https://alfa.siteimprove.com/rules/sia-r8` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/ — last seen 2026-12-13
- **A11Y-8373d019** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/ — last seen 2026-12-13
- **A11Y-d834a0b8** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/ — last seen 2026-12-13
- **A11Y-3db2d697** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/ — last seen 2026-12-13
- **A11Y-f884bd9d** `input_label_exists` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/ — last seen 2026-12-13
- **A11Y-20b9a707** `labels-and-names/form-label` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/ — last seen 2026-12-13
- **A11Y-5870e4eb** `LABELS_NO_FOR_ATTRIBUTE` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/ — last seen 2026-12-13
- **A11Y-aad3622a** `missing-form-labels` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/ — last seen 2026-12-13
- **A11Y-a63e31f9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/ — last seen 2026-12-13
- **A11Y-e4446bf1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/ — last seen 2026-12-13
- **A11Y-c89dfc6e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/ — last seen 2026-12-13
- **A11Y-78cd107c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/ — last seen 2026-12-13
- **A11Y-15e1a4cd** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/ — last seen 2026-12-13
- **A11Y-b28849db** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/ — last seen 2026-12-13
- **A11Y-63ada234** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/ — last seen 2026-12-13
- **A11Y-1c177335** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/ — last seen 2026-12-13
- **A11Y-e3c2e91f** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/ — last seen 2026-12-13
- **A11Y-be8bb56a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-images/ — last seen 2026-12-13
- **A11Y-300ef357** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-images/ — last seen 2026-12-13
- **A11Y-88e2ebc0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-images/ — last seen 2026-12-13
- **A11Y-7399a415** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-images/ — last seen 2026-12-13
- **A11Y-cc6861ff** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-images/ — last seen 2026-12-13
- **A11Y-1f4cc7c0** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-images/ — last seen 2026-12-13
- **A11Y-25a7e1aa** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-images/ — last seen 2026-12-13
- **A11Y-2d6097a5** `image-alt` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-a312a7f5** `image-alt` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-b4c0eabe** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-17957a82** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-90fc9427** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-676ecbae** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-54339ca8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-f48bde64** `https://alfa.siteimprove.com/rules/sia-r2` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-8b316d55** `https://alfa.siteimprove.com/rules/sia-r2` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-c1035711** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-b3818028** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-835eb724** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-13af5399** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-d76ec974** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-bb7d6c86** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-3f9367d9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-a8bc690e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-4a50092c** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-0c41cb12** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-eaceaca2** `img_alt_valid` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-2455fd3a** `img_alt_valid` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-5983b412** `text-alternatives/img-alt` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-06edbbdc** `text-alternatives/img-alt` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-6ce3ba3b** `MISSING_ALT` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-bad39cfa** `MISSING_ALT` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-987964d8** `image-alt` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-c6f2a6e1** `image-alt` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ — last seen 2026-12-13
- **A11Y-8e7ef5e2** `image-alt` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-1661dcee** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-e667ea2b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-305ddede** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-e4504a5e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-7e73d7fc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-ff12110b** `https://alfa.siteimprove.com/rules/sia-r2` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-6f12bbe6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-86652df0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-871d0b11** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-76e57b81** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-be6a0bc1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-aba09d8d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-1c6bb18b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-63095364** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-859e0cb2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-c6f05a5c** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-bdf43c95** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-38ae32ea** `img_alt_valid` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-cd3f72a7** `text-alternatives/img-alt` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-08edabf3** `MISSING_ALT` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-ef8875e9** `image-alt` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ — last seen 2026-12-13
- **A11Y-c048d938** `aria-roles` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-f7bd8047** `https://alfa.siteimprove.com/rules/sia-r110` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-505e95cd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-5a077914** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-73f136a2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-218e6ab7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-f6ffd154** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-8cc27591** `https://alfa.siteimprove.com/rules/sia-r12` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-58e98848** `https://alfa.siteimprove.com/rules/sia-r21` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-b647e957** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-f5986011** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-94c26e3f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-979efd56** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-6789faac** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-71d357c0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-1adbba3c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-16f1cbcd** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-5b17be02** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-45288dfc** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-42077156** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-535586c9** `aria_role_allowed` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-48bdec2e** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-620eafde** `input_label_exists` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-305c6162** `labels-and-names/button-name` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-9db66ac5** `aria/aria-roles` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-506bca07** `aria/aria-allowed-role` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-c3759375** `BTN_EMPTY` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — last seen 2026-12-13
- **A11Y-90f0f791** `button-name` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-b06f035c** `button-name` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-47531003** `button-name` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-9d7c2830** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-582ee861** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-d47a09a6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-d38e0c6e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-0c74d0a3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-21d39c30** `https://alfa.siteimprove.com/rules/sia-r12` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-7301372b** `https://alfa.siteimprove.com/rules/sia-r12` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-12f99b37** `https://alfa.siteimprove.com/rules/sia-r12` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-4bfdd70b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-4e379169** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-0be0f887** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-e2591539** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-c9dd52b1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-ca6c7497** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-a4b4a4ac** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-ad69d3a9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-e10922ab** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-6565dbd3** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-74d52418** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-7a804db9** `input_label_exists` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-5fa9117f** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-9f5d4785** `input_label_exists` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-b1cbd6b1** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-62d7cb76** `input_label_exists` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-c0d82fe2** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-d31156ee** `input_label_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-fac09ad1** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-0e222576** `input_label_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-f1267c97** `labels-and-names/button-name` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-7131aa14** `labels-and-names/button-name` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-c8b99a02** `labels-and-names/button-name` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-06126dbc** `BTN_EMPTY` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-88e348d2** `BTN_EMPTY` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-c1c65ed2** `BTN_EMPTY` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ — last seen 2026-12-13
- **A11Y-916379a4** `button-name` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ — last seen 2026-12-13
- **A11Y-27114da4** `landmark-unique` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ — last seen 2026-12-13
- **A11Y-2c253531** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ — last seen 2026-12-13
- **A11Y-ec4f418e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ — last seen 2026-12-13
- **A11Y-659f27b4** `https://alfa.siteimprove.com/rules/sia-r12` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ — last seen 2026-12-13
- **A11Y-526ce29f** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ — last seen 2026-12-13
- **A11Y-1a567e45** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ — last seen 2026-12-13
- **A11Y-2160978b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ — last seen 2026-12-13
- **A11Y-2cbc787b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ — last seen 2026-12-13
- **A11Y-c0d945b0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ — last seen 2026-12-13
- **A11Y-cbc8059f** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ — last seen 2026-12-13
- **A11Y-6d54733f** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ — last seen 2026-12-13
- **A11Y-28efc8cd** `aria_main_label_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ — last seen 2026-12-13
- **A11Y-974ad81c** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ — last seen 2026-12-13
- **A11Y-9dcd2501** `aria_main_label_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ — last seen 2026-12-13
- **A11Y-2f97b7e2** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ — last seen 2026-12-13
- **A11Y-d49595b1** `input_label_exists` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ — last seen 2026-12-13
- **A11Y-277bf282** `button-name` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ — last seen 2026-12-13
- **A11Y-709df9d6** `landmark-unique` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ — last seen 2026-12-13
- **A11Y-9366fc37** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ — last seen 2026-12-13
- **A11Y-0d4c1eec** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ — last seen 2026-12-13
- **A11Y-04b45c81** `https://alfa.siteimprove.com/rules/sia-r12` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ — last seen 2026-12-13
- **A11Y-bc15b1d7** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ — last seen 2026-12-13
- **A11Y-44ec8ce6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ — last seen 2026-12-13
- **A11Y-9b00d09e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ — last seen 2026-12-13
- **A11Y-48d65994** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ — last seen 2026-12-13
- **A11Y-7a82ffc8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ — last seen 2026-12-13
- **A11Y-469d14cc** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ — last seen 2026-12-13
- **A11Y-5ea5d543** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ — last seen 2026-12-13
- **A11Y-b48f9618** `aria_main_label_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ — last seen 2026-12-13
- **A11Y-27db23a1** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ — last seen 2026-12-13
- **A11Y-4bf2f0c1** `aria_main_label_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ — last seen 2026-12-13
- **A11Y-3c3936be** `text_sensory_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ — last seen 2026-12-13
- **A11Y-b24aac0c** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ — last seen 2026-12-13
- **A11Y-249b55df** `aria_main_label_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ — last seen 2026-12-13
- **A11Y-694678b4** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ — last seen 2026-12-13
- **A11Y-4f635101** `input_label_exists` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ — last seen 2026-12-13
- **A11Y-5462c8a7** `button-name` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-22f2dec6** `button-name` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-968968e1** `landmark-unique` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-8e95f81b** `landmark-unique` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-d10a5537** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-c3d33bda** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-c81c5eeb** `https://alfa.siteimprove.com/rules/sia-r12` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-b798ce79** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-18a52f0c** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-30a42b51** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-7550a51f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-5a444b16** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-d0074eab** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-dd49689d** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-c53429b1** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-99cfe3a4** `aria_main_label_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-ff68e1ae** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-457715c3** `aria_main_label_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-367db847** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-8fe6e78c** `input_label_exists` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-4d67980e** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-ad1cc676** `aria_main_label_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-3c1d56ff** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-0641a8ae** `input_label_exists` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ — last seen 2026-12-13
- **A11Y-476fc5be** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async — last seen 2026-12-13
- **A11Y-9e028342** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async — last seen 2026-12-13
- **A11Y-7f355803** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async — last seen 2026-12-13
- **A11Y-fc1466c6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async — last seen 2026-12-13
- **A11Y-1818d8fa** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async — last seen 2026-12-13
- **A11Y-86f5cca7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async — last seen 2026-12-13
- **A11Y-5e37b17e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async — last seen 2026-12-13
- **A11Y-55b5c751** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async — last seen 2026-12-13
- **A11Y-8d8bd90a** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async — last seen 2026-12-13
- **A11Y-5f9dbb3f** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async — last seen 2026-12-13
- **A11Y-8c2a0f8d** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async — last seen 2026-12-13
- **A11Y-ec3b3588** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async — last seen 2026-12-13
- **A11Y-e4c18945** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async — last seen 2026-12-13
- **A11Y-344a69ce** `native-label` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async — last seen 2026-12-13
- **A11Y-04011248** `button-name` (axe) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced — last seen 2026-12-13
- **A11Y-69aa258e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced — last seen 2026-12-13
- **A11Y-000e7190** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced — last seen 2026-12-13
- **A11Y-10c18ddc** `https://alfa.siteimprove.com/rules/sia-r12` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced — last seen 2026-12-13
- **A11Y-4d9544e0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced — last seen 2026-12-13
- **A11Y-bffab675** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced — last seen 2026-12-13
- **A11Y-a43ea073** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced — last seen 2026-12-13
- **A11Y-3083b5de** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced — last seen 2026-12-13
- **A11Y-47d88d74** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced — last seen 2026-12-13
- **A11Y-f0108eb5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced — last seen 2026-12-13
- **A11Y-3cf53b24** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced — last seen 2026-12-13
- **A11Y-5abdea1f** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced — last seen 2026-12-13
- **A11Y-f241626c** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced — last seen 2026-12-13
- **A11Y-4038a49a** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced — last seen 2026-12-13
- **A11Y-3474f0d8** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced — last seen 2026-12-13
- **A11Y-8033f0da** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced — last seen 2026-12-13
- **A11Y-d9f46db0** `labels-and-names/button-name` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced — last seen 2026-12-13
- **A11Y-f71a9e0f** `BTN_EMPTY` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced — last seen 2026-12-13
- **A11Y-3ff14fd9** `native-label` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced — last seen 2026-12-13
- **A11Y-83f05d69** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async — last seen 2026-12-13
- **A11Y-a57e00fe** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async — last seen 2026-12-13
- **A11Y-8f4bb6da** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async — last seen 2026-12-13
- **A11Y-99f4134a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async — last seen 2026-12-13
- **A11Y-e89a76bb** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async — last seen 2026-12-13
- **A11Y-0bf21166** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async — last seen 2026-12-13
- **A11Y-cd4d9ed6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async — last seen 2026-12-13
- **A11Y-6284a392** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async — last seen 2026-12-13
- **A11Y-7e2ad814** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async — last seen 2026-12-13
- **A11Y-8ba47f68** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async — last seen 2026-12-13
- **A11Y-aa1a8e0b** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async — last seen 2026-12-13
- **A11Y-6bdedb58** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async — last seen 2026-12-13
- **A11Y-2a0e90d4** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async — last seen 2026-12-13
- **A11Y-05a58a75** `native-label` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async — last seen 2026-12-13
- **A11Y-ef683190** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested — last seen 2026-12-13
- **A11Y-4f943368** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested — last seen 2026-12-13
- **A11Y-34b95666** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested — last seen 2026-12-13
- **A11Y-3d73f90b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested — last seen 2026-12-13
- **A11Y-1ef038e8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested — last seen 2026-12-13
- **A11Y-dd86dd17** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested — last seen 2026-12-13
- **A11Y-a573fc12** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested — last seen 2026-12-13
- **A11Y-c032447c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested — last seen 2026-12-13
- **A11Y-ceed89ae** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested — last seen 2026-12-13
- **A11Y-ca46fea3** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested — last seen 2026-12-13
- **A11Y-7bb68c85** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested — last seen 2026-12-13
- **A11Y-7ab61d3c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/ — last seen 2026-12-13
- **A11Y-a9f430bc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/ — last seen 2026-12-13
- **A11Y-e9f4a81b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/ — last seen 2026-12-13
- **A11Y-c9981a4d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/ — last seen 2026-12-13
- **A11Y-1a1b4206** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/ — last seen 2026-12-13
- **A11Y-1b5485b6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/ — last seen 2026-12-13
- **A11Y-24cfa16a** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/ — last seen 2026-12-13
- **A11Y-bb160cb1** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/ — last seen 2026-12-13
- **A11Y-6bdc8067** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/ — last seen 2026-12-13
- **A11Y-2ee36637** `BTN_EMPTY` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/ — last seen 2026-12-13
- **A11Y-9d726a66** `aria-expanded` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/ — last seen 2026-12-13
- **A11Y-9b8356d3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-120c38cb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-c7c9eb40** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-1b598e5d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-df69e3bf** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-f682f3ab** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-09f05184** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-3165524f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-03430560** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-6d289d1a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-f8d472db** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-5690e7ee** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-2590e727** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-e497927f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-408ce895** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-68b553f9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-3de97405** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-2a542fbe** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-24d7fc6d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-0a5fe30f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-e5a0fe3e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-a8fb82be** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-b9519d35** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-d2729870** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-461d1f20** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-5adc685c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-593d7cbb** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-166abe06** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-ebc1de9d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-3669f4b9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-35cda164** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-cdc421dc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-2f08e43e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-86a815e8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-18ca7bb1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-a6e4f4e8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-bb272459** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-27cddb5d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-67f508a1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-d81e798d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-28d5bf48** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-7d4f9fe3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-cced31fe** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-b57414dd** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-a1da35c7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-d798eec6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-bee0a247** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-a77c2baf** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-377fed5c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-15f827d8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-4d4674f1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-f54349fd** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-175f5a07** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-938be1fa** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-529f49ce** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-9a5fe976** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-8a34d47f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-848f73f7** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-362e9eae** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-9c7becc3** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-84e4886d** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-1a5975f9** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-2cea48da** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-e00f0218** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-873fe24a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-6145f6cc** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-ba78eb99** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-41aae712** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-f5be96e4** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-eb2164e6** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-7bc990ca** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-5efa6984** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-c87ecced** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-83b140bd** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-0b4e8c3a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-4e260eb4** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-7e25d7d6** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-b4409e37** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-20f775f5** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-06e27af7** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-69d840b9** `element_attribute_deprecated` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-47822dc7** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-1b2daec9** `element_attribute_deprecated` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-2db8b733** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-61ab6ea8** `aria_role_redundant` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-4e3e4083** `text_quoted_correctly` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-6bebc5a2** `element_tabbable_unobscured` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-ac86f0f5** `missing-key-landmark` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/ — last seen 2026-12-13
- **A11Y-555c53e0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-f7b88562** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-c7fec415** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-c37ea4e6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-6391d270** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-80c3b713** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-60e456c9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-c05aa144** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-24f31b9d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-0f2cdf0b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-e3574516** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-3d2f787c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-bed88dd6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-91d5fd1c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-fdd428b5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-4be3cd28** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-5da970b7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-ebb5e143** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-ac878a8d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-0d392292** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-dc732572** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-1d5f8df6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-91557bfa** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-3e80653d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-3b44e6c4** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-27e28c34** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-1d2b95aa** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-afe60f13** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-7dc5e0db** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-ebed5ca3** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-97195eeb** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-32eddee8** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-a5991369** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-3854df3e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-3832f81a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-d0d71ec0** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-7e453a09** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-e06b3e3e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-599ea7f4** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-e73bcfa7** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-9f9a738a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-90624540** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-731a5d7c** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-6f68b1d9** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-d366739f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-ba0befb4** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-1f28615e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-867fd074** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-1aafbf28** `element_attribute_deprecated` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-1f168e78** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-fa2e90e1** `element_attribute_deprecated` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-50072928** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-7de40c74** `aria_role_redundant` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-92d63543** `text_sensory_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-761d2787** `text_sensory_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-75065a2b** `text_sensory_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-6c4a5f00** `text_sensory_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-db2a531d** `text_sensory_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-1663c0e6** `text_sensory_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-e83183fd** `text_quoted_correctly` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-29721c33** `text_sensory_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-db271ef7** `text_sensory_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-8623c2c7** `text_sensory_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-cfafe755** `text_sensory_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-618d4ef9** `missing-key-landmark` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/ — last seen 2026-12-13
- **A11Y-f77cc874** `color-contrast` (axe) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-afe96ce8** `document-title` (axe) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-e1b0a799** `https://alfa.siteimprove.com/rules/sia-r1` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-2e21da92** `https://alfa.siteimprove.com/rules/sia-r60` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-5567cb3b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-155483e5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-e5253c75** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-15a7a87f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-936edf99** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-f6c0b953** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-6a4c55fb** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-cb7fdfd4** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-a9388c07** `page_title_exists` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-20f94d66** `element_attribute_deprecated` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-2d5d7602** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-a6558dc5** `element_attribute_deprecated` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-2575183a** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-4531d9f9** `aria_role_redundant` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-ae0e6b98** `form_submit_button_exists` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-66154c96** `fieldset_legend_valid` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-a7bb0a89** `fieldset_label_valid` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-ebe04a4c** `text_block_heading` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-7a6bf223** `text_contrast_sufficient` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-7c2cb588** `text_block_heading` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-c6651b1f** `widget_tabbable_exists` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-fe538809** `text_sensory_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-4eefb8a9** `distinguishable/color-contrast` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-d6070398** `navigable/document-title` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-c5203232** `META_TITLE` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-c5c01dbd** `CONTRAST_ERROR` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-f3fbd033** `missing-key-landmark` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ — last seen 2026-12-13
- **A11Y-e9a0513d** `image-alt` (axe) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-74408f2a** `image-alt` (axe) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-ce60b891** `link-name` (axe) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-6cc6f04e** `https://alfa.siteimprove.com/rules/sia-r11` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-223212ba** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-006e53ee** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-7b738f6f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-80bbcc1f** `https://alfa.siteimprove.com/rules/sia-r2` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-7dedfc8b** `https://alfa.siteimprove.com/rules/sia-r2` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-600085f8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-9a4e0bf6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-634c1784** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-d65f86f8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-cf05c238** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-56227482** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-701fa4fc** `https://alfa.siteimprove.com/rules/sia-r71` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-da3213ff** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-c41963d4** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-628031d6** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-b6d4eaf5** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-221bebca** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-fca4e162** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-c63a3a60** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-fee5a4d1** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-80c1bbd2** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-f3e0b685** `element_attribute_deprecated` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-4cd40689** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-c827abc4** `element_attribute_deprecated` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-11716d02** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-e365bd0c** `aria_role_redundant` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-b10e3ea7** `text_block_heading` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-e0a4bc3d** `text_block_heading` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-41798e2a** `img_alt_valid` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-445426ac** `img_alt_valid` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-5e7a4450** `a_text_purpose` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-09d5f056** `text_contrast_sufficient` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-6cab15f2** `text-alternatives/img-alt` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-e4ae09f5** `text-alternatives/img-alt` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-0ab86d96** `distinguishable/color-contrast` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-79ed388f** `navigable/link-name` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-49951eb9** `LINK_EMPTY_NO_LABEL` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-981cf417** `MISSING_ALT` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-8b07fb92** `MISSING_ALT` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-e25e1b3e** `image-alt` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-28a1746b** `image-alt` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-7a1fa3a9** `missing-key-landmark` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/steps/end/ — last seen 2026-12-13
- **A11Y-19fb9e9a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/ — last seen 2026-12-13
- **A11Y-e1dda7b3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/ — last seen 2026-12-13
- **A11Y-4396c256** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/ — last seen 2026-12-13
- **A11Y-0605bae2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/ — last seen 2026-12-13
- **A11Y-b5c8cec2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/ — last seen 2026-12-13
- **A11Y-f0194da6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/ — last seen 2026-12-13
- **A11Y-8dfd9e99** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/ — last seen 2026-12-13
- **A11Y-eaab992f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/ — last seen 2026-12-13
- **A11Y-6b215f6f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/kestrel/ — last seen 2026-12-13
- **A11Y-acad72fa** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/kestrel/ — last seen 2026-12-13
- **A11Y-dce743d8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/kestrel/ — last seen 2026-12-13
- **A11Y-ffbed5f2** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/ — last seen 2026-12-13
- **A11Y-f6894b6e** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/ — last seen 2026-12-13
- **A11Y-0655cb91** `aria_content_in_landmark` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/ — last seen 2026-12-13
- **A11Y-5e06a167** `element_tabbable_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/ — last seen 2026-12-13
- **A11Y-d6051eda** `text_sensory_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/ — last seen 2026-12-13
- **A11Y-b947f7b2** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/ — last seen 2026-12-13
- **A11Y-96b00bfc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/ — last seen 2026-12-13
- **A11Y-3871bec5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/ — last seen 2026-12-13
- **A11Y-2f537616** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/ — last seen 2026-12-13
- **A11Y-14451fa6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/ — last seen 2026-12-13
- **A11Y-30ab0eae** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/ — last seen 2026-12-13
- **A11Y-c4883a87** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/ — last seen 2026-12-13
- **A11Y-b96716f8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/ — last seen 2026-12-13
- **A11Y-0d1d4eb7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/ — last seen 2026-12-13
- **A11Y-406f8cab** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/ — last seen 2026-12-13
- **A11Y-dd31e1fb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/ — last seen 2026-12-13
- **A11Y-ad49b4df** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/ — last seen 2026-12-13
- **A11Y-05099689** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/ — last seen 2026-12-13
- **A11Y-f4f76048** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/ — last seen 2026-12-13
- **A11Y-d379345f** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/ — last seen 2026-12-13
- **A11Y-db0033a2** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/ — last seen 2026-12-13
- **A11Y-1159e317** `text_sensory_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/ — last seen 2026-12-13

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Total Unique | Page Title |
|---|---:|---:|---:|---:|---:|---|
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/answers/) | 0 | 585 | 75 | 0 | **660** | Answers - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/) | 0 | 242 | 54 | 0 | **296** | Fixture catalogue |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/resources/) | 0 | 154 | 13 | 0 | **167** | Accessibility learning resources and test sites - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/controls/) | 0 | 114 | 49 | 0 | **163** | Conforming controls and false-positive candidates |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/) | 0 | 68 | 12 | 0 | **80** | Animal reporting laboratory |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/start/) | 2 | 29 | 18 | 0 | **49** | Start page - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/explore/statistics/) | 2 | 16 | 25 | 5 | **48** | Wildlife statistics — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/journeys/reference/) | 0 | 18 | 25 | 1 | **44** | Journey research reference — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/) | 0 | 27 | 15 | 0 | **42** | Worksheet - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/) | 0 | 22 | 15 | 1 | **38** | Record a Goose Sighting — accessibility research playground |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://mgifford.github.io/record-a-goose-sighting/controls/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | Conforming controls and false-positive candidates |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | Chart naming experiment — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/) | failed | Horizontal overflow detected: 66px of content overflowed the viewport at 320px width | Garden recording: display settings |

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
| [SIA-R111](https://alfa.siteimprove.com/rules/sia-r111): Interactive elements have a sufficient target size | **49** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r111) |
| [SIA-R66](https://alfa.siteimprove.com/rules/sia-r66): Text has enhanced contrast with its background | **15** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r66) |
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
| region | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/region) |
| landmark-unique | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/landmark-unique) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

✅ No recurring HTML patterns found across multiple pages. Each issue appears to be page-specific.

## 🧭 Pattern and Container Inventory

**1529 unique patterns** across 49 page(s) and 2757 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 1470 pattern(s) with selectors, 0 mixed, 58 HTML-only, 1 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Header/banner | 3 | 7 | 6 |
| Buttons | 2 | 2 | 2 |
| Footer | 7 | 206 | 36 |
| Document/page-level | 16 | 186 | 49 |
| Links | 4 | 123 | 44 |
| Lists | 7 | 7 | 1 |
| Main content | 1381 | 1544 | 45 |
| Navigation | 48 | 596 | 49 |
| Unassigned | 61 | 86 | 18 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Navigation (navigation) | style_focus_visible | IBM Equal Access | 48 | 48 | A11Y-PAT-31C021B268FB |
| Navigation (navigation) | style_focus_visible | IBM Equal Access | 48 | 48 | A11Y-PAT-42C98CB9BD9E |
| Navigation (navigation) | LINK_STOPWORD | Sa11y | 48 | 48 | A11Y-PAT-69E84EBB7B3F |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 48 | 48 | A11Y-PAT-82B083E5FB3C |
| Navigation (navigation) | style_focus_visible | IBM Equal Access | 48 | 48 | A11Y-PAT-8494B0840EF3 |
| Navigation (navigation) | LINK_STOPWORD | Sa11y | 48 | 48 | A11Y-PAT-87104D4D91FA |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 48 | 48 | A11Y-PAT-9116DF540EC8 |
| Navigation (navigation) | style_focus_visible | IBM Equal Access | 48 | 48 | A11Y-PAT-92CD60A152CB |
| Navigation (navigation) | style_focus_visible | IBM Equal Access | 48 | 48 | A11Y-PAT-C9CE61129AC4 |
| Navigation (navigation) | style_focus_visible | IBM Equal Access | 48 | 48 | A11Y-PAT-D331B9957D69 |
| Navigation (navigation) | style_focus_visible | IBM Equal Access | 48 | 48 | A11Y-PAT-EEBC78F0009B |
| Links (link) | aria_content_in_landmark | IBM Equal Access | 44 | 44 | A11Y-PAT-672F8DA2A7F2 |
| Links (link) | element_tabbable_visible | IBM Equal Access | 44 | 44 | A11Y-PAT-C7994200CED2 |
| Document/page-level (document) | element_attribute_deprecated | IBM Equal Access | 39 | 39 | A11Y-PAT-DD650CAAD162 |
| Footer (contentinfo) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 34 | 34 | A11Y-PAT-08A4B859E2B0 |
| Document/page-level (document) | style_viewport_resizable | IBM Equal Access | 34 | 34 | A11Y-PAT-215100BBBC07 |
| Footer (contentinfo) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 34 | 34 | A11Y-PAT-23B58ED32076 |
| Links (link) | distinguishable/color-contrast | AccessLint | 34 | 34 | A11Y-PAT-6569D5708360 |
| Document/page-level (document) | style_highcontrast_visible | IBM Equal Access | 34 | 34 | A11Y-PAT-92A5C51786CF |
| Footer (contentinfo) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 34 | 34 | A11Y-PAT-A2FD1449440F |

_Showing the first 20 of 1529 patterns; see `patterns.csv` for all rows._


## Editorial, semantic and usability advisories

Native engine warnings that need human judgment. They are not WCAG failures or remediation opportunities.

| Rule | Engine | Instances |
| --- | --- | ---: |
| LINK_IDENTICAL_NAME | Sa11y | 98 |
| IMAGE_DECORATIVE | Sa11y | 5 |
| QA_FAKE_LIST | Sa11y | 3 |
## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://mgifford.github.io/record-a-goose-sighting/ | https://mgifford.github.io/record-a-goose-sighting/ | OK | 200 | no | 23490 | 0 | 22 | 15 | 1 | 0 | Record a Goose Sighting — accessibility research playground |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_sensory_misuse |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/search/ | https://mgifford.github.io/record-a-goose-sighting/search/ | OK | 200 | no | 25419 | 0 | 9 | 21 | 1 | 0 | Search — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R68 (Elements with an explicit ARIA role have the required owned/child elements) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_child_valid, aria_content_in_landmark, element_attribute_deprecated, element_tabbable_unobscured, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_block_heading |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/settings/ | https://mgifford.github.io/record-a-goose-sighting/settings/ | OK | 200 | no | 33160 | 0 | 11 | 15 | 1 | 0 | Accessibility settings — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, form_submit_button_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_sensory_misuse |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/ | https://mgifford.github.io/record-a-goose-sighting/explore/ | OK | 200 | no | 26176 | 0 | 13 | 13 | 1 | 0 | Explore fictional wildlife — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/journeys/ | https://mgifford.github.io/record-a-goose-sighting/journeys/ | OK | 200 | no | 27952 | 0 | 20 | 13 | 1 | 0 | User journeys — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/lab/ | https://mgifford.github.io/record-a-goose-sighting/lab/ | OK | 200 | no | 28231 | 0 | 68 | 12 | 0 | 0 | Animal reporting laboratory |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_tabbable_unobscured, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/learn/ | https://mgifford.github.io/record-a-goose-sighting/learn/ | OK | 200 | no | 28992 | 0 | 12 | 13 | 1 | 0 | Learn about accessibility testing — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/results/ | https://mgifford.github.io/record-a-goose-sighting/results/ | OK | 200 | no | 30160 | 0 | 14 | 17 | 1 | 0 | Independent test results — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/reference/ | https://mgifford.github.io/record-a-goose-sighting/reference/ | OK | 200 | no | 30657 | 0 | 8 | 19 | 1 | 0 | Reference — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_unobscured, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/steps/start/ | https://mgifford.github.io/record-a-goose-sighting/steps/start/ | OK | 200 | no | 30648 | 2 | 29 | 18 | 0 | 0 | Start page - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant, element_attribute_deprecated, img_alt_misuse, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/ | https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/ | OK | 200 | no | 31223 | 0 | 27 | 15 | 0 | 0 | Worksheet - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_quoted_correctly, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ | https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ | OK | 200 | no | 37678 | 0 | 242 | 54 | 0 | 0 | Fixture catalogue |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_article_label_unique, aria_content_in_landmark, element_tabbable_visible, form_submit_button_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/resources/ | https://mgifford.github.io/record-a-goose-sighting/resources/ | OK | 200 | no | 35549 | 0 | 154 | 13 | 0 | 0 | Accessibility learning resources and test sites - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/hedgehog/ | https://mgifford.github.io/record-a-goose-sighting/hedgehog/ | OK | 200 | no | 34142 | 0 | 6 | 12 | 0 | 0 | Report a hedgehog sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/wombat/ | https://mgifford.github.io/record-a-goose-sighting/wombat/ | OK | 200 | no | 35044 | 0 | 6 | 12 | 0 | 0 | Report a wombat sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/paca/ | https://mgifford.github.io/record-a-goose-sighting/paca/ | OK | 200 | no | 35982 | 0 | 6 | 12 | 0 | 0 | Report a paca sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/ | https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/ | OK | 200 | no | 37098 | 0 | 22 | 16 | 0 | 0 | Keyboard focus practice - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, element_tabbable_unobscured, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/reference/methodology/ | https://mgifford.github.io/record-a-goose-sighting/reference/methodology/ | OK | 200 | no | 38274 | 0 | 8 | 17 | 1 | 0 | Research methodology — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_unobscured, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_sensory_misuse |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/defects/ | https://mgifford.github.io/record-a-goose-sighting/defects/ | FAIL | - | no | 60000 | 0 | 0 | 0 | 0 | 0 | URL scan exceeded 60s timeout |
| https://mgifford.github.io/record-a-goose-sighting/controls/ | https://mgifford.github.io/record-a-goose-sighting/controls/ | OK | 200 | no | 44012 | 0 | 114 | 49 | 0 | 0 | Conforming controls and false-positive candidates |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_article_label_unique, aria_content_in_landmark, element_tabbable_unobscured, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_quoted_correctly, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/steps/answers/ | https://mgifford.github.io/record-a-goose-sighting/steps/answers/ | OK | 200 | no | 49521 | 0 | 585 | 75 | 0 | 1 | Answers - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, element_tabbable_unobscured, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading, text_quoted_correctly, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/reference/dataset/ | https://mgifford.github.io/record-a-goose-sighting/reference/dataset/ | OK | 200 | no | 41140 | 0 | 11 | 15 | 1 | 0 | Dataset provenance — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/ | https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/ | OK | 200 | no | 41992 | 0 | 8 | 21 | 1 | 0 | Axis scale experiment — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, figure_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/sightings/ | https://mgifford.github.io/record-a-goose-sighting/explore/sightings/ | OK | 200 | no | 53915 | 0 | 8 | 17 | 1 | 0 | Browse wildlife observations — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_sensory_misuse |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/ | https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/ | OK | 200 | no | 41916 | 0 | 8 | 21 | 1 | 0 | Chart naming experiment — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, figure_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, svg_graphics_labelled |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/ | https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/ | OK | 200 | no | 41801 | 0 | 8 | 22 | 1 | 0 | Colour and series identification experiment — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, figure_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_sensory_misuse |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/ | https://mgifford.github.io/record-a-goose-sighting/explore/experiments/ | OK | 200 | no | 40820 | 0 | 8 | 13 | 1 | 0 | Visualisation experiments — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/species/ | https://mgifford.github.io/record-a-goose-sighting/explore/species/ | OK | 200 | no | 40893 | 0 | 12 | 17 | 1 | 0 | Species information — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_sensory_misuse |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/ | https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/ | OK | 200 | no | 41509 | 0 | 8 | 19 | 1 | 0 | Hover-only values experiment — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, figure_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/map/ | https://mgifford.github.io/record-a-goose-sighting/explore/map/ | OK | 200 | no | 42311 | 0 | 13 | 21 | 1 | 0 | Wildlife sightings map — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_sensory_misuse |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/statistics/ | https://mgifford.github.io/record-a-goose-sighting/explore/statistics/ | OK | 200 | no | 42268 | 2 | 16 | 25 | 5 | 0 | Wildlife statistics — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R56 (Landmarks with the same role are distinguishable by their accessible name) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_landmark_name_unique, aria_region_label_unique, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, figure_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/landmark-unique |
| https://mgifford.github.io/record-a-goose-sighting/journeys/reference/ | https://mgifford.github.io/record-a-goose-sighting/journeys/reference/ | OK | 200 | no | 42458 | 0 | 18 | 25 | 1 | 0 | Journey research reference — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/ | https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/ | OK | 200 | no | 40633 | 0 | 8 | 14 | 1 | 0 | Accessibility testing limitations — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_sensory_misuse |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/ | https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/ | OK | 200 | no | 40938 | 0 | 8 | 15 | 1 | 0 | AI-assisted accessibility evaluation — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/ | https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/ | OK | 200 | no | 40560 | 0 | 8 | 13 | 1 | 0 | Assistive technology testing — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/ | https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/ | OK | 200 | no | 40661 | 0 | 8 | 13 | 1 | 0 | Manual accessibility testing — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/ | https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/ | OK | 200 | no | 40722 | 0 | 8 | 18 | 1 | 0 | Training exercises — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, list_markup_review, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/results/methodology/ | https://mgifford.github.io/record-a-goose-sighting/results/methodology/ | OK | 200 | no | 40651 | 0 | 8 | 13 | 1 | 0 | Result methodology — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/results/scenarios/ | https://mgifford.github.io/record-a-goose-sighting/results/scenarios/ | OK | 200 | no | 41501 | 0 | 8 | 15 | 1 | 0 | Scenario coverage — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/ | https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/ | OK | 200 | no | 42600 | 0 | 8 | 15 | 1 | 0 | Scenario reference — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_sensory_misuse |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ | https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ | OK | 200 | no | 40070 | 0 | 3 | 16 | 0 | 0 | Garden recording: display settings |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_tabbable_visible, form_submit_button_exists, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/ | https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/ | OK | 200 | no | 39789 | 0 | 4 | 11 | 0 | 0 | Forced colours focus indicators |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/ | https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/ | OK | 200 | no | 39914 | 0 | 4 | 12 | 0 | 0 | Reduced motion preference |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/ | https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/ | OK | 200 | no | 41106 | 0 | 10 | 13 | 1 | 0 | Report a goose sighting — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha | https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha | OK | 200 | no | 40058 | 0 | 5 | 13 | 0 | 0 | Choose a session - Wildlife observation service |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/ | https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/ | OK | 200 | no | 41355 | 0 | 10 | 13 | 1 | 0 | Book a wildlife observation session — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/ | https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/ | OK | 200 | no | 41079 | 0 | 13 | 13 | 1 | 0 | Report a sighting in a component framework — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/ | https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/ | OK | 200 | no | 41050 | 0 | 10 | 13 | 1 | 0 | Explore wildlife statistics — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/ | https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/ | OK | 200 | no | 40908 | 0 | 10 | 13 | 1 | 0 | Find a service or reference — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/ | https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/ | OK | 200 | no | 40952 | 0 | 10 | 13 | 1 | 0 | Change accessibility preferences — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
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
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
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
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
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
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

**Failure 4:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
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
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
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
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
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
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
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
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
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

*... and 266 more failures for this rule*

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
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[1]`

*... and 296 more failures for this rule*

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

- axe failed on 1 page(s); its results are partial.
- ALFA failed on 1 page(s); its results are partial.
- Equal Access failed on 1 page(s); its results are partial.
- AccessLint failed on 1 page(s); its results are partial.
- Sa11y records rule identifiers only for failures, so a rule's execution is unknown unless it failed.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 2673
- Correlated issues (2+ engines, same resolved target): 0
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 0
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 135
- Related but distinct findings: 0
- Target disagreements: 49
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 2538

### Observations per page and engine

| Page | accesslint | alfa | axe | equalAccess | sa11y |
|:---|---:---:|---:|---:|---:|---:|
| https://mgifford.github.io/record-a-goose-sighting/steps/answers/ | 0 | 585 | 0 | 75 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ | 0 | 242 | 0 | 54 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/resources/ | 0 | 154 | 0 | 13 | 3 |
| https://mgifford.github.io/record-a-goose-sighting/controls/ | 0 | 114 | 0 | 49 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/lab/ | 0 | 68 | 0 | 12 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/steps/start/ | 0 | 29 | 2 | 18 | 4 |
| https://mgifford.github.io/record-a-goose-sighting/explore/statistics/ | 5 | 16 | 2 | 25 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/journeys/reference/ | 1 | 18 | 0 | 25 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/ | 0 | 27 | 0 | 15 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/ | 1 | 22 | 0 | 15 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/ | 0 | 22 | 0 | 16 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/explore/map/ | 1 | 13 | 0 | 21 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/journeys/ | 1 | 20 | 0 | 13 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/results/ | 1 | 14 | 0 | 17 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/ | 1 | 8 | 0 | 22 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/search/ | 1 | 9 | 0 | 21 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/ | 1 | 8 | 0 | 21 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/ | 1 | 8 | 0 | 21 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/explore/species/ | 1 | 12 | 0 | 17 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/ | 1 | 8 | 0 | 19 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/reference/ | 1 | 8 | 0 | 19 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/explore/ | 1 | 13 | 0 | 13 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/ | 1 | 13 | 0 | 13 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/ | 1 | 8 | 0 | 18 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/reference/dataset/ | 1 | 11 | 0 | 15 | 2 |

### Correlated findings

No two engines reported the same failure mechanism on the same resolved target in this scan.

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
  - Target: `dom:v1:f085eb90a21ae57921d4898ac5bd48fbe4dd90bc29975e313e7e91e990988b76:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/
  - Target: `dom:v1:774716e485799836770747dc33b7347d1c33a67f4aa7d9b36f82a0adc3c8fa77:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
  - Target: `dom:v1:1256d59047a8ac8e5a0abdb9cbdabf21bf1a453de17b3ef45c1a3ed2cc67b97a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/resources/
  - Target: `dom:v1:8abbbd4635b5ed4fbf83c56cb8ab24ffefacb0cf2e7d16c37c27faa60afbf3b4:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
  - Target: `dom:v1:c5d21e9269ba3e0c0304caef8ebcb2cbfa59a028797c44c090ed9687b02460d9:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/
  - Target: `dom:v1:0bec608e67ab6693f6ac86a09119d40e82d5160478b2e08f289fa01747db9533:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
  - Target: `dom:v1:2bb0c4cfce00d1bed2237497e1f0d1413674c8a246c4227d1d0e404621710820:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/species/
  - Target: `dom:v1:70e1cc27387144a86c4c6583ade8e1cc260a8eb70d8f12424a805e7396312555:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/
  - Target: `dom:v1:762fc6dc461e2e0b16fbcdd2ef9198f9f5bf5e1945907d1d8a20bdcadca44f7c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
  - Target: `dom:v1:7383b18d6589fccdabf347741229ea7c28f91df8b95cec104c863a3a62e0fb2a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
  - Target: `dom:v1:34eb00c5a0e64d3cabcb8a288ffd29cd012faf0a80fb921560d95ad2ac60cc77:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/
  - Target: `dom:v1:33747d3d1ae05ef40ab99d25ac99c6c424144d2e1b80d078b44f374e400f861f:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
  - Target: `dom:v1:cc4270b499c891aaada06ca881d54af4f2de9539fc04c23512c1d18d763627f3:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/results/
  - Target: `dom:v1:1c8dbd5389b3b694d1624054da05e4c8e4b485ae5b1b37eff09baa50ea45b7f9:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
  - Target: `dom:v1:7383b18d6589fccdabf347741229ea7c28f91df8b95cec104c863a3a62e0fb2a:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/
  - Target: `dom:v1:d0ce771d7a2d43f432dd238494062a05a0abac0baa9b6dcfd93a0bf27364ee1b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
  - Target: `dom:v1:cef64e60105afa1aa598804a30be6bed4b5db02c23b59b15f7ceff3a20edeb22:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
  - Target: `dom:v1:0d11bb2473fe0f9815dcdf538805ec9a8ab620bcc2ef44e74a476cf812d64154:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/settings/
  - Target: `dom:v1:061a538393e5bc9b96f87d0ab2cda25a52ddec8df45b3fe31c736581c00c10df:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
  - Target: `dom:v1:6174a278dbd974640ebbb61088ec3dfc76b511df3543be12933024e3aba3dbe2:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
  - Target: `dom:v1:036d6551a615eb676a11c99419aa91cdb169aa12cb8b3984fca045c0b0430a5d:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/search/
  - Target: `dom:v1:2650f829c943c4293b38db376d49fd0ebc3b26de145df439c321571e438a093c:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/resources/
  - Target: `dom:v1:8abbbd4635b5ed4fbf83c56cb8ab24ffefacb0cf2e7d16c37c27faa60afbf3b4:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
  - Target: `dom:v1:3fd8e2433aee81ea5086d428cd5753db3d51cf478fd8af4d9e7a8d501096e6b0:/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
  - Target: `dom:v1:0afc582644d4169103ee748e986000554812c67290ce144964c2baa54927f673:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
  - Target: `dom:v1:6bbc04aba30921649d844ab88f53ea8b6a35ac77bd3d19a2088da30b775459f2:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
  - Target: `dom:v1:327c589e3444f668f90b961080b7943fdb88f432015586cbfe600d1ad3dd26fc:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/paca/
  - Target: `dom:v1:633eeda252522ba55534bfb5bc83d51998210b4e34a0ad017cb3ce16d971aee8:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
  - Target: `dom:v1:cef64e60105afa1aa598804a30be6bed4b5db02c23b59b15f7ceff3a20edeb22:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
  - Target: `dom:v1:5d6afb8909a31425fec426bf06f5dcbef136c0ed1863636e06bbade5d2282ef8:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
  - Target: `dom:v1:34eb00c5a0e64d3cabcb8a288ffd29cd012faf0a80fb921560d95ad2ac60cc77:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/map/
  - Target: `dom:v1:78060e57455a8feb0a169a408114326085f07ff192854ae7b6b1b3656093dd86:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
  - Target: `dom:v1:0afc582644d4169103ee748e986000554812c67290ce144964c2baa54927f673:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/start/
  - Target: `dom:v1:cb50a7ccb743b43d920822de803bb6761c22a1d7a096a143ba102f879f9da64b:/html[1]/body[1]/div[1]/main[1]/div[1]/div[2]/aside[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
  - Target: `dom:v1:7078acbc6e95dc028980c07c8126fcf5b0a3d03d7a58dd8167403cfc0ac53db7:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
  - Target: `dom:v1:76028d62eb671a18517ed736530997913c2666724db20a002e379286c305a07b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
  - Target: `dom:v1:cef64e60105afa1aa598804a30be6bed4b5db02c23b59b15f7ceff3a20edeb22:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
  - Target: `dom:v1:ce44da6f89a86d119842aa42560a7f439f34158f945801dc8db700b5b5e3df1c:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
  - Target: `dom:v1:c874b41a1f7473e15caac319df73740773e6411e01efb2d4c5410da17e42d393:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/
  - Target: `dom:v1:1c8dbd5389b3b694d1624054da05e4c8e4b485ae5b1b37eff09baa50ea45b7f9:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
  - Target: `dom:v1:2827b593cded5a52ad668e3379df535a56468d5eb68e0d008c6513915b56a304:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/
  - Target: `dom:v1:d0ce771d7a2d43f432dd238494062a05a0abac0baa9b6dcfd93a0bf27364ee1b:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
  - Target: `dom:v1:76028d62eb671a18517ed736530997913c2666724db20a002e379286c305a07b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
  - Target: `dom:v1:0afc582644d4169103ee748e986000554812c67290ce144964c2baa54927f673:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
  - Target: `dom:v1:5780ec98068b106794dbd6c1f16612a41affa38a577dd0d65b2c52a54979eaf0:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
  - Target: `dom:v1:0d11bb2473fe0f9815dcdf538805ec9a8ab620bcc2ef44e74a476cf812d64154:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
  - Target: `dom:v1:327c589e3444f668f90b961080b7943fdb88f432015586cbfe600d1ad3dd26fc:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
  - Target: `dom:v1:1ad5067ceb9a362417aacff38c3d91a5140dabbe429144ac6c29a93149683b3c:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
  - Target: `dom:v1:fe9b54e216f3e1abfd057bf660720e2f2c29c7252f1a5aea6117bb977d7d83d1:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/
  - Target: `dom:v1:33747d3d1ae05ef40ab99d25ac99c6c424144d2e1b80d078b44f374e400f861f:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
  - Target: `dom:v1:c5d21e9269ba3e0c0304caef8ebcb2cbfa59a028797c44c090ed9687b02460d9:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
  - Target: `dom:v1:cb6b0280448a4f01871d36e0314bee745c5a805be826f1626b94771c30e2fa04:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/settings/
  - Target: `dom:v1:061a538393e5bc9b96f87d0ab2cda25a52ddec8df45b3fe31c736581c00c10df:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/
  - Target: `dom:v1:762fc6dc461e2e0b16fbcdd2ef9198f9f5bf5e1945907d1d8a20bdcadca44f7c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/species/
  - Target: `dom:v1:70e1cc27387144a86c4c6583ade8e1cc260a8eb70d8f12424a805e7396312555:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
  - Target: `dom:v1:1ad5067ceb9a362417aacff38c3d91a5140dabbe429144ac6c29a93149683b3c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
  - Target: `dom:v1:c04b4c683df473c1c7fd04872018efb9dd1bc46e7aaa70f2c92495d1285a6ccd:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
  - Target: `dom:v1:cc4270b499c891aaada06ca881d54af4f2de9539fc04c23512c1d18d763627f3:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
  - Target: `dom:v1:2827b593cded5a52ad668e3379df535a56468d5eb68e0d008c6513915b56a304:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
  - Target: `dom:v1:4caa4097d18b3bb72464be9399b4680d16808e7a2a9859d07d08439acb902eb7:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/paca/
  - Target: `dom:v1:633eeda252522ba55534bfb5bc83d51998210b4e34a0ad017cb3ce16d971aee8:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
  - Target: `dom:v1:0354a82138abdf2028a0226e15ca45634ba96dc71978a6e1bc32b4d6b0e98e84:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
  - Target: `dom:v1:5d6afb8909a31425fec426bf06f5dcbef136c0ed1863636e06bbade5d2282ef8:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
  - Target: `dom:v1:a8eb4af3e853732366028ab5bcc1520467765ee68a5f3c223c952ab77bec1dcc:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
  - Target: `dom:v1:4caa4097d18b3bb72464be9399b4680d16808e7a2a9859d07d08439acb902eb7:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
  - Target: `dom:v1:f085eb90a21ae57921d4898ac5bd48fbe4dd90bc29975e313e7e91e990988b76:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
  - Target: `dom:v1:327c589e3444f668f90b961080b7943fdb88f432015586cbfe600d1ad3dd26fc:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
  - Target: `dom:v1:6bbc04aba30921649d844ab88f53ea8b6a35ac77bd3d19a2088da30b775459f2:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/map/
  - Target: `dom:v1:78060e57455a8feb0a169a408114326085f07ff192854ae7b6b1b3656093dd86:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/resources/
  - Target: `dom:v1:8abbbd4635b5ed4fbf83c56cb8ab24ffefacb0cf2e7d16c37c27faa60afbf3b4:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/
  - Target: `dom:v1:c7fa69a9d166a9c9e39497f9963408cd533ab5fceca79d4285970c266b9a9253:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
  - Target: `dom:v1:cc4270b499c891aaada06ca881d54af4f2de9539fc04c23512c1d18d763627f3:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
  - Target: `dom:v1:c874b41a1f7473e15caac319df73740773e6411e01efb2d4c5410da17e42d393:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
  - Target: `dom:v1:682bdffcd2ba9a0c64a770c939aaecb1811830929dc6f056ac31c445bd7f5540:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
  - Target: `dom:v1:3b9fd35f8fced7c09b4d87474ae049f5d52fd735274c7c50b80465521f3456e5:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/start/
  - Target: `dom:v1:cb50a7ccb743b43d920822de803bb6761c22a1d7a096a143ba102f879f9da64b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/controls/
  - Target: `dom:v1:3d9917f3441895e00d17656c154b13f95f6a4374262bfd0e4253e22bec8cc597:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/
  - Target: `dom:v1:0bec608e67ab6693f6ac86a09119d40e82d5160478b2e08f289fa01747db9533:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
  - Target: `dom:v1:34eb00c5a0e64d3cabcb8a288ffd29cd012faf0a80fb921560d95ad2ac60cc77:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
  - Target: `dom:v1:c04b4c683df473c1c7fd04872018efb9dd1bc46e7aaa70f2c92495d1285a6ccd:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
  - Target: `dom:v1:036d6551a615eb676a11c99419aa91cdb169aa12cb8b3984fca045c0b0430a5d:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/
  - Target: `dom:v1:1c8dbd5389b3b694d1624054da05e4c8e4b485ae5b1b37eff09baa50ea45b7f9:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
  - Target: `dom:v1:7078acbc6e95dc028980c07c8126fcf5b0a3d03d7a58dd8167403cfc0ac53db7:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
  - Target: `dom:v1:3fd8e2433aee81ea5086d428cd5753db3d51cf478fd8af4d9e7a8d501096e6b0:/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
  - Target: `dom:v1:5780ec98068b106794dbd6c1f16612a41affa38a577dd0d65b2c52a54979eaf0:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
  - Target: `dom:v1:682bdffcd2ba9a0c64a770c939aaecb1811830929dc6f056ac31c445bd7f5540:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
  - Target: `dom:v1:7383b18d6589fccdabf347741229ea7c28f91df8b95cec104c863a3a62e0fb2a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
  - Target: `dom:v1:6174a278dbd974640ebbb61088ec3dfc76b511df3543be12933024e3aba3dbe2:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
  - Target: `dom:v1:cb6b0280448a4f01871d36e0314bee745c5a805be826f1626b94771c30e2fa04:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
  - Target: `dom:v1:7078acbc6e95dc028980c07c8126fcf5b0a3d03d7a58dd8167403cfc0ac53db7:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/
  - Target: `dom:v1:c7fa69a9d166a9c9e39497f9963408cd533ab5fceca79d4285970c266b9a9253:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/controls/
  - Target: `dom:v1:3d9917f3441895e00d17656c154b13f95f6a4374262bfd0e4253e22bec8cc597:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
  - Target: `dom:v1:cb8cd3765aa35d637607a53200f04def051bfc3dadccff810f54df5e132cda1a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
  - Target: `dom:v1:cb6b0280448a4f01871d36e0314bee745c5a805be826f1626b94771c30e2fa04:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/species/
  - Target: `dom:v1:70e1cc27387144a86c4c6583ade8e1cc260a8eb70d8f12424a805e7396312555:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/
  - Target: `dom:v1:d0ce771d7a2d43f432dd238494062a05a0abac0baa9b6dcfd93a0bf27364ee1b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
  - Target: `dom:v1:7bf3639b1b4721d6b47c7e64bc9d554c2f7e6e9f1169265f14e6eff3c82f0137:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/
  - Target: `dom:v1:774716e485799836770747dc33b7347d1c33a67f4aa7d9b36f82a0adc3c8fa77:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
  - Target: `dom:v1:cb8cd3765aa35d637607a53200f04def051bfc3dadccff810f54df5e132cda1a:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/start/
  - Target: `dom:v1:cb50a7ccb743b43d920822de803bb6761c22a1d7a096a143ba102f879f9da64b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
  - Target: `dom:v1:f085eb90a21ae57921d4898ac5bd48fbe4dd90bc29975e313e7e91e990988b76:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
  - Target: `dom:v1:1ad5067ceb9a362417aacff38c3d91a5140dabbe429144ac6c29a93149683b3c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
  - Target: `dom:v1:6bbc04aba30921649d844ab88f53ea8b6a35ac77bd3d19a2088da30b775459f2:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/
  - Target: `dom:v1:762fc6dc461e2e0b16fbcdd2ef9198f9f5bf5e1945907d1d8a20bdcadca44f7c:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
  - Target: `dom:v1:682bdffcd2ba9a0c64a770c939aaecb1811830929dc6f056ac31c445bd7f5540:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/wombat/
  - Target: `dom:v1:9a5bcb49bef33ba474fad61b2d83db9edf0828c9f65caa44da562e954f31667e:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
  - Target: `dom:v1:c5d21e9269ba3e0c0304caef8ebcb2cbfa59a028797c44c090ed9687b02460d9:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/wombat/
  - Target: `dom:v1:9a5bcb49bef33ba474fad61b2d83db9edf0828c9f65caa44da562e954f31667e:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
  - Target: `dom:v1:a8eb4af3e853732366028ab5bcc1520467765ee68a5f3c223c952ab77bec1dcc:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
  - Target: `dom:v1:6174a278dbd974640ebbb61088ec3dfc76b511df3543be12933024e3aba3dbe2:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/
  - Target: `dom:v1:0bec608e67ab6693f6ac86a09119d40e82d5160478b2e08f289fa01747db9533:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
  - Target: `dom:v1:5780ec98068b106794dbd6c1f16612a41affa38a577dd0d65b2c52a54979eaf0:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
  - Target: `dom:v1:7bf3639b1b4721d6b47c7e64bc9d554c2f7e6e9f1169265f14e6eff3c82f0137:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
  - Target: `dom:v1:1256d59047a8ac8e5a0abdb9cbdabf21bf1a453de17b3ef45c1a3ed2cc67b97a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT bc4a75 — https://mgifford.github.io/record-a-goose-sighting/search/
  - Target: `dom:v1:2650f829c943c4293b38db376d49fd0ebc3b26de145df439c321571e438a093c:/html[1]/body[1]/div[1]/main[1]/ul[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r68)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
  - Target: `dom:v1:4caa4097d18b3bb72464be9399b4680d16808e7a2a9859d07d08439acb902eb7:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
  - Target: `dom:v1:2827b593cded5a52ad668e3379df535a56468d5eb68e0d008c6513915b56a304:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
  - Target: `dom:v1:3b9fd35f8fced7c09b4d87474ae049f5d52fd735274c7c50b80465521f3456e5:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
  - Target: `dom:v1:0354a82138abdf2028a0226e15ca45634ba96dc71978a6e1bc32b4d6b0e98e84:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
  - Target: `dom:v1:fe9b54e216f3e1abfd057bf660720e2f2c29c7252f1a5aea6117bb977d7d83d1:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
  - Target: `dom:v1:0d11bb2473fe0f9815dcdf538805ec9a8ab620bcc2ef44e74a476cf812d64154:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
  - Target: `dom:v1:ce44da6f89a86d119842aa42560a7f439f34158f945801dc8db700b5b5e3df1c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
  - Target: `dom:v1:ce44da6f89a86d119842aa42560a7f439f34158f945801dc8db700b5b5e3df1c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/search/
  - Target: `dom:v1:2650f829c943c4293b38db376d49fd0ebc3b26de145df439c321571e438a093c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/settings/
  - Target: `dom:v1:061a538393e5bc9b96f87d0ab2cda25a52ddec8df45b3fe31c736581c00c10df:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
  - Target: `dom:v1:2bb0c4cfce00d1bed2237497e1f0d1413674c8a246c4227d1d0e404621710820:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
  - Target: `dom:v1:cb8cd3765aa35d637607a53200f04def051bfc3dadccff810f54df5e132cda1a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/map/
  - Target: `dom:v1:78060e57455a8feb0a169a408114326085f07ff192854ae7b6b1b3656093dd86:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
  - Target: `dom:v1:7bf3639b1b4721d6b47c7e64bc9d554c2f7e6e9f1169265f14e6eff3c82f0137:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
  - Target: `dom:v1:5d6afb8909a31425fec426bf06f5dcbef136c0ed1863636e06bbade5d2282ef8:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/reference/
  - Target: `dom:v1:c7fa69a9d166a9c9e39497f9963408cd533ab5fceca79d4285970c266b9a9253:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
  - Target: `dom:v1:3b9fd35f8fced7c09b4d87474ae049f5d52fd735274c7c50b80465521f3456e5:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/search/
  - Target: `dom:v1:2650f829c943c4293b38db376d49fd0ebc3b26de145df439c321571e438a093c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/
  - Target: `dom:v1:33747d3d1ae05ef40ab99d25ac99c6c424144d2e1b80d078b44f374e400f861f:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
  - Target: `dom:v1:2bb0c4cfce00d1bed2237497e1f0d1413674c8a246c4227d1d0e404621710820:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r66` | 686 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r111` | 529 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r73` | 413 |
| Equal Access | `style_focus_visible` | 388 |
| Equal Access | `aria_article_label_unique` | 53 |
| Equal Access | `text_quoted_correctly` | 50 |
| Equal Access | `style_color_misuse` | 49 |
| Equal Access | `style_highcontrast_visible` | 49 |
| Equal Access | `text_sensory_misuse` | 47 |
| Equal Access | `aria_content_in_landmark` | 46 |
| Equal Access | `element_attribute_deprecated` | 44 |
| Equal Access | `element_tabbable_visible` | 44 |
| Equal Access | `element_tabbable_role_valid` | 37 |
| Equal Access | `style_viewport_resizable` | 34 |
| Equal Access | `element_tabbable_unobscured` | 16 |
| … | 19 more engine/rule pairs | |

### Target disagreements

- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/lab/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/resources/: 3 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/species/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/learn/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/reference/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/paca/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/map/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/steps/start/: 3 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/experiments/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/hedgehog/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/steps/answers/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/results/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/reference/dataset/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/results/scenarios/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/settings/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/sightings/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/reference/methodology/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/results/methodology/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/reference/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/controls/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/wombat/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/statistics/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/search/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.

### Related but distinct

No target had two different failure mechanisms reported.

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [5effbb — Link in context is descriptive](https://www.w3.org/WAI/standards-guidelines/act/rules/5effbb/)

- W3C ACT rule: [5effbb](https://www.w3.org/WAI/standards-guidelines/act/rules/5effbb/) (proposed)
- WCAG: 2.4.4
- Engines mapped: sa11y
- Engines reporting: sa11y
- Findings: 100 across 100 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| sa11y | `LINK_STOPWORD` (verified) | 100 |

### [afw4f7 — Text has minimum contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/)

- W3C ACT rule: [afw4f7](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/) (proposed)
- WCAG: 1.4.3
- Engines mapped: axe, equalAccess, accesslint
- Engines reporting: accesslint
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

- Previous correlated issues: 23
- Current correlated issues: 0
- Persisting: 0
- Changed evidence (same page element, document changed): 0
- Newly observed: 0
- Not observed in this run: 23 (this is not the same as fixed)

### Not observed in this run

These findings were correlated previously and are absent now. Absence can come from a page change, an engine change, a mapping change or an execution-condition change; it does not by itself mean the problem was fixed.

- act:97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ (`dom:v1:8083378303a3d3bcaa6800bb6b17e5951fcd37e197369b7d8a4ee2f02531bdee:/html[1]/body[1]/main[1]/section[1]/button[1]`)
- act:97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ (`dom:v1:b6c4c162ad9938a08c4878d15ffab7af8f2126e3fcfc103709af8c0418b8c759:/html[1]/body[1]/main[1]/section[1]/p[1]/button[1]`)
- act:97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ (`dom:v1:b6c4c162ad9938a08c4878d15ffab7af8f2126e3fcfc103709af8c0418b8c759:/html[1]/body[1]/main[1]/section[1]/p[1]/button[2]`)
- act:97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ (`dom:v1:b6c4c162ad9938a08c4878d15ffab7af8f2126e3fcfc103709af8c0418b8c759:/html[1]/body[1]/main[1]/section[1]/p[1]/button[3]`)
- act:23a2a8 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ (`dom:v1:583ee9e5f31f0a5c01c97a6a7514e6d2f5f97d167a4fcfd8353137d44e5f3015:/html[1]/body[1]/main[1]/section[1]/img[1]`)
- act:23a2a8 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ (`dom:v1:5902db9591809f6ed9f1f3ca52802a9d437f206a602937e4aa7c9b424785f57a:/html[1]/body[1]/main[1]/section[1]/img[1]`)
- act:23a2a8 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ (`dom:v1:5902db9591809f6ed9f1f3ca52802a9d437f206a602937e4aa7c9b424785f57a:/html[1]/body[1]/main[1]/section[1]/img[2]`)
- act:97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/ (`dom:v1:f106beb7872548235adb453d8ab1db016e8fefe8939164cf64cee4a9382c5563:/html[1]/body[1]/main[1]/div[1]/button[1]`)
- act:c487ae — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/ (`dom:v1:70bf7a32e96c074b967a068503172a3ae17f576e4e2b89aeb98eda63523e47f1:/html[1]/body[1]/main[1]/section[1]/p[1]/a[1]`)
- act:23a2a8 — https://mgifford.github.io/record-a-goose-sighting/steps/end/ (`dom:v1:e21669e848a8db8741bbadbbcaaefa716f0b4d0def62cd851f2e4cdbe78abd04:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/img[1]`)
- act:23a2a8 — https://mgifford.github.io/record-a-goose-sighting/steps/end/ (`dom:v1:e21669e848a8db8741bbadbbcaaefa716f0b4d0def62cd851f2e4cdbe78abd04:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]/img[1]`)
- act:c487ae — https://mgifford.github.io/record-a-goose-sighting/steps/end/ (`dom:v1:e21669e848a8db8741bbadbbcaaefa716f0b4d0def62cd851f2e4cdbe78abd04:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[2]/p[1]/a[1]`)
- act:97a4e1 — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial (`dom:v1:64e8ce8f0aa7593af968172dd413afdd4c8383f6f2ff6723f3c1a07843c24c55:/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]`)
- act:97a4e1 — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced (`dom:v1:c7a6396f1b865d1e4e5fb6b1c042732d5635a07b2ca84e5eeec77fa2522b9b26:/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]`)
- act:97a4e1 — https://mgifford.github.io/record-a-goose-sighting/hedgehog/ (`dom:v1:64e8ce8f0aa7593af968172dd413afdd4c8383f6f2ff6723f3c1a07843c24c55:/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]`)
- act:e086e5 — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/ (`dom:v1:af0453d8a42588bfa3b72837c2a319e914e12554ef528ecfec61ef4bcc0ae918:/html[1]/body[1]/main[1]/section[1]/p[1]/input[1]`)
- act:97a4e1 — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial (`dom:v1:9d8725732d1b725f10a2b6f81bcb7835f4727b4bff30d44ead5eb85db3793adc:/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]`)
- act:97a4e1 — https://mgifford.github.io/record-a-goose-sighting/wombat/ (`dom:v1:9d8725732d1b725f10a2b6f81bcb7835f4727b4bff30d44ead5eb85db3793adc:/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]`)
- act:674b10 — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/ (`dom:v1:97a3225b3c69e993b5802364c30a1c4f64e2b2346f8aa22c5ef2e3a367eae0c8:/html[1]/body[1]/main[1]/div[1]/span[1]`)
- act:674b10 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ (`dom:v1:8083378303a3d3bcaa6800bb6b17e5951fcd37e197369b7d8a4ee2f02531bdee:/html[1]/body[1]/main[1]/section[1]/button[1]`)
- act:2779a5 — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ (`dom:v1:a662fa22ed0b9195e285df970f48348679644fc331b3c1ab87451afe004e3d70:/html[1]`)
- act:afw4f7 — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ (`dom:v1:a662fa22ed0b9195e285df970f48348679644fc331b3c1ab87451afe004e3d70:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/form[1]/div[1]/fieldset[1]/div[1]`)
- act:afw4f7 — https://mgifford.github.io/record-a-goose-sighting/steps/end/ (`dom:v1:e21669e848a8db8741bbadbbcaaefa716f0b4d0def62cd851f2e4cdbe78abd04:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[10]`)
