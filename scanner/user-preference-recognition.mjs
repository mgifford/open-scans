/**
 * Dependency-free user-preference recognizers shared by the browser wrapper,
 * the JSONL batch interface and cross-language consumers.
 *
 * Inputs are already-extracted CSS media-query strings and CSS property/value
 * pairs. This module does not parse raw HTML/CSS, inspect a DOM, fetch a
 * resource or decide conformance. It imports nothing.
 *
 * @module user-preference-recognition
 */

export const USER_PREFERENCE_RECOGNITION_VERSION =
  "open-scans-user-preference-recognition/1";
export const USER_PREFERENCE_RECOGNITION_BATCH_SCHEMA_VERSION =
  "user-preference-recognition-batch/1";

export const USER_PREFERENCE_RECOGNITION_LIMITS = Object.freeze({
  maxMediaItems: 500,
  maxDeclarations: 500,
  maxStringLength: 8192,
  maxPropertyLength: 128
});

export const PASSIVE_MEDIA_TARGETS = Object.freeze([
  { feature: "prefers-color-scheme", preferenceId: "colorScheme" },
  { feature: "forced-colors", preferenceId: "forcedColors" },
  { feature: "prefers-contrast", preferenceId: "contrast" },
  { feature: "prefers-reduced-motion", preferenceId: "reducedMotion" },
  { feature: "prefers-reduced-transparency", preferenceId: "reducedTransparency" },
  { feature: "prefers-reduced-data", preferenceId: "reducedData" },
  { feature: "monochrome", preferenceId: "monochrome" }
]);

// The browser wrapper consumes this source string so the boundary semantics are
// owned here rather than copied into the page evaluation.
export const PASSIVE_MEDIA_PATTERN_SOURCE =
  "(?<![a-z0-9_-])(?:prefers-color-scheme|forced-colors|prefers-contrast|prefers-reduced-motion|prefers-reduced-transparency|prefers-reduced-data|monochrome)(?![a-z0-9_-])";

const SYSTEM_COLOR_NAMES = Object.freeze([
  "AccentColor",
  "AccentColorText",
  "ActiveText",
  "ButtonBorder",
  "ButtonFace",
  "ButtonText",
  "Canvas",
  "CanvasText",
  "Field",
  "FieldText",
  "GrayText",
  "Highlight",
  "HighlightText",
  "LinkText",
  "Mark",
  "MarkText",
  "SelectedItem",
  "SelectedItemText",
  "VisitedText"
]);

export const PASSIVE_VALUE_TOKEN_PATTERN_SOURCE =
  `(?:(?<![a-z0-9_-])light-dark\\s*\\(|(?<![a-z0-9_-])(?:${SYSTEM_COLOR_NAMES.join("|")})(?![a-z0-9_-]))`;

const LIGHT_DARK_PATTERN = /(?<![a-z0-9_-])light-dark\s*\(/i;
const SYSTEM_COLOR_PATTERN = new RegExp(
  `(?<![a-z0-9_-])(?:${SYSTEM_COLOR_NAMES.join("|")})(?![a-z0-9_-])`,
  "i"
);

function unique(values) {
  return [...new Set(values)];
}

/**
 * Return preference ids named by a media query string. This is a lexical
 * feature-name check, not media-query validity or support detection.
 *
 * @param {unknown} query
 * @returns {string[]}
 */
export function passivePreferencesInQuery(query) {
  const text = String(query ?? "");
  const pattern = new RegExp(PASSIVE_MEDIA_PATTERN_SOURCE, "gi");
  const found = new Map(PASSIVE_MEDIA_TARGETS.map((entry) => [entry.feature, entry.preferenceId]));
  return unique(
    [...text.matchAll(pattern)]
      .map((match) => found.get(match[0].toLowerCase()))
      .filter(Boolean)
  );
}

function propertyMayCarryColorValue(property) {
  const prop = String(property ?? "").trim().toLowerCase();
  return (
    prop.startsWith("--") ||
    prop === "fill" ||
    prop === "stroke" ||
    prop.includes("color") ||
    prop === "background" ||
    prop.startsWith("background-") ||
    prop.startsWith("border") ||
    prop.startsWith("outline") ||
    prop.startsWith("box-shadow") ||
    prop.startsWith("text-shadow") ||
    prop.startsWith("column-rule") ||
    prop.startsWith("text-decoration") ||
    prop.startsWith("text-emphasis") ||
    prop.startsWith("filter")
  );
}

function stripCssStringAndUrlLookalikes(value) {
  return String(value ?? "")
    .replace(/url\([^)]*\)/gi, " ")
    .replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, " ");
}

/**
 * Classify all signals carried by one CSS declaration. A declaration can
 * produce more than one signal (for example light-dark(Canvas, CanvasText)).
 *
 * @param {string} property
 * @param {string} value
 * @returns {{ preferenceId: string, signalKind: string, confidence: string }[]}
 */
export function passiveSignalsForDeclaration(property, value) {
  const prop = String(property ?? "").trim().toLowerCase();
  const val = String(value ?? "").trim().toLowerCase();
  const signals = [];
  const seen = new Set();
  const add = (preferenceId, signalKind, confidence) => {
    const key = `${preferenceId}\u0000${signalKind}\u0000${confidence}`;
    if (seen.has(key)) return;
    seen.add(key);
    signals.push({ preferenceId, signalKind, confidence });
  };

  if (prop === "color-scheme" && /\b(?:light|dark)\b/.test(val)) {
    add("colorScheme", "implementation", "observed");
  }
  if (prop === "forced-color-adjust" && val === "none") {
    add("forcedColors", "override-candidate", "candidate");
  }
  if (prop === "outline-style" && val === "none") {
    add("focus", "weak-signal", "candidate");
  }
  if (prop === "outline-width" && /^0(?:\.0+)?(?:[a-z%]+)?$/.test(val)) {
    add("focus", "weak-signal", "candidate");
  }
  if (prop === "outline") {
    const tokens = val.split(/\s+/);
    if (tokens.includes("none") || tokens.some((token) => /^0(?:\.0+)?(?:[a-z%]+)?$/.test(token))) {
      add("focus", "weak-signal", "candidate");
    }
  }

  if (propertyMayCarryColorValue(prop)) {
    const tokenValue = stripCssStringAndUrlLookalikes(val);
    if (LIGHT_DARK_PATTERN.test(tokenValue)) {
      add("colorScheme", "implementation", "observed");
    }
    if (SYSTEM_COLOR_PATTERN.test(tokenValue)) {
      add("forcedColors", "implementation", "observed");
    }
  }

  return signals;
}

/**
 * Single-signal convenience wrapper. Use passiveSignalsForDeclaration to keep
 * every signal a declaration can carry.
 */
export function passiveSignalForDeclaration(property, value) {
  return passiveSignalsForDeclaration(property, value)[0] ?? null;
}

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/**
 * Recognize one parsed-input record. This is the portable core for batch and
 * direct consumers; it never reads files, uses a DOM or imports dependencies.
 *
 * Input:
 *   { media?: string[], declarations?: { property: string, value: string }[] }
 * Output:
 *   { ok, errors, matches: [{ input, index, preferenceId, signalKind, confidence }] }
 *
 * @param {unknown} record
 * @param {{ limits?: Partial<typeof USER_PREFERENCE_RECOGNITION_LIMITS> }} [options]
 */
export function recognizeUserPreferenceRecord(record, { limits = {} } = {}) {
  const caps = { ...USER_PREFERENCE_RECOGNITION_LIMITS, ...limits };
  const errors = [];
  if (!isRecord(record)) {
    return { ok: false, errors: ["record: must be an object"], matches: [] };
  }
  for (const key of Object.keys(record)) {
    if (key !== "media" && key !== "declarations") {
      errors.push(`record: unexpected property '${key}'`);
    }
  }

  const media = record.media ?? [];
  const declarations = record.declarations ?? [];
  if (!Array.isArray(media)) errors.push("record.media: must be an array");
  else if (media.length > caps.maxMediaItems) {
    errors.push(`record.media: must contain at most ${caps.maxMediaItems} entries`);
  }
  if (!Array.isArray(declarations)) errors.push("record.declarations: must be an array");
  else if (declarations.length > caps.maxDeclarations) {
    errors.push(`record.declarations: must contain at most ${caps.maxDeclarations} entries`);
  }
  if (errors.length > 0) return { ok: false, errors, matches: [] };

  for (const [index, text] of media.entries()) {
    if (typeof text !== "string") errors.push(`record.media[${index}]: must be a string`);
    else if (text.length > caps.maxStringLength) {
      errors.push(`record.media[${index}]: exceeds ${caps.maxStringLength} characters`);
    }
  }
  for (const [index, declaration] of declarations.entries()) {
    if (!isRecord(declaration)) {
      errors.push(`record.declarations[${index}]: must be an object`);
      continue;
    }
    for (const key of Object.keys(declaration)) {
      if (key !== "property" && key !== "value") {
        errors.push(`record.declarations[${index}]: unexpected property '${key}'`);
      }
    }
    if (typeof declaration.property !== "string" || declaration.property.length === 0) {
      errors.push(`record.declarations[${index}].property: must be a non-empty string`);
    } else if (declaration.property.length > caps.maxPropertyLength) {
      errors.push(`record.declarations[${index}].property: exceeds ${caps.maxPropertyLength} characters`);
    }
    if (typeof declaration.value !== "string") {
      errors.push(`record.declarations[${index}].value: must be a string`);
    } else if (declaration.value.length > caps.maxStringLength) {
      errors.push(`record.declarations[${index}].value: exceeds ${caps.maxStringLength} characters`);
    }
  }
  if (errors.length > 0) return { ok: false, errors, matches: [] };

  const matches = [];
  for (const [index, text] of media.entries()) {
    for (const preferenceId of passivePreferencesInQuery(text)) {
      matches.push({
        input: "media",
        index,
        preferenceId,
        signalKind: "implementation",
        confidence: "observed"
      });
    }
  }
  for (const [index, declaration] of declarations.entries()) {
    for (const signal of passiveSignalsForDeclaration(declaration.property, declaration.value)) {
      matches.push({ input: "declaration", index, ...signal });
    }
  }
  return { ok: true, errors: [], matches };
}
