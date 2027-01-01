# Display preferences (colour theme)

Open Scans offers one presentation preference: a colour theme with **System**
(default), **Light**, and **Dark**. It is a preference system, not an
accessibility overlay and not a conformance claim.

This document records the contract so the home page, the reports index, the
trends page and generated reports do not drift apart again.

## Contract

| Item | Value |
| --- | --- |
| Storage key | `open-scans-display.v1` |
| Stored value | `{"theme":"light"}` or `{"theme":"dark"}` |
| System | the key is absent and `data-theme` is absent |
| Scope | this origin, saved on this device/browser; not synced |
| Reset | choosing **System** removes the key and resumes following the OS |
| Invalid/obsolete value | ignored; the page behaves as System |
| Storage unavailable | the theme still applies for the page; a status message says it could not be saved |
| Boot writes | never; storage is written only in response to a user action |

The old `open-scans-theme` and `report-theme` keys are deliberately **not**
read. The old site code wrote `open-scans-theme` on every page load even when the
user had not chosen a theme, so the stored value could not be distinguished from
an explicit choice. Starting everyone in System is the honest migration; a
deliberate old choice is not carried forward.

## How it is wired

- **[`site-preferences.js`](../site-preferences.js)** is the single client
  implementation. It is loaded in the `<head>` of `index.html`, `reports.html`
  and `trends.html`, before the stylesheet, so an explicit theme is applied
  before first paint. It is a classic script because it must run before paint
  without a build step.
- **Generated reports** read the same file at generation time and inline it in
  the report `<head>` (`scanner/interactive-report.mjs`). Reports stay
  self-contained: no network request, no broken theme when a report is saved or
  archived.
- **[`scanner/preferences.mjs`](../scanner/preferences.mjs)** owns the key, the
  allowlist, the stored-value parser and the control markup for the generators
  and tests.
- **`data-theme="light"` / `"dark"`** on `<html>` is the only state the CSS
  reads. No attribute means System, so the `prefers-color-scheme` media query
  keeps following live OS changes without JavaScript.

## The control

Every page uses the same native control:

```html
<div class="theme-preference">
  <label for="theme-select">Theme</label>
  <select id="theme-select" name="theme" aria-describedby="theme-help">
    <option value="system">System</option>
    <option value="light">Light</option>
    <option value="dark">Dark</option>
  </select>
  <p class="theme-status" id="theme-status" role="status"></p>
  <p class="visually-hidden" id="theme-help">Saved on this device. System follows your device setting.</p>
</div>
```

- Native `<select>` and `<label>` expose the current value without custom ARIA.
- System is both the default and the reset.
- The status region reports "saved on this device", "follows your device
  setting", or "could not be saved" after a change. It is not announced for
  every paint.
- With JavaScript disabled, the control is hidden (`<noscript>`), because it
  could not work; the System presentation still follows the OS through CSS.
- The control sits outside the navigation landmark on the site pages, and is
  hidden in print.

## CSS features

All four surfaces declare `color-scheme: light dark` (and `light`/`dark` for an
explicit choice) so native scrollbars, select popups and form controls follow
the theme.

| Preference | Response |
| --- | --- |
| `prefers-color-scheme` | Every token set has a dark block; with no `data-theme`, OS changes apply live |
| `prefers-contrast: more` | Text at AAA contrast, stronger borders, text and links in both themes, underlined links, and a dashed border for disabled buttons |
| `prefers-contrast: less` | Softer surfaces and text, without pure black or white, and no container shadow. Text stays at AA |
| `prefers-contrast: custom` | Falls back to `Canvas`, `CanvasText` and `LinkText` system colours |
| `forced-colors` | No `forced-color-adjust: none`; chart bars/labels/lines and the select use system colours |
| `prefers-reduced-motion: reduce` | The loading spinner stops; the report's smooth scrolling is gated on `no-preference` |

## Theme quality

Dark tokens are chosen for contrast, not just inversion. The trends sparkline
"No data" text and the weekly chart labels used a hard-coded `#57606a`; they now
use the themed muted token (`#8b949e` in dark, 5.62:1 on `#161b22`). The weekly
charts are drawn with theme classes rather than fixed fills, so they also adapt
inside forced-colours mode.

Text on the site's own pages and in generated scan reports meets WCAG AA. With `prefers-contrast: more` it
reaches AAA (7:1, or 4.5:1 for large text). `tests/unit/contrast-preferences.test.mjs`
checks light and dark, each with the default, more and less contrast, and fails
below those levels. For reports it renders one saved scan with the current
generator. Reports generated before this change keep their old colours.

## Verification

```bash
npm run validate:display-preferences
npm run validate:remediation-report -- --report=docs/report-redesign/after-issue-461.html
npm test
npm run lint
```

`validate:display-preferences` serves the checkout on a loopback port and checks
the home page, reports index, trends page and the issue #461 fixture in Chromium:
System default and no boot write; dark/light persistence through the shared key;
System reset; live OS follow; invalid stored values; 320 px reflow; axe in light
and dark; storage denial without breaking report filters; and forced-colours
chart colours.

`validate:remediation-report` remains the report-level check (filters, exports,
no-JS fallback, print, 320 px, forced colours, axe light/dark).

## Limits

- Chromium emulation only; Firefox and WebKit are not covered by the committed
  validator.
- Playwright does not accept `prefers-contrast: less`. The contrast test sets it
  through the Chrome DevTools Protocol instead.
- No screen reader, speech input, or real OS theme testing is claimed.
- The theme preference is an enhancement. Automated scanning, the report's
  findings and the manual-assessment record do not depend on it.
