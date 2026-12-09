# User Personalization Accessibility Review — Open Scans

**Date:** 2026-12-09
**Scope:** `https://mgifford.github.io/open-scans/` — `index.html`, `reports.html`,
`trends.html`, and generated report pages. The current report template was also
rendered locally from this checkout (`scripts/render-report-fixture.mjs`) so that
the review is not limited to old published artifacts.
**Guidance:** [User Personalization and Accessibility Best Practices](https://mgifford.github.io/ACCESSIBILITY.md/examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.html)
(ACCESSIBILITY.md, fetched 2026-12-09). This is a WCAG 2.2 Level AA baseline review,
not a conformance assessment.
**Prepared by:** an AI agent (DeepSeek Harness) using the repository's
`accessibility-general` and `user-personalization` skills. Measurements are
reproducible; see the method appendix.

> **Implementation status (2026-12-09):** findings F1–F9 and G1–G2 were
> addressed on `feat/display-preferences` (PR #475, CI passing). The rest of this
> document records the pre-change evidence; the closing "Implementation status"
> section records what changed and what is still unverified.

---

## Verdict

Open Scans has a **theme toggle**, not yet a **preference system**. The control is
keyboard-operable and the report template is axe-clean in both themes, but the
implementation does not match the new guidance on preference precedence, scope,
storage, or theme quality:

- there is no **System** state and no **Reset**, so an explicit choice can never
  be undone and later OS changes are ignored;
- the preference is **not site-wide**: `reports.html` is light-only, and report
  pages read a different storage key;
- the author-provided **dark theme fails contrast** on `trends.html` and on the
  stats chart;
- the report page's preference script is **fragile when storage is unavailable**
  and takes other report controls down with it;
- there is no `prefers-contrast` handling and no `color-scheme` declaration.

No overlay, no analytics, and no preference transmission were found. The site
does not claim that its theme control makes anything conformant, which the
guidance explicitly requires.

---

## Findings summary

| # | Severity | Finding | Reference |
|---|---|---|---|
| F1 | **Serious** | No System/Default or Reset; first visit freezes the OS setting; index/trends ignore later OS changes | Guidance §3, §5, §7 |
| F2 | **Serious** | Theme preference is not site-wide: `reports.html` has no theme; report pages use a second key | Guidance §17, §18 |
| F3 | **Serious** | Dark theme is not independently accessible: 49 nodes at 2.71:1 on trends; chart labels at 2.71:1 on the home page | 1.4.3 |
| F4 | **Moderate** | Unguarded `localStorage.getItem` aborts the report script; filters, deep links, downloads and the toggle silently stop working | 4.1.2, 2.1.1 |
| F5 | **Moderate** | 320 px reflow fails: home page 329/320 px, reports list 444/320 px | 1.4.10 |
| F6 | **Moderate** | No `prefers-contrast` response and no `color-scheme` declaration; native UI stays light in dark theme | Guidance §5; 1.4.11 by effect |
| F7 | **Moderate** | Forced colours: the stats chart keeps author fills; bars are 2.53:1 against Canvas | 1.4.11 |
| F8 | **Moderate** | Theme applied only at the end of the body on trends/reports — light flash risk for users who chose dark | Guidance §9 |
| F9 | **Minor** | Preference data not versioned or validated; scope not explained; icon-only control; no save/reset status; toggle is a no-op without JS; spinner still animates under reduced motion | 4.1.3; Guidance §9, §16 |
| G1 | **Moderate** | *(Outside personalization)* LinkedIn share link fails Label in Name | 2.5.3 |
| G2 | **Moderate** | *(Outside personalization)* Footer "open-scans" link relies on colour alone, 1.23:1 against surrounding text | 1.4.1 |

The severity scale is the one in `skills/accessibility-general`:
Critical = blocks access, Serious = significantly impairs, Moderate = friction,
Minor = best-practice gap.

---

## What already works

- **No overlay and no dark patterns.** The theme control is a normal button; it is
  not presented as a compliance fix, and no preference data is sent anywhere.
- **Keyboard and focus.** The toggle is a native `<button>`, reachable by Tab and
  activated by Enter; its focus outline is 2 px and clearly visible in both themes.
- **No forced-colour sabotage.** No `forced-color-adjust: none` rule exists; the
  rest of the page correctly lets the browser substitute system colours.
- **Progressive enhancement of the base page.** With JavaScript disabled, the
  `prefers-color-scheme` CSS still renders the OS theme; content is readable.
- **Current report template is solid.** On a report rendered from current `main`,
  axe reported 0 violations in light and dark, 320 px reflow passed
  (`scrollWidth === clientWidth === 320`), 200 % text and text-spacing overrides
  caused no clipping, and the template follows OS scheme changes while the user
  has not overridden the theme.
- **Reduced motion is scoped on report pages** — smooth scrolling is gated behind
  `prefers-reduced-motion: no-preference` rather than a blanket `0.01ms` rule.

---

## Guidance Definition of Done — status

| Guidance requirement | Status | Evidence |
|---|---|---|
| Base experience accessible without the editor | **Pass** | axe clean apart from G1/G2; no-JS content readable |
| Zoom, text resizing, user styles, AT not blocked | **Partial** | 200 %/spacing pass; 320 px reflow fails (F5) |
| System preferences respected where applicable | **Fail** | index/trends ignore OS changes after load (F1) |
| Explicit site choice overrides only its own dimension | **Partial** | only theme exists; no System state (F1) |
| System/Default resumes following the system | **Fail** | no such control (F1) |
| No disability inferred; no preference data collected/transmitted | **Pass** | only the theme string is stored; no analytics found |
| Clear visible label for every setting | **Partial** | icon-only button with an accessible name (F9) |
| Native semantics; keyboard/pointer/touch/SR/speech | **Partial** | keyboard verified; touch/SR/speech not tested |
| Applying a preference preserves focus/content/data | **Pass** | focus stays on the toggle; no reload |
| Reset clears overrides and updates controls | **Fail** | no reset exists (F1) |
| Stored values versioned and validated | **Fail** | no `.vN` key, no allowlist (F9) |
| Storage denial/corruption/clearing handled | **Partial** | site catches; report script aborts (F4) |
| Persistence scope explained accurately | **Fail** | no "saved on this device" text (F9) |
| Every theme/preset independently accessible | **Fail** | 2.71:1 text in dark (F3) |
| Forced colours usable without broad `forced-color-adjust: none` | **Partial** | no sabotage; chart not adapted (F7) |
| Reduced motion removes/replaces specific motion | **Partial** | spinner slows instead of stopping (F9) |
| Text usable at 200 % and 400 % zoom | **Partial** | 320 px fails on two pages (F5) |
| Text-spacing overrides cause no clipping/loss | **Pass** | tested on all four surfaces |
| Optional reading views preserve required info | **N/A** | no reading view offered |
| Works when JavaScript/storage/account services fail | **Partial** | JS-off fine; report storage denial breaks controls (F4) |
| Individual settings and high-risk combinations manually tested | **Fail** | no automated coverage of the toggle; no manual evidence found |
| Claims do not imply personalization repairs conformance | **Pass** | no such claim found |
| Enhanced (AAA) opportunities considered | **Not documented** | no note on 1.4.8/2.3.3/2.2.4/2.5.6 |

---

## Findings

### F1 — Serious: there is no way back to the system preference

**Evidence**

- `index.html` applies a concrete theme in the document head and then **writes it
  to storage on every load**, even when the user has never chosen a theme:
  `applyTheme(getTheme())` at `index.html:830-848`. The value came from
  `matchMedia` at `index.html:7-12`.
- Measured in Chromium with a fresh profile, OS light: after one load,
  `localStorage['open-scans-theme'] === 'light'`. Switching the OS to dark while
  the tab stayed open left `data-theme="light"` and the stored value unchanged.
  Reloading did not help.
- `trends.html` does not write storage on load, but it still sets
  `data-theme="light"` from `matchMedia` at `trends.html:1045-1065` and has no
  `change` listener. Switching the OS left it light.
- The report template does listen for OS changes
  (`scanner/interactive-report.mjs:2739-2744`), but only while there is no
  override; once the user clicks the toggle there is no System option and no
  reset.

This is the guidance's precedence model inverted: the site does not start in
"System", it starts by converting the current system appearance into a permanent
site override.

**Impact:** a user who tries the control once can never return to following the
OS short of clearing site data. People who change their OS scheme at dusk, or who
use automatic switching, are stuck in the wrong presentation. The dark theme is
the control most likely to be used by people with light sensitivity, so the
failure lands on the users it is meant to serve.

**Fix:** store only an explicit choice (`system` / `light` / `dark`), leave
`data-theme` absent for System, and add a "Use system setting" / "Reset to
defaults" control. Add a `matchMedia('(prefers-color-scheme: dark)')` `change`
listener that applies the OS value whenever the choice is `system`. Do not write
to storage during boot. See "Recommended implementation" below.

**Guidance:** §3 preference sources and precedence, §5 "System must keep
responding when the OS setting changes", §7 "Always include System or Default",
Definition of Done.

---

### F2 — Serious: the site preference is not applied across the site

**Evidence**

- `reports.html` (the "View Reports" destination) contains no theme code at all:
  no `prefers-color-scheme`, no `data-theme`, no toggle, no `localStorage`.
  `document.documentElement` has `data-theme === null`; the body is
  `#f6f8fa` with the OS in light **and** in dark mode, and with
  `open-scans-theme = dark` stored.
- Report pages use a **different key**, `report-theme`
  (`scanner/interactive-report.mjs:2712-2746`), while the site uses
  `open-scans-theme` (`index.html:839`, `trends.html:1048,1061`).
- Measured: with `open-scans-theme = dark` and no `report-theme`, a report page
  opened light. Setting dark on a report page left the site pages unchanged.
- `reports.html` is generated by `scanner/generate-reports-html.mjs`, whose
  header (`scanner/generate-reports-html.mjs:750-756`) has no theme control, and
  `trends.html` is generated by `scanner/generate-trends-html.mjs` (a third copy
  of the same logic at lines 220-254 and 356-372).

**Impact:** a user who has chosen dark gets a full-page bright surface on the
main reports index and on report pages — the worst possible place for a light
flash. The control looks broken because the same button gives different results
depending on the page. It also makes the preference's scope undefined, which the
guidance asks authors to state explicitly (§17).

**Fix:** one origin-scoped key, one shared module loaded by every page, including
the generated reports index and the report template. If a preference is meant to
be per-page, say so in the UI; the current inconsistency satisfies neither model.

**Guidance:** §17 persistence scope, §18 progressive enhancement,
Definition of Done ("Verify that the same settings work consistently on every
page").

---

### F3 — Serious: the dark theme is less legible than the light theme

**Evidence**

- `trends.html`, dark theme: axe reports **49 nodes** at **2.71:1**
  (`#57606a` foreground on `#161b22`), 12.8 px — the "Not enough data" text in
  the sparkline cells. The colour is hardcoded in the generator:
  `scanner/generate-trends-html.mjs:173`
  (`<em style="color:#57606a;…">`), so it cannot follow the theme tokens.
- `index.html`, dark theme: the weekly chart writes its axis labels with a
  hardcoded `fill="#57606a"` at `font-size="8"` (`index.html:899`). On the chart
  surface `#161b22` that is **2.71:1**. Axe does not evaluate SVG `<text>`, so
  this is invisible to the current automated checks; computed fill was
  `rgb(87, 96, 106)`.
- Apart from the label-in-name issue (G1), the home page passes axe in both
  themes; the report template passes in dark as well.

**Impact:** the theme a user selects specifically to reduce glare hands them
low-contrast, tiny labels. That is a WCAG 1.4.3 failure in an author-provided
theme, and it contradicts the guidance's requirement that every theme and preset
be independently accessible (§13).

**Fix:** remove the hardcoded colour from the generator and the chart script;
use `var(--color-text-muted)` / `var(--muted)` via `style` or a CSS class so the
dark token (`#8b949e`, 5.62:1 on `#161b22`) applies. Increase the 8 px chart
label size, and add a both-themes axe pass plus a small SVG-text contrast check to
CI, since axe does not cover it.

**Guidance:** §13 "Every author-provided theme must independently meet…",
§24 mapping to 1.4.3.

---

### F4 — Moderate: storage failure takes the report's controls with it

**Evidence**

- The report template reads storage without a guard:
  `const savedTheme = localStorage.getItem('report-theme')` at
  `scanner/interactive-report.mjs:2715`.
- The theme code, `openDetailsForHash`, the rule filters, the remediation
  filters, the download handlers and the copy handlers are all in the **same**
  `<script>` block (`interactive-report.mjs:2707` onward; the rendered fixture
  shows `applyRuleFilters` and the theme code in one script).
- Simulated with `localStorage` throwing `SecurityError` (storage-restricted
  context): one uncaught page error, `data-theme === null`, clicking the theme
  toggle changed nothing, and changing a filter select left the table unchanged.
  The no-JS content path still worked; the interactive controls did not.

**Impact:** in private browsing variants, embedded previews, or contexts where
storage is blocked, the report's controls silently do nothing. Users get no error
message and may assume filtering worked. The guidance explicitly requires
`try/catch` around storage and safe behaviour on denial (§9, §18).

**Fix:** guard both read and write; validate the value against an allowlist;
keep the preference code in its own script or its own top-level `try` so a
storage error cannot abort unrelated UI. Add a test that loads a report with
storage denied and asserts the toggle and a filter still work.

**Guidance:** §9 "Validate, apply, and persist values safely", §18 failure
handling, Definition of Done ("Storage denial, corruption, and clearing are
handled safely").

---

### F5 — Moderate: 320 px reflow fails on two pages

**Evidence** (Chromium, 320 × 800, forced colours off)

| Page | `scrollWidth` / `clientWidth` | Cause |
|---|---|---|
| `index.html` | **329 / 320** | the theme toggle sits at `left: 293, right: 329`; `.nav` is `flex-wrap: nowrap` and overflows its 192 px container |
| `reports.html` | **444 / 320** | mobile card layout: `.scan-context` text box reaches `right: 444` inside a `td` flex row |
| `trends.html` | 320 / 320 | table is inside a horizontal scroll container |
| current report template | 320 / 320 | passes |

The clipped toggle is visible in `.tmp/evidence-index-320-dark.png`: at 320 px
the theme icon is half cut off at the right edge and the page scrolls sideways
9 px.

**Impact:** 1.4.10 failure on the submit page and the reports index. The submit
page is the primary task; a clipped control at the narrow width is also a
target-size and discoverability problem.

**Fix:** allow the header/nav to wrap (`flex-wrap: wrap`, sensible `gap`), and on
`reports.html` give `.scan-context` `min-width: 0; overflow-wrap: anywhere` (or
let the `td` flex row wrap). Keep the table scroll wrapper that `trends.html`
already uses.

**Guidance:** §10 resizing without site controls, §18; the guidance's testing
section explicitly calls for the required narrow equivalent width.

---

### F6 — Moderate: no contrast preference, no `color-scheme`

**Evidence**

- No `prefers-contrast` rule exists in `index.html`, `trends.html`,
  `reports.html` or the report template. The only occurrences in the repo are
  scan *statistics* about other sites (`scanner/run-scan.mjs:966-985`).
- `getComputedStyle(document.documentElement).colorScheme` is `normal` on every
  page. The dark theme restyles the `<select>` background and text manually, but
  the native popup list, scrollbars, autofill and other UA surfaces remain light.

**Impact:** users who ask the OS for more (or less, or custom) contrast get no
response. Dark-theme users still get bright native widgets, which partially
defeats the point of the theme, and it is exactly the kind of mixed light/dark
surface that is uncomfortable for photosensitive users.

**Fix:** declare `color-scheme: light dark` on `:root` and `color-scheme: dark`
on `[data-theme="dark"]` (and `light` on `[data-theme="light"]`). Add a small,
tested `prefers-contrast: more` / `less` / `custom` layer: strengthen borders and
muted text for `more`, soften decoration but keep AA for `less`, fall back to
system colours for `custom`. Do not treat every match as "high contrast"
(guidance §5).

**Guidance:** §5 contrast preferences and system colours, Definition of Done
("CSS media queries implemented: … `prefers-contrast` (more/less/custom) …").

---

### F7 — Moderate: forced colours leave the chart at 2.53:1

**Evidence**

- With `forced-colors: active`, the rest of the page behaves correctly (no
  `forced-color-adjust: none`, links use `LinkText`, the toggle uses
  ButtonText/ButtonFace).
- The SVG chart keeps its author fills: computed `fill` was `rgb(88, 166, 255)`
  for the bars and `rgb(87, 96, 106)` for the labels on a `Canvas` white
  background. `#58a6ff` on white is **2.53:1** — below the 3:1 non-text
  contrast threshold for a graphic that conveys data
  (`.tmp/evidence-index-chart-forced.png`).
- The current report template does have explicit `@media (forced-colors: active)`
  blocks (`interactive-report.mjs:1554-1560`), so this is a home-page chart
  issue rather than a report-template issue.

**Impact:** users in Windows High Contrast / forced-colours mode can lose the
chart bars against the background. The chart's aria-labels exist, but the visual
data is part of the page.

**Fix:** add a forced-colours rule for the chart: bars and axis lines
`fill`/`stroke: CanvasText`, labels `fill: CanvasText`, and remove the decorative
opacity. Test with one light and one dark forced palette.

**Guidance:** §6 "Test meaning that was originally conveyed through background
colors … add borders, text, or system-color indicators".

---

### F8 — Moderate: stored dark theme is applied late on trends and report pages

**Evidence (code order, not a captured frame)**

- `index.html` applies the stored theme in a tiny head script before the
  stylesheet (`index.html:7-12`), so there is no flash.
- `trends.html` applies it at the end of the body (`trends.html:1045-1065`).
- Report pages apply it at the end of a body that can be **2 MB** of markup
  (`interactive-report.mjs:2712-2746`; the locally rendered fixture is
  ~2.05 MB).
- The CSS does include `@media (prefers-color-scheme: dark)`, so OS-dark users
  are covered; the exposure is the user whose OS is light but who explicitly
  chose dark on the site.

**Impact:** those users can see a white flash before the dark theme is applied —
the exact harm the preference was chosen to avoid. The risk grows with report
size and slower devices.

**Fix:** use the same validated head boot snippet on every page. Keep the
default/system presentation accessible if the early script is blocked.

**Guidance:** §9 ("If a theme flash before the script runs is disruptive, apply a
very small, validated boot script in the document head").

---

### F9 — Minor: persistence and control details

- **No versioned key.** `open-scans-theme` and `report-theme` have no schema
  version, so obsolete values will be interpreted rather than discarded
  (guidance §9).
- **No allowlist.** `var theme = stored || …` applies any stored string as
  `data-theme`. That is not script injection, but it is unvalidated state and
  will break silently if the stored value ever means something else
  (guidance §9).
- **Scope is not explained.** Nothing tells the user that the choice is saved on
  this device/browser; the guidance asks for accurate wording (§17).
- **Entry point is icon-only and inside navigation.** The button has an
  accessible name ("Switch to dark mode"), but no visible text label, no
  `aria-pressed`/current-state exposure and no status message when the choice
  is saved or fails to save (`role="status"` would help; guidance §7, §16).
- **No-op without JavaScript.** The toggle remains visible and does nothing when
  JS is disabled; the CSS fallback still follows the OS, so this is a control
  honesty issue, not lost content.
- **Reduced motion is only slowed.** The spinner's `animation-duration` goes from
  1 s to 2 s under `prefers-reduced-motion: reduce` (`index.html:522-526`)
  instead of being replaced; the loading text is already present, so the motion
  is not essential. The guidance warns against blanket `0.01ms`, but also asks
  for specific non-essential motion to be removed or replaced (§14).
- **`prefers-reduced-transparency` / `prefers-reduced-data`** are not handled;
  both are optional/forward-looking per the guidance and should stay documented
  as such rather than added blindly.

**Fix:** version and validate the stored object, add a visible "Display
preferences" label (or a small text label beside the icon), add a status message
for save/reset failures, hide or disable the control under `<noscript>`, and
replace the spinner animation with a static indicator under reduced motion.

---

### G1 — Moderate (outside personalization): LinkedIn share label mismatch

`index.html:811-817` has visible text "Share on LinkedIn" and
`aria-label="Share Open Scans on LinkedIn"`. Axe reports
`label-content-name-mismatch` (serious): the accessible name does not contain the
visible label as a string (2.5.3 Label in Name). Change the visible text to
"Share Open Scans on LinkedIn" or the label to "Share on LinkedIn".

### G2 — Moderate (outside personalization): footer link relies on colour

On `trends.html`, the footer link "open-scans" is `#0969da` against surrounding
text `#57606a` (1.23:1) with `text-decoration: none`; axe reports
`link-in-text-block` (serious, 1.4.1). `reports.html` has the same
`text-decoration: none` footer link style (`reports.html:225-229`) and should be
checked at the same time. Underline links that sit inside text.

---

## Recommended implementation

### 1. One preference model

```js
// shared: display-preferences.js
const KEY = 'open-scans-display.v1';
const ALLOWED = { theme: ['system', 'light', 'dark'] };
const DEFAULTS = { theme: 'system' };

function sanitize(value) {
  const source = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  return { theme: ALLOWED.theme.includes(source.theme) ? source.theme : 'system' };
}

export function read() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? sanitize(JSON.parse(raw)) : { ...DEFAULTS };
  } catch {
    return { ...DEFAULTS };
  }
}

export function apply(prefs) {
  if (prefs.theme === 'system') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme', prefs.theme);
}

export function save(prefs) {
  try {
    localStorage.setItem(KEY, JSON.stringify(prefs));
    return true;
  } catch {
    return false; // caller shows the "applied but not saved" status
  }
}
```

- The **boot** snippet is a tiny, dependency-free copy of `read()` + `apply()` in
  the `<head>`; anything invalid falls back to System.
- A `matchMedia('(prefers-color-scheme: dark)')` `change` listener calls
  `apply(read())` so System keeps following the OS.
- `save()` is only called from a user action, never from boot.
- Wrap the preference module's initialization in its own `try` so a storage
  failure cannot abort filters or copy/download handlers.

### 2. One CSS contract

```css
:root { color-scheme: light dark; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) { /* dark tokens */ }
}
:root[data-theme="light"] { color-scheme: light; }
:root[data-theme="dark"]  { color-scheme: dark; }
```

The absence of `data-theme` **is** System. Keep the `@media` block even though
the script also applies a value — it is the no-JS and failure path.

### 3. One accessible editor

Prefer the guidance's inline disclosure pattern, with native radios:

```html
<details class="display-preferences">
  <summary>Display preferences</summary>
  <form id="display-preferences-form">
    <fieldset>
      <legend>Colour theme</legend>
      <label><input type="radio" name="theme" value="system" checked> System</label>
      <label><input type="radio" name="theme" value="light"> Light</label>
      <label><input type="radio" name="theme" value="dark"> Dark</label>
    </fieldset>
    <button type="button" id="reset-display-preferences">Reset to defaults</button>
    <p id="display-preferences-status" role="status"></p>
    <p>Saved on this device.</p>
  </form>
</details>
```

Keep it in the same place on every page. If the compact nav toggle is retained
for visual reasons, it must still expose System/Reset somewhere and share the
same key. Note that `scripts/validate-remediation-report.mjs:193-197` currently
clicks `#theme-toggle` and expects `data-theme="dark"`, and
`tests/unit/interactive-report.test.mjs:250,298-302` asserts the current
`report-theme` strings; both need updating with the new model.

### 4. Generated pages

- `scanner/generate-reports-html.mjs`: add the shared tokens and toggle (or at
  least a link to the shared stylesheet/script) to the header at lines 750-756;
  add the mobile `min-width: 0` / wrap fix for `.scan-context`.
- `scanner/generate-trends-html.mjs`: delete the hardcoded `style="color:#57606a"`
  at line 173 and use `var(--muted)`; replace the third copy of the theme script
  with the shared module.
- `scanner/interactive-report.mjs`: replace lines 2712-2746 with the shared
  model; keep the forced-colours and reduced-motion blocks.

### 5. Guardrails

- Axe in **both** themes for every page (the current checks do light/dark only
  for reports).
- Explicit checks for the issues axe misses: SVG text contrast, 320 px reflow,
  focus visibility, and a storage-denied run.
- Add `color-scheme` and `prefers-contrast` assertions or at least document why
  they are out of scope.
- Run `npm run validate:remediation-report` after template changes, and add a
  small Playwright script (or extend the validator) for:
  no storage write on first visit; OS change followed in System; invalid stored
  value ignored; reset restores OS; same key honoured on all pages; storage
  denied → toggle and filters still work.

---

## Test matrix used (and what is still unverified)

| Scenario | Result |
|---|---|
| Fresh profile, OS light → dark while open | home/trends stay light (F1); report follows until override |
| Stored `dark`, OS light, navigate home → reports → report | home dark; `reports.html` light (F2); report light unless `report-theme` set |
| Dark theme axe | home 1 (G1; chart text is not tested by axe); trends **49 contrast failures** (F3); current report clean |
| Light theme axe | home 1 (`label-content-name-mismatch`, G1); reports 0; trends 1 (`link-in-text-block`, G2); current report 0 |
| Storage denied (`SecurityError`) | home toggle still works; report toggle and filters dead (F4) |
| 320 px reflow | home 329/320; reports 444/320; trends and report pass (F5) |
| 200 % text / text spacing overrides | home, trends, reports, current report pass |
| Forced colours, light palette | chart bars 2.53:1 (F7); rest OK; report has explicit rules |
| Reduced motion | spinner 1 s → 2 s; report smooth scroll off (F9) |
| `prefers-contrast` more/less/custom | no change (F6) |
| `color-scheme` | `normal` everywhere (F6) |
| Preference keys / scope | `open-scans-theme` vs `report-theme`; reports page none (F2) |

**Not verified:** real operating-system settings, Firefox/WebKit, screen readers,
speech input, touch, forced-colour palettes other than Chromium's emulation, and
the exact frame at which a light flash occurs. Playwright emulation is not native
OS testing (the guidance says this explicitly). The live published report pages
predate the current template; the report results above come from a fixture
rendered with the current generator, not from an updated live page.

---

## Method appendix

- Rendered the current template:
  `node scripts/render-report-fixture.mjs --report-dir=reports/issues/issue-461/2026-12-07T17-54-56-766Z --out=.tmp/review-current-report.html`,
  served on `127.0.0.1:8907`.
- Browser: Chromium via Playwright (DeepSeek Harness MCP).
- Axe: `node_modules/axe-core/axe.min.js`, injected per page, `resultTypes: ['violations']`.
- Media emulation: `page.emulateMedia({ colorScheme, forcedColors, reducedMotion })`;
  storage denial by redefining `window.localStorage` in an init script.
- 320 px: `page.setViewportSize({ width: 320, height: 800 })` and compared
  `document.documentElement.scrollWidth` with `clientWidth`.
- 200 % text: injected `html { font-size: 200% }`; text spacing: injected the
  four 1.4.12 override values.
- Contrast ratios computed with the WCAG 2.x relative-luminance formula, not
  APCA.

**No WCAG conformance is claimed.** These are targeted checks against one
guidance document plus axe, not a full audit; findings are evidence, not
verdicts. The line numbers refer to this checkout and may drift.

---

## Implementation status (2026-12-09)

All findings were addressed in one change set. The durable contract is in
[`DISPLAY-PREFERENCES.md`](DISPLAY-PREFERENCES.md); the verification command is
`npm run validate:display-preferences`.

| Finding | Status | What changed |
| --- | --- | --- |
| F1 no System/reset, OS frozen | **Fixed** | Native System/Light/Dark select; System removes the stored key and the `data-theme` attribute, so the CSS follows the OS live; boot never writes storage |
| F2 preference not site-wide | **Fixed** | One key (`open-scans-display.v1`) on the home page, reports index, trends page and reports; reports inline the same script |
| F3 dark theme contrast | **Fixed** | Trends "no data" uses the muted token; charts use theme classes; 10 px labels; axe clean in both themes |
| F4 storage denial breaks report | **Fixed** | Preference code is storage-safe and separate from the report UI script; a denied-storage run keeps filters and deep links working and says the theme was not saved |
| F5 320 px reflow | **Fixed** | Header wraps, reports cards wrap and scan context can break; all four surfaces report `scrollWidth === clientWidth` at 320 px |
| F6 no contrast preference/`color-scheme` | **Fixed** | `color-scheme` declared; `more`, `less` and `custom` responses added; native controls follow the theme |
| F7 forced-colours chart | **Fixed** | Chart bars/labels/lines and trends sparklines use `CanvasText` in forced colours |
| F8 late theme application | **Fixed** | The shared script is loaded/inlined in `<head>` before the stylesheet on every surface |
| F9 persistence details | **Fixed except deferred items** | Versioned key, allowlist, visible label, status message, no-JS hiding, spinner stops under reduced motion; `prefers-reduced-transparency`/`data` remain deferred per the guidance |
| G1 LinkedIn label | **Fixed** | Accessible name now matches the visible "Share on LinkedIn" |
| G2 footer link colour | **Fixed** | Footer links are underlined on trends and reports |

Verification performed:

- `npm test` — 1,236 pass, 1 skipped, 0 fail on the first full run. A later
  rerun had one unrelated live-scan failure in
  `tests/unit/run-scan-output.test.mjs` (`accessibility-checker` ACHelper),
  which also failed when run alone; no scanner file changed in this work.
- `npm run lint` — passed.
- `npm run validate:display-preferences` — passed (System default, no boot
  write, persistence, reset, live OS follow, invalid value, 320 px, axe
  light/dark on four surfaces, storage denial, forced colours).
- `npm run validate:remediation-report -- --report=docs/report-redesign/after-issue-461.html`
  — passed.
- Browser checks were Chromium/Playwright. Screen readers, real operating
  systems, Firefox and WebKit remain unverified.

Cost of the change: the issue #461 report grows from 2,055,109 to 2,057,864
bytes (+2,755; +0.13%), gzip 188,439 to 189,298 (+859), DOM 14,012 to 14,016
(+4), inline JavaScript 109,491 to 111,562 (+2,071). Site pages load one shared
3,214-byte script; reports make no additional request.

Residual risks and next steps:

- Old `open-scans-theme`/`report-theme` values are ignored, not migrated. Users
  start in System; a deliberate old choice is not preserved (the old key was
  also written automatically at boot, so it could not be trusted).
- `prefers-contrast: less` cannot be emulated in Playwright Chromium; its rule
  was checked by inspection only.
- The 8 px chart labels are now 10 px on the home page but some generated
  chart labels remain 9–10 px; a larger redesign should revisit chart
  typography and add an SVG-text contrast check to CI, since axe does not test
  it.
- If the intent was to review the ACCESSIBILITY.md site itself rather than Open
  Scans, the same lenses apply — say so and I will re-run the matrix there.
