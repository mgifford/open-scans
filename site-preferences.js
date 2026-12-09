/**
 * Open Scans display preferences.
 *
 * Loaded in the <head> of index.html, reports.html and trends.html, and inlined
 * into every generated report so a report stays a self-contained file.
 *
 * Contract:
 * - Only one presentation dimension exists: colour theme.
 * - Values are `system`, `light` or `dark`. Absence of `data-theme` means
 *   System, so the prefers-color-scheme CSS follows the OS live.
 * - The stored value is a versioned object and is validated before use. An
 *   invalid or obsolete value is ignored, not applied.
 * - Saving happens only after a user action. Boot never writes storage.
 * - Storage failure is caught and reported; it never stops the page.
 * - The preference is saved on this device for this origin. It is not synced.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'open-scans-display.v1';
  var THEMES = ['system', 'light', 'dark'];
  var DEFAULT_THEME = 'system';

  function sanitizeTheme(value) {
    return THEMES.indexOf(value) === -1 ? DEFAULT_THEME : value;
  }

  function readTheme() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_THEME;
      var parsed = JSON.parse(raw);
      return sanitizeTheme(parsed && parsed.theme);
    } catch (error) {
      return DEFAULT_THEME;
    }
  }

  function applyTheme(theme) {
    var value = sanitizeTheme(theme);
    var root = document.documentElement;
    if (value === 'system') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', value);
  }

  function saveTheme(theme) {
    try {
      if (theme === 'system') {
        // System is the absence of an override. Removing the key means a
        // later OS change is followed by the CSS media query without JS.
        window.localStorage.removeItem(STORAGE_KEY);
      } else {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme: theme }));
      }
      return true;
    } catch (error) {
      return false;
    }
  }

  function announce(message) {
    var status = document.getElementById('theme-status');
    if (status) status.textContent = message;
  }

  function syncControl() {
    var select = document.getElementById('theme-select');
    if (select) select.value = readTheme();
  }

  function onChange(event) {
    var theme = sanitizeTheme(event.target.value);
    var saved = saveTheme(theme);
    applyTheme(theme);
    if (theme === 'system') {
      announce(saved
        ? 'Theme now follows your device setting.'
        : 'Theme follows your device setting for this page but could not be saved.');
    } else {
      announce(saved
        ? 'Theme saved on this device.'
        : 'Theme applied for this page but could not be saved.');
    }
  }

  function init() {
    syncControl();
    var select = document.getElementById('theme-select');
    if (select) select.addEventListener('change', onChange);
  }

  // Runs in <head> before the stylesheet, so an explicit choice is applied
  // before first paint. System leaves the attribute absent and needs no JS.
  applyTheme(readTheme());

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
