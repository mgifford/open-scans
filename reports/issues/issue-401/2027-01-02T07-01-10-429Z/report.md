# Scan Report: Complete audit - Report a Goose

- Issue: https://github.com/mgifford/open-scans/issues/401
- Submitted by: scheduled-scan
- Scanned at: 2027-01-02T07:01:08.825Z
- Engines requested: all supported engines
- Engines executed: axe, ALFA, Equal Access, AccessLint, Sa11y
- ⚠️ axe failed on 1 page(s): URL scan timeout exceeded
- ⚠️ ALFA failed on 1 page(s): URL scan timeout exceeded
- ⚠️ Equal Access failed on 1 page(s): URL scan timeout exceeded
- ⚠️ AccessLint failed on 1 page(s): URL scan timeout exceeded
- Observed engine versions: axe 4.14.1, ALFA 0.84.5, Equal Access 4.0.36, AccessLint 0.21.0, Sa11y 5.2.2
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 2009
- Unique reported occurrences: 2009
- Unique remediation opportunities: 22
- Reported potential failures: 2009
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 1874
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

- Scan duration: 31.8 minutes
- Total URLs submitted: 50
- Accepted public URLs: 50
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 **Dark mode:** 34 of 50 URLs (68%) support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 44 of 50 URLs (88%) support `prefers-reduced-motion: reduce`
  - 🔍 **More contrast (`prefers-contrast: more`):** 34 of 49 checked pages have styles for more contrast. 15 pages have none.
  - 🖥️ **Forced colors:** 49 of 50 URLs (98%) support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 51880 passed, 1660 failed, 19 cantTell, 2658 inapplicable
- axe outcomes: 53038 passed, 4 failed, 525 cantTell, 4400 inapplicable
- Equal Access outcomes: 77766 passed, 206 failed (206 unique, 0 duplicate), 694 cantTell, 0 inapplicable
- Equal Access items to review (not failures): 694 across 13 rule(s): style_focus_visible (388), text_quoted_correctly (54), style_color_misuse (49), style_highcontrast_visible (49), text_sensory_misuse (48), …
- AccessLint outcomes: 7764 passed, 38 failed (38 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 13 passed, 101 failed (101 unique, 0 duplicate), 113 warnings, 0 cantTell, 0 inapplicable
- Native warnings (not counted as WCAG failures): LINK_IDENTICAL_NAME (98), IMAGE_DECORATIVE (5), QA_FAKE_LIST (3), LINK_FILE_EXT (2), CONTRAST_WARNING_GRAPHIC (1), LINK_NEW_TAB (1), QA_FAKE_HEADING (1), QA_UNDERLINE (1), SVG_NO_ACCESSIBLE_NAME (1)
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 3 failed, 0 potential, 46 passed, 0 cantTell, 1 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 0 errors, 77 warnings, 5 suggestions, 1 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 2009
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 0 (0 ACT-verified, 0 inferred)
- Single-engine findings: 135; target disagreements: 49
- Related but distinct: 0; not comparable: 0

## Support for more contrast

**Recommendation: add support for `prefers-contrast: more`. Some pages do not respond when a visitor asks their system for more contrast.**

People with low vision, or anyone in bright light, can ask for more contrast in their system settings, for example with Increase contrast in macOS and iOS. Keep your default colours at AA and use stronger ones only when a visitor asks. WCAG 2.2 A and AA do not require this, so it is not counted as a failure.

34 of 49 checked pages have styles for more contrast. 15 pages have none.

In light mode, 698 of 3693 text elements that meet AA are below AAA (7:1, or 4.5:1 for large text). The colour pairs below affect the most text, so start there.

| Mode | Text colour | Background | Contrast now | Aim for | Text elements | Pages | Example element |
|---|---|---|---|---|---|---|---|
| light | #1d70b8 | #ffffff | 5.16:1 | 7:1 | 684 | 13 | `a[href$="resources/"]` |
| light | #1d70b8 | #f3f2f1 | 4.62:1 | 7:1 | 9 | 4 | `.govuk-body:nth-child(2) > .govuk-link` |
| light | #505a5f | #f3f2f1 | 6.32:1 | 7:1 | 2 | 1 | `.app-resource-meta.govuk-body-s:nth-child(4)` |
| light | #ffffff | #00703c | 6.2:1 | 7:1 | 2 | 1 | `.tag` |
| light | #1d70b8 | #fff7d6 | 4.8:1 | 7:1 | 1 | 1 | `.notice > a` |

```css
@media (prefers-contrast: more) {
  :root {
    /* Replace these with your own custom properties. Aim for 7:1, or
       4.5:1 for large text. Add a second set if you have a dark mode. */
    --text-muted: #333333;
    --link: #003d99;
    --border: #595959;
  }
}
```

[How to support more contrast](https://mgifford.github.io/ACCESSIBILITY.md/examples/COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.html#when-support-for-more-contrast-is-missing)

This checks whether styles exist, not whether they work. Text over images or gradients is not measured.

## 🔄 Changes Since Last Scan

- 🆕 **26 new unique issue(s)** detected for the first time in this scan
- ✅ **580 previously-tracked issue(s)** not detected in this scan (not necessarily resolved — see below)

### 🆕 New Issues

- **A11Y-f768da03** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-e4491af7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-7d1cd72e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-a2cca3d5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-2f0ba69f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-b9e5710e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-f00d9e24** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-96c36466** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-15415f8e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-7e4d4dd6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-2425f1d7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-34e28e53** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-e6bc465a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-ad68d027** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-cec45387** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-e0b39734** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-875cd30b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-94ca4549** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-819bb868** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-0180e9fd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-a5478bee** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-8b3676dc** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-f09505fa** `rule:reflow-risk|light` (reflowRisk) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-8a1f0920** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-be0b3531** `rule:reflow-risk|light` (reflowRisk) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-69671686** `rule:reflow-risk|light` (reflowRisk) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/

### ✅ Not Observed in This Scan

_Absence from this scan is not proof of resolution — the page may not have loaded, the rule may not have run, or the element may have moved. Retest and verify before closing the tracked issue._

- **A11Y-836dec2e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-26
- **A11Y-c03358a0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-26
- **A11Y-6a5a7abc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-26
- **A11Y-9868f607** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-26
- **A11Y-0c49f3f2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-26
- **A11Y-08459ba3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-26
- **A11Y-fdd6513f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-26
- **A11Y-3dfeb5b1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-26
- **A11Y-aecfbf1e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-26
- **A11Y-cf0f1585** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-26
- **A11Y-a5b83acc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-26
- **A11Y-296b9639** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-26
- **A11Y-f0729f72** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-26
- **A11Y-21518a6e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/ — last seen 2026-12-26
- **A11Y-04719406** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-174c5f81** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ab9d4d40** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-2c44b990** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-dfc68a43** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-397b04a8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-6fa9f7e7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-0f7b4a27** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-0bce0b75** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-7e26dce2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f368f327** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-68600894** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-039dac30** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-4e26ab51** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f2d974da** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-bb717fe5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-94a6003a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-88b0f59c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-6560cd52** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-cf76f70f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f5bb8628** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-cb194501** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-833caf3c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-aa365f07** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-14a293a6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-47583853** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-93906817** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-78802d35** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a0f19f6b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-56373e86** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-15e1fc60** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-2391ff5f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9f5e143f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d2276aa7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-8c03084f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ef4fca4c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-8b9ea6e2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-8cd4b0be** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-2ec7a891** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-b9da0f6f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-319cb93c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-83477cb1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-afffc6ff** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-4514943b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-2169b4a7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-8cafa6ed** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-682afa46** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ffa4aa1a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9739548f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-680a35e7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-cb60555b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a6f625bc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-e4f10aa8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-89aa96d2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-5218b95d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-46a70a5e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-4132b8a8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f5998ca6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a3030a51** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d92cffa7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d212e045** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-cc5d219b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-6101a355** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f14a4f0b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-86597c8a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-95dd9713** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-8703140c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-64c2ea55** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a8516cad** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d056316c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c4b6a3e7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f06b44f6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-8527e645** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d13fc4d0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-dca1312a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-1e4bddca** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-7af1ce8f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-44adf9b0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-b1184dc2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-5921e98a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-607f9088** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-eb4c4200** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-85412893** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-6c5ea0fc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-65950871** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-033269a1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-bd95c44c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9c2158e3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-59313a4b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-101c4d0b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-1c81f339** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d7efa952** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-8d265609** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d961d91e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f970488c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-84d2add0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-cb7744b4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-b4f93c22** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-0ac0b145** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-e02b92ce** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f1497e7c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ba54f459** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-2ce77e2b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-dae16a6b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-855763bf** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-841201eb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9556df26** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9fd721cd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d5bbf349** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-edc820a5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-0957d091** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-8c4702df** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ba94076a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ff194e53** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-1befe91e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a489d46a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ddf7b5d1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-2d94921b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-e97a010d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-14b4f3c3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-003e899f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-1aa94d8a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-217b4740** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a2071635** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c0501964** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-bf23fc62** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d6371716** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ed0fdc09** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-fbfd5e28** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9f3e3b3f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9d00b8e9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-eecf57d2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-05e7424d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-3c785bff** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-6d3d1417** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9bfb385f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-20156e2d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f09173fd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a6be7ab9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-7eae5ad6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-3c029027** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a67ae1bf** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c8b8e8c3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-58ca8617** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f5eda494** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a8b6b5b2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-4ffc1f43** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-58302885** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c0698699** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-861bc770** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-8a243cfa** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-52ba4524** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-152f7088** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-cbc2903b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-145d6e78** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-b38a0c83** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-94f8e7ca** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-b66f43f6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-b0da9b14** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-b053e3ec** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-e0866e6b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-8602d58f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-1fcb8654** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-46496d6e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-dbca89c9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a8d5d498** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-50030e9b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c02abac3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a32e29fd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-52f4041b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d96abde8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-1a2c8376** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-fad83fdd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-96e5e5f4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9c715be9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-3797aa80** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-5d4b8809** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-53cc3fac** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c501e9c7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a50b8768** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ddd9718b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-67edb760** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-e987a54f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-cc66f8cd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-54ef0189** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f980cba4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-6736b12b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-40bc9fcc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-90cb7e07** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a84b9486** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f25cb77f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c2af0cc0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-6b0c0844** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-08d33c2d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-1617f8b6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-853a4f50** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-e4e6a4a6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-984d1a70** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-2e025160** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-57614120** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-e91690e0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-bb2497a7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-e9e0a217** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c27a9128** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-b5eb2af4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a2bef79e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-64ba3757** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ddad6b4e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-3c7a3475** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-e30cf53a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d1a2c5c0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d1b6eddb** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f66362a0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-0f71320f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-e8f47c84** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-745107f6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-79bd1b33** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-eaba68b9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-43cd5105** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-295bbf76** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-3a36ae30** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a19d2256** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-255455d3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-01cc477d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-670869cf** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-4ce158f8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-32fcae43** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f0326877** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c28bacb0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-319544d8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-522df17f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-eb51694b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-1deed840** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f4f81ca6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-78986bac** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-cb3a73ee** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-30cd12b7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-47de588f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-0043f74d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-53d9e3d1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f8b420ef** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-0902fb95** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9fed15d7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-94e55db9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-1cf7b808** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-5f48f3bc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c0cad8a8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-84a940d3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ca9ee9b1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-fd3a6b6f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-af8a7acf** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-93b28e86** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d10223e1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ece8dd0b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-0a356764** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-61518e48** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-e15df90d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-4b0f12f0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c8023a6c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-77b4ec2c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-3a4d3044** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d1a76772** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d4303136** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-3e6a6902** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-850aeef6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-0cc225e6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-15243cea** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-3a5d52aa** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-4f01ebf4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-5eea3ead** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-5591d8c3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-333d8103** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-de65dc1a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-386c64a6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-509542dd** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-00fee1ef** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-5d3845b7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-951bf2ae** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-076b247c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-e979b5df** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-baa09145** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-94911899** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9139ef6b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9d4f68ef** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-73c4540f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-046e963a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-3e22bf7f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c009eb5d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-8776b69b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9d39b233** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-dd388a53** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-56b6f8d7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-83f6ba9c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9285a8fa** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-593f653e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-4fc81662** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ebcce89a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-1ea3ee75** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-16c93aa1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-04a72001** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f2d8f0e3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a596a59c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-7b95323f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-e00cdbdf** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-75c5be92** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-024cbe8a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ee84e337** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9cf5389b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-43b31c85** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-55998d0a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-45835055** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-856476d9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-1a13444b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-760e93ad** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c2bdaa23** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-3e1ff0ca** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-01b1b918** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-88ae4103** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-da2c648a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d476ba24** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-0366e750** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-72d1d8fb** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a202e0a0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-e454e813** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-eacd61d6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-68173436** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-b9dbaccc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-b8632ae2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-0a43cfe0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-99de962a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c03d124e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d65cb7e2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ce3bae53** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-fef95cd6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d6d24be3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-08e1910f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-1d71455f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f26f02d3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-eae39eb9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-aa7523ab** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-b82daeab** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-88a16689** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f63a0b98** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-5c9737d4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-009f9402** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-8e98d769** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-47773db2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9728b676** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ecb58d73** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9809cbba** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-bb9defc0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ffb9cb8d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ebc44b97** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-387be770** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-96210776** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-49da10b0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-781d200a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-7fc0c481** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-040cde93** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9b1e1e08** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-851d7c8c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-21831f2d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-89e693ef** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a8aca1b1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ff1140b1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-0739128c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-7076d9bf** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-3c66fc4e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d55ad72d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-887b53b2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-3f6b135d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-23fe7f64** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-fa32664e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-e8c1622e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-535f6a86** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9f39c937** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-2c231596** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-da285c6b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-b8a5b138** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-5e7cfce0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-93f78032** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a8e2ae37** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ece30e8d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-4bf4e570** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f2949afa** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-73dad1be** `aria_content_in_landmark` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ceddc7f1** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-cfcc0772** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-e500f066** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-6cc2ea7e** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f58a7bcc** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-0d3ddd36** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c226cb70** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c5ee4b0d** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-2668cf16** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-386c00b7** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-184f1b94** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-bd520296** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-cc0bfa5d** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a3948af5** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d224f0d9** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-99fe5508** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-60747018** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-1ae0db18** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c21c2722** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-05c873c2** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-4e380053** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-cf3da9b1** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-b345b291** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f50c62e1** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-856a6bad** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a95b602e** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c89cd495** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c9366086** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-2d7dd6e1** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-36d6edaf** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-6398c03e** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9eebf80a** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f9c64822** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-b9696e2d** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-87ea5f79** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-1ae04434** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-1729908d** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-7e8d5050** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-0d65c9b7** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-dba53c51** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ae1343d2** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-e3273072** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-95764528** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d436419e** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-4d2ed2ab** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-450d6cd7** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-2a399e8e** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-b8455f1e** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-99b537f9** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-21be410a** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-603027b5** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f214809b** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-74838d78** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-53caef59** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-bebf2ec0** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-eac0cfdf** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ccf108ba** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-85168f77** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-551f6ecb** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-4a980277** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f225307e** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a2fe86c9** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-5590bd6f** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d3b03947** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-7ae06f52** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d4a4f697** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-3df1ebf4** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-038c7734** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f8445db7** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-60c4d108** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-001077f0** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-32aa3689** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-8be7952b** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-739e8f97** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-dce877d7** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-cf42736c** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-14296e0c** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-0002fcb5** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-dbda51d2** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f0851894** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f03ec920** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-b5e80fec** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a92c2262** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f4cc5c4f** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c5fbd5c4** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-955a35cc** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-8b34d939** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-e114ea33** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-0374c951** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-27f0ed0e** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-2bca5798** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-959ff34d** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-95dd5cba** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-3914fbbc** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-e336281c** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-fbab43cf** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-15201c23** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-566e4431** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c9b1b3d6** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ba40ecdf** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-50406a96** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-980f4b1c** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a2d127e9** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a616cb6b** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-faf976ea** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-46c63344** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d238b95c** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-5dca29e2** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-77e7d8bb** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-54a10033** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-67e7428d** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-cc0291ef** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-480ff0c6** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-7d775931** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f6dffdb7** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-182ed5c4** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d411359f** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c610c57b** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-2b5fde31** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-675f1a0d** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f9eda3d8** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ce666da1** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-84a54003** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-281e5237** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-55ebd41f** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-fc1c83ae** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-bad904ef** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-3e44f169** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d3299bd0** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-2dc67947** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-564a07c0** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a15a7b1d** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-05dd9962** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-1416afc1** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-057a7158** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-4445ae6b** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9909f426** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-99ed8835** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-7f2dfb24** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-952d21a6** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-89b3c543** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-681f5add** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-b072efb2** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-3c14ac71** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-a262c0ac** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-12e1be28** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-74ea3c64** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-1d1def45** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-ca8f235e** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d55e1926** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-1fc55ce5** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-fb6525f5** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d633c45e** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-b58dcaf8** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-43c3bff5** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-4dd4b375** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-aebec5f7** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-4925806b** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-1127bec1** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d8d7d573** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-c775749d** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f444ab5a** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-8a2adc40** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-de10850b** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-07d2e32b** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-2fefb855** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-34e853bb** `aria_article_label_unique` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-222ee071** `LINK_STOPWORD` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-f26b7f38** `LINK_STOPWORD` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-55374c5f** `LINK_STOPWORD` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-57050ea0** `QA_IN_PAGE_LINK` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-4e38735c** `QA_IN_PAGE_LINK` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-38bd7329** `QA_IN_PAGE_LINK` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-0eb96e75** `QA_IN_PAGE_LINK` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d183b2aa** `QA_IN_PAGE_LINK` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-d6921914** `QA_IN_PAGE_LINK` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-9bf798f9** `QA_IN_PAGE_LINK` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-aae85cdf** `QA_IN_PAGE_LINK` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-46bbf109** `LINK_MAYBE_BUTTON` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26
- **A11Y-4a18672e** `QA_IN_PAGE_LINK` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/ — last seen 2026-12-26

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Total Unique | Page Title |
|---|---:|---:|---:|---:|---:|---|
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/answers/) | 0 | 602 | 3 | 0 | **605** | Answers - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/) | 0 | 242 | 35 | 0 | **277** | Fixture catalogue |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/resources/) | 0 | 154 | 3 | 0 | **157** | Accessibility learning resources and test sites - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/controls/) | 0 | 119 | 22 | 0 | **141** | Conforming controls and false-positive candidates |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/) | 0 | 69 | 1 | 0 | **70** | Animal reporting laboratory |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/start/) | 2 | 29 | 8 | 0 | **39** | Start page - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/explore/statistics/) | 2 | 16 | 12 | 5 | **35** | Wildlife statistics — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/) | 0 | 27 | 3 | 0 | **30** | Worksheet - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/journeys/reference/) | 0 | 18 | 8 | 1 | **27** | Journey research reference — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/) | 0 | 22 | 2 | 1 | **25** | Record a Goose Sighting — accessibility research playground |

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
| region | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/region) |
| landmark-unique | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/landmark-unique) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

✅ No recurring HTML patterns found across multiple pages. Each issue appears to be page-specific.

## 🧭 Pattern and Container Inventory

**1384 unique patterns** across 49 page(s) and 2094 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 1325 pattern(s) with selectors, 0 mixed, 58 HTML-only, 1 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Header/banner | 3 | 7 | 6 |
| Buttons | 2 | 2 | 2 |
| Footer | 7 | 206 | 36 |
| Document/page-level | 8 | 54 | 39 |
| Links | 3 | 79 | 44 |
| Lists | 7 | 7 | 1 |
| Main content | 1259 | 1400 | 41 |
| Navigation | 34 | 253 | 49 |
| Unassigned | 61 | 86 | 18 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Navigation (navigation) | LINK_STOPWORD | Sa11y | 48 | 48 | A11Y-PAT-69E84EBB7B3F |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 48 | 48 | A11Y-PAT-82B083E5FB3C |
| Navigation (navigation) | LINK_STOPWORD | Sa11y | 48 | 48 | A11Y-PAT-87104D4D91FA |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 48 | 48 | A11Y-PAT-9116DF540EC8 |
| Links (link) | aria_content_in_landmark | IBM Equal Access | 44 | 44 | A11Y-PAT-672F8DA2A7F2 |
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

_Showing the first 20 of 1384 patterns; see `patterns.csv` for all rows._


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
| https://mgifford.github.io/record-a-goose-sighting/ | https://mgifford.github.io/record-a-goose-sighting/ | OK | 200 | no | 18559 | 0 | 22 | 2 | 1 | 0 | Record a Goose Sighting — accessibility research playground |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/search/ | https://mgifford.github.io/record-a-goose-sighting/search/ | OK | 200 | no | 23286 | 0 | 9 | 3 | 1 | 0 | Search — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R68 (Elements with an explicit ARIA role have the required owned/child elements) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_child_valid, aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/settings/ | https://mgifford.github.io/record-a-goose-sighting/settings/ | OK | 200 | no | 29682 | 0 | 11 | 2 | 1 | 0 | Accessibility settings — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/ | https://mgifford.github.io/record-a-goose-sighting/explore/ | OK | 200 | no | 27681 | 0 | 13 | 2 | 1 | 0 | Explore fictional wildlife — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/journeys/ | https://mgifford.github.io/record-a-goose-sighting/journeys/ | OK | 200 | no | 27013 | 0 | 20 | 2 | 1 | 0 | User journeys — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/lab/ | https://mgifford.github.io/record-a-goose-sighting/lab/ | OK | 200 | no | 27707 | 0 | 69 | 1 | 0 | 0 | Animal reporting laboratory |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark |
| https://mgifford.github.io/record-a-goose-sighting/learn/ | https://mgifford.github.io/record-a-goose-sighting/learn/ | OK | 200 | no | 28085 | 0 | 12 | 2 | 1 | 0 | Learn about accessibility testing — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/results/ | https://mgifford.github.io/record-a-goose-sighting/results/ | OK | 200 | no | 29313 | 0 | 14 | 4 | 1 | 0 | Independent test results — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/reference/ | https://mgifford.github.io/record-a-goose-sighting/reference/ | OK | 200 | no | 29888 | 0 | 8 | 4 | 1 | 0 | Reference — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/steps/start/ | https://mgifford.github.io/record-a-goose-sighting/steps/start/ | OK | 200 | no | 30335 | 2 | 29 | 8 | 0 | 0 | Start page - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant, element_attribute_deprecated |
| https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/ | https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/ | OK | 200 | no | 30786 | 0 | 27 | 3 | 0 | 0 | Worksheet - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated |
| https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ | https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ | OK | 200 | no | 35249 | 0 | 242 | 35 | 0 | 0 | Fixture catalogue |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_article_label_unique, aria_content_in_landmark |
| https://mgifford.github.io/record-a-goose-sighting/resources/ | https://mgifford.github.io/record-a-goose-sighting/resources/ | OK | 200 | no | 34684 | 0 | 154 | 3 | 0 | 0 | Accessibility learning resources and test sites - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated |
| https://mgifford.github.io/record-a-goose-sighting/hedgehog/ | https://mgifford.github.io/record-a-goose-sighting/hedgehog/ | OK | 200 | no | 34306 | 0 | 6 | 1 | 0 | 0 | Report a hedgehog sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark |
| https://mgifford.github.io/record-a-goose-sighting/wombat/ | https://mgifford.github.io/record-a-goose-sighting/wombat/ | OK | 200 | no | 35083 | 0 | 6 | 1 | 0 | 0 | Report a wombat sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark |
| https://mgifford.github.io/record-a-goose-sighting/paca/ | https://mgifford.github.io/record-a-goose-sighting/paca/ | OK | 200 | no | 36010 | 0 | 6 | 1 | 0 | 0 | Report a paca sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark |
| https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/ | https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/ | OK | 200 | no | 36967 | 0 | 22 | 3 | 0 | 0 | Keyboard focus practice - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated |
| https://mgifford.github.io/record-a-goose-sighting/reference/methodology/ | https://mgifford.github.io/record-a-goose-sighting/reference/methodology/ | OK | 200 | no | 37878 | 0 | 8 | 3 | 1 | 0 | Research methodology — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/defects/ | https://mgifford.github.io/record-a-goose-sighting/defects/ | FAIL | - | no | 60002 | 0 | 0 | 0 | 0 | 0 | URL scan exceeded 60s timeout |
| https://mgifford.github.io/record-a-goose-sighting/controls/ | https://mgifford.github.io/record-a-goose-sighting/controls/ | OK | 200 | no | 40769 | 0 | 119 | 22 | 0 | 0 | Conforming controls and false-positive candidates |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_article_label_unique, aria_content_in_landmark |
| https://mgifford.github.io/record-a-goose-sighting/steps/answers/ | https://mgifford.github.io/record-a-goose-sighting/steps/answers/ | OK | 200 | no | 45750 | 0 | 602 | 3 | 0 | 0 | Answers - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated |
| https://mgifford.github.io/record-a-goose-sighting/reference/dataset/ | https://mgifford.github.io/record-a-goose-sighting/reference/dataset/ | OK | 200 | no | 39635 | 0 | 11 | 3 | 1 | 0 | Dataset provenance — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/ | https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/ | OK | 200 | no | 39983 | 0 | 8 | 8 | 1 | 0 | Axis scale experiment — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, figure_label_exists |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/sightings/ | https://mgifford.github.io/record-a-goose-sighting/explore/sightings/ | OK | 200 | no | 46594 | 0 | 8 | 3 | 1 | 0 | Browse wildlife observations — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/ | https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/ | OK | 200 | no | 39483 | 0 | 8 | 8 | 1 | 0 | Chart naming experiment — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, figure_label_exists, svg_graphics_labelled |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/ | https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/ | OK | 200 | no | 39810 | 0 | 8 | 8 | 1 | 0 | Colour and series identification experiment — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, figure_label_exists |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/ | https://mgifford.github.io/record-a-goose-sighting/explore/experiments/ | OK | 200 | no | 39212 | 0 | 8 | 2 | 1 | 0 | Visualisation experiments — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/species/ | https://mgifford.github.io/record-a-goose-sighting/explore/species/ | OK | 200 | no | 39455 | 0 | 12 | 2 | 1 | 0 | Species information — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/ | https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/ | OK | 200 | no | 39486 | 0 | 8 | 7 | 1 | 0 | Hover-only values experiment — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, figure_label_exists |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/map/ | https://mgifford.github.io/record-a-goose-sighting/explore/map/ | OK | 200 | no | 40100 | 0 | 13 | 6 | 1 | 0 | Wildlife sightings map — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/statistics/ | https://mgifford.github.io/record-a-goose-sighting/explore/statistics/ | OK | 200 | no | 39829 | 2 | 16 | 12 | 5 | 0 | Wildlife statistics — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R56 (Landmarks with the same role are distinguishable by their accessible name) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_landmark_name_unique, aria_region_label_unique, element_attribute_deprecated, element_tabbable_role_valid, figure_label_exists |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/landmark-unique |
| https://mgifford.github.io/record-a-goose-sighting/journeys/reference/ | https://mgifford.github.io/record-a-goose-sighting/journeys/reference/ | OK | 200 | no | 40212 | 0 | 18 | 8 | 1 | 0 | Journey research reference — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/ | https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/ | OK | 200 | no | 39230 | 0 | 8 | 2 | 1 | 0 | Accessibility testing limitations — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/ | https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/ | OK | 200 | no | 39104 | 0 | 8 | 3 | 1 | 0 | AI-assisted accessibility evaluation — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/ | https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/ | OK | 200 | no | 38959 | 0 | 8 | 2 | 1 | 0 | Assistive technology testing — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/ | https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/ | OK | 200 | no | 38913 | 0 | 8 | 2 | 1 | 0 | Manual accessibility testing — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/ | https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/ | OK | 200 | no | 38842 | 0 | 8 | 2 | 1 | 0 | Training exercises — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/results/methodology/ | https://mgifford.github.io/record-a-goose-sighting/results/methodology/ | OK | 200 | no | 38612 | 0 | 8 | 2 | 1 | 0 | Result methodology — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/results/scenarios/ | https://mgifford.github.io/record-a-goose-sighting/results/scenarios/ | OK | 200 | no | 39395 | 0 | 8 | 3 | 1 | 0 | Scenario coverage — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/ | https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/ | OK | 200 | no | 39694 | 0 | 8 | 2 | 1 | 0 | Scenario reference — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ | https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ | OK | 200 | no | 38869 | 0 | 3 | 1 | 0 | 0 | Garden recording: display settings |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark |
| https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/ | https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/ | OK | 200 | no | 38797 | 0 | 4 | 1 | 0 | 0 | Forced colours focus indicators |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark |
| https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/ | https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/ | OK | 200 | no | 38593 | 0 | 4 | 1 | 0 | 0 | Reduced motion preference |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark |
| https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/ | https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/ | OK | 200 | no | 39236 | 0 | 10 | 2 | 1 | 0 | Report a goose sighting — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha | https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha | OK | 200 | no | 38631 | 0 | 5 | 1 | 0 | 0 | Choose a session - Wildlife observation service |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark |
| https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/ | https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/ | OK | 200 | no | 39048 | 0 | 10 | 2 | 1 | 0 | Book a wildlife observation session — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/ | https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/ | OK | 200 | no | 39055 | 0 | 13 | 2 | 1 | 0 | Report a sighting in a component framework — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/ | https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/ | OK | 200 | no | 38934 | 0 | 10 | 2 | 1 | 0 | Explore wildlife statistics — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/ | https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/ | OK | 200 | no | 38879 | 0 | 10 | 2 | 1 | 0 | Find a service or reference — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/ | https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/ | OK | 200 | no | 38945 | 0 | 10 | 2 | 1 | 0 | Change accessibility preferences — task instructions — Record a Goose Sighting |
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

*... and 62 more failures for this rule*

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

*... and 21 more failures for this rule*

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

*... and 88 more failures for this rule*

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
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[2]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[2]/a[3]/text()[1]`

*... and 274 more failures for this rule*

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

- axe failed on 1 page(s); its results are partial.
- ALFA failed on 1 page(s); its results are partial.
- Equal Access failed on 1 page(s); its results are partial.
- AccessLint failed on 1 page(s); its results are partial.
- Sa11y records rule identifiers only for failures, so a rule's execution is unknown unless it failed.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 2009
- Correlated issues (2+ engines, same resolved target): 0
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 0
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 135
- Related but distinct findings: 0
- Target disagreements: 49
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 1874

### Observations per page and engine

| Page | accesslint | alfa | axe | equalAccess | sa11y |
|:---|---:---:|---:|---:|---:|---:|
| https://mgifford.github.io/record-a-goose-sighting/steps/answers/ | 0 | 602 | 0 | 3 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ | 0 | 242 | 0 | 35 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/resources/ | 0 | 154 | 0 | 3 | 3 |
| https://mgifford.github.io/record-a-goose-sighting/controls/ | 0 | 119 | 0 | 22 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/lab/ | 0 | 69 | 0 | 1 | 2 |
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
| https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/ | 1 | 10 | 0 | 2 | 2 |

### Correlated findings

No two engines reported the same failure mechanism on the same resolved target in this scan.

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/
  - Target: `dom:v1:0bec608e67ab6693f6ac86a09119d40e82d5160478b2e08f289fa01747db9533:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/paca/
  - Target: `dom:v1:633eeda252522ba55534bfb5bc83d51998210b4e34a0ad017cb3ce16d971aee8:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/resources/
  - Target: `dom:v1:8abbbd4635b5ed4fbf83c56cb8ab24ffefacb0cf2e7d16c37c27faa60afbf3b4:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
  - Target: `dom:v1:0d11bb2473fe0f9815dcdf538805ec9a8ab620bcc2ef44e74a476cf812d64154:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
  - Target: `dom:v1:ce44da6f89a86d119842aa42560a7f439f34158f945801dc8db700b5b5e3df1c:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
  - Target: `dom:v1:7bf3639b1b4721d6b47c7e64bc9d554c2f7e6e9f1169265f14e6eff3c82f0137:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
  - Target: `dom:v1:036d6551a615eb676a11c99419aa91cdb169aa12cb8b3984fca045c0b0430a5d:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
  - Target: `dom:v1:6174a278dbd974640ebbb61088ec3dfc76b511df3543be12933024e3aba3dbe2:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/reference/
  - Target: `dom:v1:c7fa69a9d166a9c9e39497f9963408cd533ab5fceca79d4285970c266b9a9253:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/search/
  - Target: `dom:v1:cfc8419f44fdf9c6340d0a89a923419135559d83e3b2e75f9724a97c00d4971e:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/species/
  - Target: `dom:v1:70e1cc27387144a86c4c6583ade8e1cc260a8eb70d8f12424a805e7396312555:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
  - Target: `dom:v1:327c589e3444f668f90b961080b7943fdb88f432015586cbfe600d1ad3dd26fc:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
  - Target: `dom:v1:0afc582644d4169103ee748e986000554812c67290ce144964c2baa54927f673:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
  - Target: `dom:v1:7bf3639b1b4721d6b47c7e64bc9d554c2f7e6e9f1169265f14e6eff3c82f0137:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
  - Target: `dom:v1:fe9b54e216f3e1abfd057bf660720e2f2c29c7252f1a5aea6117bb977d7d83d1:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/
  - Target: `dom:v1:008612772fc92106f712cd86c6dee5fd63759b6c2e1bfefb82c9d90f4d15995b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
  - Target: `dom:v1:0d11bb2473fe0f9815dcdf538805ec9a8ab620bcc2ef44e74a476cf812d64154:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
  - Target: `dom:v1:1256d59047a8ac8e5a0abdb9cbdabf21bf1a453de17b3ef45c1a3ed2cc67b97a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
  - Target: `dom:v1:ae60d47f44f4f706d699df092e980423fa1dd5a8e4c727733a66f4b4a7c7c345:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/
  - Target: `dom:v1:c7fa69a9d166a9c9e39497f9963408cd533ab5fceca79d4285970c266b9a9253:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/search/
  - Target: `dom:v1:cfc8419f44fdf9c6340d0a89a923419135559d83e3b2e75f9724a97c00d4971e:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
  - Target: `dom:v1:cb8cd3765aa35d637607a53200f04def051bfc3dadccff810f54df5e132cda1a:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
  - Target: `dom:v1:682bdffcd2ba9a0c64a770c939aaecb1811830929dc6f056ac31c445bd7f5540:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/
  - Target: `dom:v1:0bec608e67ab6693f6ac86a09119d40e82d5160478b2e08f289fa01747db9533:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
  - Target: `dom:v1:cc4270b499c891aaada06ca881d54af4f2de9539fc04c23512c1d18d763627f3:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/
  - Target: `dom:v1:008612772fc92106f712cd86c6dee5fd63759b6c2e1bfefb82c9d90f4d15995b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
  - Target: `dom:v1:c04b4c683df473c1c7fd04872018efb9dd1bc46e7aaa70f2c92495d1285a6ccd:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/
  - Target: `dom:v1:d0ce771d7a2d43f432dd238494062a05a0abac0baa9b6dcfd93a0bf27364ee1b:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/wombat/
  - Target: `dom:v1:c42a6541784e94aeb57b9a6417929d9abd60fec5e60535285dfd397bbb0560b4:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/
  - Target: `dom:v1:33747d3d1ae05ef40ab99d25ac99c6c424144d2e1b80d078b44f374e400f861f:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/
  - Target: `dom:v1:762fc6dc461e2e0b16fbcdd2ef9198f9f5bf5e1945907d1d8a20bdcadca44f7c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
  - Target: `dom:v1:5d6afb8909a31425fec426bf06f5dcbef136c0ed1863636e06bbade5d2282ef8:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/
  - Target: `dom:v1:d0ce771d7a2d43f432dd238494062a05a0abac0baa9b6dcfd93a0bf27364ee1b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
  - Target: `dom:v1:fe9b54e216f3e1abfd057bf660720e2f2c29c7252f1a5aea6117bb977d7d83d1:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
  - Target: `dom:v1:4caa4097d18b3bb72464be9399b4680d16808e7a2a9859d07d08439acb902eb7:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
  - Target: `dom:v1:5d6afb8909a31425fec426bf06f5dcbef136c0ed1863636e06bbade5d2282ef8:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
  - Target: `dom:v1:327c589e3444f668f90b961080b7943fdb88f432015586cbfe600d1ad3dd26fc:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/map/
  - Target: `dom:v1:78060e57455a8feb0a169a408114326085f07ff192854ae7b6b1b3656093dd86:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
  - Target: `dom:v1:1ad5067ceb9a362417aacff38c3d91a5140dabbe429144ac6c29a93149683b3c:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT bc4a75 — https://mgifford.github.io/record-a-goose-sighting/search/
  - Target: `dom:v1:cfc8419f44fdf9c6340d0a89a923419135559d83e3b2e75f9724a97c00d4971e:/html[1]/body[1]/div[1]/main[1]/ul[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r68)
  - No comparable rule: Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
  - Target: `dom:v1:2bb0c4cfce00d1bed2237497e1f0d1413674c8a246c4227d1d0e404621710820:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
  - Target: `dom:v1:2827b593cded5a52ad668e3379df535a56468d5eb68e0d008c6513915b56a304:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
  - Target: `dom:v1:9122487653346dc187d2e132fc45f3263f318aea87dcdb66243982b00245ed7e:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/
  - Target: `dom:v1:c7fa69a9d166a9c9e39497f9963408cd533ab5fceca79d4285970c266b9a9253:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
  - Target: `dom:v1:c5d21e9269ba3e0c0304caef8ebcb2cbfa59a028797c44c090ed9687b02460d9:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/
  - Target: `dom:v1:33747d3d1ae05ef40ab99d25ac99c6c424144d2e1b80d078b44f374e400f861f:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/search/
  - Target: `dom:v1:cfc8419f44fdf9c6340d0a89a923419135559d83e3b2e75f9724a97c00d4971e:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
  - Target: `dom:v1:2827b593cded5a52ad668e3379df535a56468d5eb68e0d008c6513915b56a304:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
  - Target: `dom:v1:6bbc04aba30921649d844ab88f53ea8b6a35ac77bd3d19a2088da30b775459f2:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
  - Target: `dom:v1:4caa4097d18b3bb72464be9399b4680d16808e7a2a9859d07d08439acb902eb7:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
  - Target: `dom:v1:34eb00c5a0e64d3cabcb8a288ffd29cd012faf0a80fb921560d95ad2ac60cc77:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/controls/
  - Target: `dom:v1:edd28bfeee983c474390510569079f8f56f7d16808b10972c5fae767239b87cc:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
  - Target: `dom:v1:34eb00c5a0e64d3cabcb8a288ffd29cd012faf0a80fb921560d95ad2ac60cc77:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
  - Target: `dom:v1:6174a278dbd974640ebbb61088ec3dfc76b511df3543be12933024e3aba3dbe2:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
  - Target: `dom:v1:cef64e60105afa1aa598804a30be6bed4b5db02c23b59b15f7ceff3a20edeb22:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
  - Target: `dom:v1:f085eb90a21ae57921d4898ac5bd48fbe4dd90bc29975e313e7e91e990988b76:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
  - Target: `dom:v1:965ae8eece2b10443b3ec88019dc5bdd4f5c7375ae93035bdec6f2c473273df9:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/species/
  - Target: `dom:v1:70e1cc27387144a86c4c6583ade8e1cc260a8eb70d8f12424a805e7396312555:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
  - Target: `dom:v1:cb8cd3765aa35d637607a53200f04def051bfc3dadccff810f54df5e132cda1a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/controls/
  - Target: `dom:v1:edd28bfeee983c474390510569079f8f56f7d16808b10972c5fae767239b87cc:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
  - Target: `dom:v1:7078acbc6e95dc028980c07c8126fcf5b0a3d03d7a58dd8167403cfc0ac53db7:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
  - Target: `dom:v1:a8eb4af3e853732366028ab5bcc1520467765ee68a5f3c223c952ab77bec1dcc:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
  - Target: `dom:v1:4caa4097d18b3bb72464be9399b4680d16808e7a2a9859d07d08439acb902eb7:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
  - Target: `dom:v1:2bb0c4cfce00d1bed2237497e1f0d1413674c8a246c4227d1d0e404621710820:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
  - Target: `dom:v1:0d8b939b90e09f7a9e85fbe735378d88252a2215465c784cc02638076db45cc4:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
  - Target: `dom:v1:7078acbc6e95dc028980c07c8126fcf5b0a3d03d7a58dd8167403cfc0ac53db7:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/map/
  - Target: `dom:v1:78060e57455a8feb0a169a408114326085f07ff192854ae7b6b1b3656093dd86:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
  - Target: `dom:v1:9122487653346dc187d2e132fc45f3263f318aea87dcdb66243982b00245ed7e:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/settings/
  - Target: `dom:v1:061a538393e5bc9b96f87d0ab2cda25a52ddec8df45b3fe31c736581c00c10df:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/
  - Target: `dom:v1:56d772e0bf5c41e752c51f1cd5a65365c597a1f6a530508e5f6c325f496e23c4:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/start/
  - Target: `dom:v1:cb50a7ccb743b43d920822de803bb6761c22a1d7a096a143ba102f879f9da64b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
  - Target: `dom:v1:b81e80416d06372c1925ef973458c52bc1997838b4498bfd75ca20d711d3effc:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
  - Target: `dom:v1:c04b4c683df473c1c7fd04872018efb9dd1bc46e7aaa70f2c92495d1285a6ccd:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
  - Target: `dom:v1:0d11bb2473fe0f9815dcdf538805ec9a8ab620bcc2ef44e74a476cf812d64154:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/
  - Target: `dom:v1:56d772e0bf5c41e752c51f1cd5a65365c597a1f6a530508e5f6c325f496e23c4:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
  - Target: `dom:v1:965ae8eece2b10443b3ec88019dc5bdd4f5c7375ae93035bdec6f2c473273df9:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
  - Target: `dom:v1:1ad5067ceb9a362417aacff38c3d91a5140dabbe429144ac6c29a93149683b3c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
  - Target: `dom:v1:5780ec98068b106794dbd6c1f16612a41affa38a577dd0d65b2c52a54979eaf0:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
  - Target: `dom:v1:f085eb90a21ae57921d4898ac5bd48fbe4dd90bc29975e313e7e91e990988b76:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
  - Target: `dom:v1:6bbc04aba30921649d844ab88f53ea8b6a35ac77bd3d19a2088da30b775459f2:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
  - Target: `dom:v1:5780ec98068b106794dbd6c1f16612a41affa38a577dd0d65b2c52a54979eaf0:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
  - Target: `dom:v1:3fd8e2433aee81ea5086d428cd5753db3d51cf478fd8af4d9e7a8d501096e6b0:/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
  - Target: `dom:v1:ce44da6f89a86d119842aa42560a7f439f34158f945801dc8db700b5b5e3df1c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
  - Target: `dom:v1:cc4270b499c891aaada06ca881d54af4f2de9539fc04c23512c1d18d763627f3:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
  - Target: `dom:v1:ae60d47f44f4f706d699df092e980423fa1dd5a8e4c727733a66f4b4a7c7c345:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
  - Target: `dom:v1:5d6afb8909a31425fec426bf06f5dcbef136c0ed1863636e06bbade5d2282ef8:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
  - Target: `dom:v1:f085eb90a21ae57921d4898ac5bd48fbe4dd90bc29975e313e7e91e990988b76:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/resources/
  - Target: `dom:v1:8abbbd4635b5ed4fbf83c56cb8ab24ffefacb0cf2e7d16c37c27faa60afbf3b4:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
  - Target: `dom:v1:a8eb4af3e853732366028ab5bcc1520467765ee68a5f3c223c952ab77bec1dcc:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/settings/
  - Target: `dom:v1:061a538393e5bc9b96f87d0ab2cda25a52ddec8df45b3fe31c736581c00c10df:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/settings/
  - Target: `dom:v1:061a538393e5bc9b96f87d0ab2cda25a52ddec8df45b3fe31c736581c00c10df:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
  - Target: `dom:v1:036d6551a615eb676a11c99419aa91cdb169aa12cb8b3984fca045c0b0430a5d:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
  - Target: `dom:v1:6bbc04aba30921649d844ab88f53ea8b6a35ac77bd3d19a2088da30b775459f2:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/results/
  - Target: `dom:v1:56d772e0bf5c41e752c51f1cd5a65365c597a1f6a530508e5f6c325f496e23c4:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
  - Target: `dom:v1:3b9fd35f8fced7c09b4d87474ae049f5d52fd735274c7c50b80465521f3456e5:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
  - Target: `dom:v1:0afc582644d4169103ee748e986000554812c67290ce144964c2baa54927f673:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/map/
  - Target: `dom:v1:78060e57455a8feb0a169a408114326085f07ff192854ae7b6b1b3656093dd86:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
  - Target: `dom:v1:682bdffcd2ba9a0c64a770c939aaecb1811830929dc6f056ac31c445bd7f5540:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
  - Target: `dom:v1:2bb0c4cfce00d1bed2237497e1f0d1413674c8a246c4227d1d0e404621710820:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/
  - Target: `dom:v1:762fc6dc461e2e0b16fbcdd2ef9198f9f5bf5e1945907d1d8a20bdcadca44f7c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
  - Target: `dom:v1:6174a278dbd974640ebbb61088ec3dfc76b511df3543be12933024e3aba3dbe2:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/resources/
  - Target: `dom:v1:8abbbd4635b5ed4fbf83c56cb8ab24ffefacb0cf2e7d16c37c27faa60afbf3b4:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
  - Target: `dom:v1:cef64e60105afa1aa598804a30be6bed4b5db02c23b59b15f7ceff3a20edeb22:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
  - Target: `dom:v1:c5d21e9269ba3e0c0304caef8ebcb2cbfa59a028797c44c090ed9687b02460d9:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/
  - Target: `dom:v1:33747d3d1ae05ef40ab99d25ac99c6c424144d2e1b80d078b44f374e400f861f:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
  - Target: `dom:v1:3fd8e2433aee81ea5086d428cd5753db3d51cf478fd8af4d9e7a8d501096e6b0:/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
  - Target: `dom:v1:3b9fd35f8fced7c09b4d87474ae049f5d52fd735274c7c50b80465521f3456e5:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/wombat/
  - Target: `dom:v1:c42a6541784e94aeb57b9a6417929d9abd60fec5e60535285dfd397bbb0560b4:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
  - Target: `dom:v1:c5d21e9269ba3e0c0304caef8ebcb2cbfa59a028797c44c090ed9687b02460d9:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/paca/
  - Target: `dom:v1:633eeda252522ba55534bfb5bc83d51998210b4e34a0ad017cb3ce16d971aee8:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
  - Target: `dom:v1:5780ec98068b106794dbd6c1f16612a41affa38a577dd0d65b2c52a54979eaf0:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/
  - Target: `dom:v1:762fc6dc461e2e0b16fbcdd2ef9198f9f5bf5e1945907d1d8a20bdcadca44f7c:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/species/
  - Target: `dom:v1:70e1cc27387144a86c4c6583ade8e1cc260a8eb70d8f12424a805e7396312555:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
  - Target: `dom:v1:3b9fd35f8fced7c09b4d87474ae049f5d52fd735274c7c50b80465521f3456e5:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
  - Target: `dom:v1:0afc582644d4169103ee748e986000554812c67290ce144964c2baa54927f673:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
  - Target: `dom:v1:b81e80416d06372c1925ef973458c52bc1997838b4498bfd75ca20d711d3effc:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
  - Target: `dom:v1:cef64e60105afa1aa598804a30be6bed4b5db02c23b59b15f7ceff3a20edeb22:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
  - Target: `dom:v1:2827b593cded5a52ad668e3379df535a56468d5eb68e0d008c6513915b56a304:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
  - Target: `dom:v1:7bf3639b1b4721d6b47c7e64bc9d554c2f7e6e9f1169265f14e6eff3c82f0137:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
  - Target: `dom:v1:327c589e3444f668f90b961080b7943fdb88f432015586cbfe600d1ad3dd26fc:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
  - Target: `dom:v1:7078acbc6e95dc028980c07c8126fcf5b0a3d03d7a58dd8167403cfc0ac53db7:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/start/
  - Target: `dom:v1:cb50a7ccb743b43d920822de803bb6761c22a1d7a096a143ba102f879f9da64b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
  - Target: `dom:v1:ce44da6f89a86d119842aa42560a7f439f34158f945801dc8db700b5b5e3df1c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
  - Target: `dom:v1:b81e80416d06372c1925ef973458c52bc1997838b4498bfd75ca20d711d3effc:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
  - Target: `dom:v1:1ad5067ceb9a362417aacff38c3d91a5140dabbe429144ac6c29a93149683b3c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
  - Target: `dom:v1:0d8b939b90e09f7a9e85fbe735378d88252a2215465c784cc02638076db45cc4:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
  - Target: `dom:v1:34eb00c5a0e64d3cabcb8a288ffd29cd012faf0a80fb921560d95ad2ac60cc77:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
  - Target: `dom:v1:1256d59047a8ac8e5a0abdb9cbdabf21bf1a453de17b3ef45c1a3ed2cc67b97a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
  - Target: `dom:v1:cc4270b499c891aaada06ca881d54af4f2de9539fc04c23512c1d18d763627f3:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/
  - Target: `dom:v1:0bec608e67ab6693f6ac86a09119d40e82d5160478b2e08f289fa01747db9533:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
  - Target: `dom:v1:cb8cd3765aa35d637607a53200f04def051bfc3dadccff810f54df5e132cda1a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/start/
  - Target: `dom:v1:cb50a7ccb743b43d920822de803bb6761c22a1d7a096a143ba102f879f9da64b:/html[1]/body[1]/div[1]/main[1]/div[1]/div[2]/aside[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
  - Target: `dom:v1:682bdffcd2ba9a0c64a770c939aaecb1811830929dc6f056ac31c445bd7f5540:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
  - Target: `dom:v1:ae60d47f44f4f706d699df092e980423fa1dd5a8e4c727733a66f4b4a7c7c345:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/
  - Target: `dom:v1:d0ce771d7a2d43f432dd238494062a05a0abac0baa9b6dcfd93a0bf27364ee1b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r66` | 698 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r111` | 531 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r73` | 422 |
| Equal Access | `aria_article_label_unique` | 55 |
| Equal Access | `aria_content_in_landmark` | 46 |
| Equal Access | `element_attribute_deprecated` | 44 |
| Equal Access | `element_tabbable_role_valid` | 37 |
| Equal Access | `figure_label_exists` | 10 |
| Equal Access | `aria_role_redundant` | 7 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r57` | 5 |
| AccessLint | `landmarks/landmark-unique` | 4 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r78` | 2 |
| axe | `landmark-unique` | 2 |
| axe | `region` | 2 |
| Equal Access | `aria_landmark_name_unique` | 2 |
| … | 6 more engine/rule pairs | |

### Target disagreements

- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/paca/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/resources/: 3 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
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

- Previous correlated issues: 0
- Current correlated issues: 0
- Persisting: 0
- Changed evidence (same page element, document changed): 0
- Newly observed: 0
- Not observed in this run: 0 (this is not the same as fixed)
