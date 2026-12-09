/**
 * Display-preference contract shared by the site generators and tests.
 *
 * The browser implementation lives in `site-preferences.js`; this module only
 * owns the storage key, the allowed values and the markup so the generated
 * pages cannot drift apart.
 */

export const PREFERENCE_STORAGE_KEY = 'open-scans-display.v1';

export const THEME_VALUES = Object.freeze(['system', 'light', 'dark']);

export const DEFAULT_THEME = 'system';

/**
 * Return a safe theme value. Anything unknown becomes System.
 * @param {unknown} value
 * @returns {'system'|'light'|'dark'}
 */
export function sanitizeTheme(value) {
  return THEME_VALUES.includes(value) ? value : DEFAULT_THEME;
}

/**
 * Parse the stored JSON value the browser script uses. Kept pure so the
 * migration/validation rules can be unit-tested without a browser.
 * @param {string|null|undefined} raw
 * @returns {'system'|'light'|'dark'}
 */
export function sanitizeStoredPreferences(raw) {
  if (!raw) return DEFAULT_THEME;
  try {
    const parsed = JSON.parse(raw);
    return sanitizeTheme(parsed && parsed.theme);
  } catch {
    return DEFAULT_THEME;
  }
}

/**
 * The visible, native preference control. It is a real <label> and <select>,
 * so the current value is exposed without custom ARIA and the System option
 * doubles as the reset to following the OS.
 *
 * @returns {string}
 */
export function renderThemePreferenceHtml() {
  return `<div class="theme-preference">
      <label for="theme-select">Theme</label>
      <select id="theme-select" name="theme" aria-describedby="theme-help">
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
      <p class="theme-status" id="theme-status" role="status"></p>
      <p class="visually-hidden" id="theme-help">Saved on this device. System follows your device setting.</p>
    </div>`;
}
