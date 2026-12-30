/**
 * Dependency-free user-preference recognizers shared by the browser wrapper,
 * the JSONL batch interface and cross-language consumers.
 *
 * Inputs are already-extracted CSS media-query strings, CSS property/value
 * pairs, or bounded CSS source text (comments and quoted strings are ignored).
 * It does not inspect a DOM, fetch a resource or decide conformance. It imports
 * nothing.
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
  maxCssSourceLength: 60000,
  maxScriptSourceLength: 60000,
  maxHeaderEntries: 200,
  maxHeaderNameLength: 128,
  maxHeaderValueLength: 2048,
  maxControls: 200,
  maxControlLabels: 8,
  maxControlLabelLength: 200,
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

const STORAGE_PREFERENCE_TERMS = Object.freeze({
  colorScheme: ["theme", "colorscheme", "colormode", "darkmode", "lightmode", "appearance"],
  contrast: ["contrast"],
  reducedMotion: ["reducedmotion", "reducemotion", "motion"],
  reducedTransparency: ["transparency"],
  reducedData: ["savedata", "reduceddata", "datasaver"],
  monochrome: ["monochrome"]
});

function storagePreferencesForKey(key) {
  const normalized = String(key).toLowerCase().replace(/[^a-z0-9]+/g, "");
  return Object.entries(STORAGE_PREFERENCE_TERMS)
    .filter(([, terms]) => terms.some((term) => normalized.includes(term)))
    .map(([preferenceId]) => preferenceId);
}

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

const PREFERENCE_CLIENT_HINTS = Object.freeze({
  "sec-ch-prefers-color-scheme": "colorScheme",
  "sec-ch-prefers-reduced-motion": "reducedMotion"
});

const VARIED_PREFERENCE_HEADERS = Object.freeze({
  ...PREFERENCE_CLIENT_HINTS,
  "save-data": "reducedData"
});

function validateHeaders(headers, field, allowedNames, caps, errors) {
  if (headers === undefined) return {};
  if (!isRecord(headers)) {
    errors.push(`${field}: must be an object mapping header names to values`);
    return {};
  }
  const entries = Object.entries(headers)
    .filter(([name]) => typeof name === "string" && allowedNames.has(name.toLowerCase()));
  if (entries.length > caps.maxHeaderEntries) {
    errors.push(`${field}: must contain at most ${caps.maxHeaderEntries} entries`);
    return {};
  }
  const normalized = {};
  for (const [name, value] of entries) {
    if (typeof name !== "string" || name.length === 0 || name.length > caps.maxHeaderNameLength) {
      errors.push(`${field}: header name must be a non-empty string of at most ${caps.maxHeaderNameLength} characters`);
      continue;
    }
    if (!/^[!#$%&'*+.^_`|~0-9a-z-]+$/i.test(name)) {
      errors.push(`${field}: invalid header name '${name.slice(0, 64)}'`);
      continue;
    }
    if (typeof value !== "string" || value.length > caps.maxHeaderValueLength) {
      errors.push(`${field}.${name}: value must be a string of at most ${caps.maxHeaderValueLength} characters`);
      continue;
    }
    normalized[name.toLowerCase()] = value;
  }
  return normalized;
}

/**
 * Classify the small set of HTTP preference metadata relevant to this slice.
 * Request hints and Save-Data are environment observations; Accept-CH,
 * Critical-CH and Vary entries are negotiation metadata candidates. Inputs are
 * name/value objects; unrelated headers (cookies, auth) are ignored and never
 * returned in matches.
 *
 * @param {{requestHeaders?: Record<string,string>, responseHeaders?: Record<string,string>}} input
 * @param {{limits?: Partial<typeof USER_PREFERENCE_RECOGNITION_LIMITS>}} [options]
 */
export function classifyUserPreferenceHeaders(input = {}, { limits = {} } = {}) {
  const caps = { ...USER_PREFERENCE_RECOGNITION_LIMITS, ...limits };
  const errors = [];
  const requestHeaders = validateHeaders(
    input.requestHeaders,
    "requestHeaders",
    new Set([...Object.keys(PREFERENCE_CLIENT_HINTS), "save-data"]),
    caps,
    errors
  );
  const responseHeaders = validateHeaders(
    input.responseHeaders,
    "responseHeaders",
    new Set(["accept-ch", "critical-ch", "vary"]),
    caps,
    errors
  );
  if (errors.length > 0) return { ok: false, errors, matches: [] };

  const matches = [];
  const seen = new Set();
  const add = (match) => {
    const key = `${match.input}\u0000${match.index}\u0000${match.header}\u0000${match.token}\u0000${match.preferenceId}`;
    if (seen.has(key)) return;
    seen.add(key);
    matches.push(match);
  };

  for (const [index, [name, value]] of Object.entries(requestHeaders).entries()) {
    const preferenceId = PREFERENCE_CLIENT_HINTS[name];
    if (preferenceId) {
      add({
        input: "requestHeader",
        index,
        header: name,
        token: name,
        preferenceId,
        signalKind: "environment",
        confidence: "observed"
      });
    } else if (name === "save-data" && value.trim().toLowerCase() === "on") {
      add({
        input: "requestHeader",
        index,
        header: name,
        token: name,
        preferenceId: "reducedData",
        signalKind: "environment",
        confidence: "observed"
      });
    }
  }

  for (const [index, [name, value]] of Object.entries(responseHeaders).entries()) {
    if (name !== "accept-ch" && name !== "critical-ch" && name !== "vary") continue;
    const mapping = name === "vary" ? VARIED_PREFERENCE_HEADERS : PREFERENCE_CLIENT_HINTS;
    const tokens = [...new Set(
      value.split(",").map((token) => token.trim().replace(/^"|"$/g, "").toLowerCase()).filter(Boolean)
    )];
    for (const token of tokens) {
      const preferenceId = mapping[token];
      if (!preferenceId) continue;
      add({
        input: "responseHeader",
        index,
        header: name,
        token,
        preferenceId,
        signalKind: "metadata",
        confidence: "candidate"
      });
    }
  }

  return { ok: true, errors: [], matches };
}

const CONTROL_LABEL_PATTERNS = Object.freeze([
  {
    preferenceId: "colorScheme",
    patterns: [
      /^(?:dark|light)$/i,
      /\b(?:dark|light)\s+(?:mode|theme|colour scheme|color scheme)\b/i,
      /\b(?:switch to|use)\s+(?:dark|light)\b/i,
      /\b(?:colour|color)\s+(?:scheme|schemes|mode)\b/i,
      /\b(?:theme|appearance)\b/i
    ]
  },
  {
    preferenceId: "forcedColors",
    patterns: [/\bforced[- ]colou?rs?\b/i]
  },
  {
    preferenceId: "contrast",
    patterns: [
      /\bhigh[- ]contrast\b/i,
      /\b(?:increase|more|less|reduce)\s+contrast\b/i
    ]
  },
  {
    preferenceId: "reducedMotion",
    patterns: [
      /\b(?:reduce|reduced|less|minimize|disable|pause)\s+(?:motion|animations?)\b/i,
      /\bprefers-reduced-motion\b/i
    ]
  },
  {
    preferenceId: "reducedTransparency",
    patterns: [/\b(?:reduce|reduced|less|disable)\s+transparency\b/i]
  },
  {
    preferenceId: "reducedData",
    patterns: [/\b(?:save data|data saver|low data|reduce data)\b/i]
  },
  {
    preferenceId: "monochrome",
    patterns: [/\bmonochrome\b/i, /\bgr[ae]yscale\b/i]
  },
  {
    preferenceId: "focus",
    patterns: [
      /\bfocus\s+(?:outline|indicator|ring|highlight|appearance)\b/i,
      /\b(?:always show|enhance)\s+focus\b/i
    ]
  }
]);

function normalizeControlLabel(label) {
  return String(label ?? "").replace(/\s+/g, " ").trim();
}

/**
 * Classify visible label text of already-extracted interactive controls as
 * preference-control candidates. This is deliberately not an accessible-name
 * algorithm: callers pass labels they found, and matching is English-first and
 * lexical. It never asserts that a control exists in an accessibility tree or
 * that activating it changes a preference.
 *
 * @param {unknown} controls
 * @param {{limits?: Partial<typeof USER_PREFERENCE_RECOGNITION_LIMITS>}} [options]
 */
export function classifyUserPreferenceControlLabels(controls, { limits = {} } = {}) {
  const caps = { ...USER_PREFERENCE_RECOGNITION_LIMITS, ...limits };
  if (controls === undefined) return { ok: true, errors: [], matches: [] };
  if (!Array.isArray(controls)) {
    return { ok: false, errors: ["controls: must be an array"], matches: [] };
  }
  if (controls.length > caps.maxControls) {
    return { ok: false, errors: [`controls: must contain at most ${caps.maxControls} entries`], matches: [] };
  }
  const errors = [];
  const matches = [];
  for (const [index, control] of controls.entries()) {
    if (!isRecord(control)) {
      errors.push(`controls[${index}]: must be an object`);
      continue;
    }
    for (const key of Object.keys(control)) {
      if (!["tag", "role", "labels", "selector"].includes(key)) {
        errors.push(`controls[${index}]: unexpected property '${key}'`);
      }
    }
    const labels = control.labels;
    if (!Array.isArray(labels)) {
      errors.push(`controls[${index}].labels: must be an array of strings`);
      continue;
    }
    if (labels.length > caps.maxControlLabels) {
      errors.push(`controls[${index}].labels: must contain at most ${caps.maxControlLabels} entries`);
      continue;
    }
    const normalized = [];
    for (const [labelIndex, label] of labels.entries()) {
      if (typeof label !== "string" || label.length === 0) {
        errors.push(`controls[${index}].labels[${labelIndex}]: must be a non-empty string`);
        continue;
      }
      if (label.length > caps.maxControlLabelLength) {
        errors.push(`controls[${index}].labels[${labelIndex}]: exceeds ${caps.maxControlLabelLength} characters`);
        continue;
      }
      normalized.push(normalizeControlLabel(label));
    }
    const found = new Set();
    for (const label of normalized) {
      for (const { preferenceId, patterns } of CONTROL_LABEL_PATTERNS) {
        if (found.has(preferenceId)) continue;
        if (!patterns.some((pattern) => pattern.test(label))) continue;
        found.add(preferenceId);
        matches.push({
          input: "control",
          index,
          preferenceId,
          signalKind: "preference-control",
          confidence: "candidate",
          label
        });
      }
    }
  }
  if (errors.length > 0) return { ok: false, errors, matches: [] };
  return { ok: true, errors: [], matches };
}

/**
 * Single-signal convenience wrapper. Use passiveSignalsForDeclaration to keep
 * every signal a declaration can carry.
 */
export function passiveSignalForDeclaration(property, value) {
  return passiveSignalsForDeclaration(property, value)[0] ?? null;
}

/**
 * Remove comments, quoted strings and url(...) payloads while preserving
 * character offsets. Quoted examples and commented-out CSS must not become
 * strong source evidence. Malformed, unterminated CSS is reported rather than
 * scanned as if it were complete.
 */
function maskCssCommentsAndStrings(source) {
  const text = String(source ?? "");
  const chars = new Array(text.length);
  let i = 0;
  const fill = (start, end) => {
    for (let j = start; j < end; j += 1) {
      chars[j] = text[j] === "\n" ? "\n" : text[j] === "\r" ? "\r" : " ";
    }
  };
  while (i < text.length) {
    if (text[i] === "/" && text[i + 1] === "*") {
      const end = text.indexOf("*/", i + 2);
      if (end === -1) return { ok: false, error: "unterminated CSS comment" };
      fill(i, end + 2);
      i = end + 2;
      continue;
    }
    if (text[i] === "\"" || text[i] === "'") {
      const quote = text[i];
      let j = i + 1;
      let closed = false;
      while (j < text.length) {
        if (text[j] === "\\") {
          j += 2;
          continue;
        }
        if (text[j] === quote) {
          closed = true;
          j += 1;
          break;
        }
        j += 1;
      }
      if (!closed) return { ok: false, error: "unterminated CSS string" };
      fill(i, j);
      i = j;
      continue;
    }
    chars[i] = text[i];
    i += 1;
  }
  let masked = chars.join("");
  masked = masked.replace(/url\(\s*[^)]*\)/gi, (value) => {
    const interiorStart = value.indexOf("(") + 1;
    const interiorEnd = value.lastIndexOf(")");
    return `${value.slice(0, interiorStart)}${" ".repeat(Math.max(0, interiorEnd - interiorStart))}${value.slice(interiorEnd)}`;
  });
  return { ok: true, masked };
}

function sourceMatchOffset(match, source) {
  return typeof match.index === "number" && match.index >= 0 ? match.index : source.indexOf(match[0]);
}

/**
 * Scan CSS source text that was already delivered to the caller. This is a
 * conservative lexical scan for @media/@import feature names and declarations;
 * it is not a CSS parser or evidence that the rule applies. Comments, quoted
 * strings and url() payloads are ignored.
 *
 * @param {unknown} cssText
 * @param {{limits?: Partial<typeof USER_PREFERENCE_RECOGNITION_LIMITS>}} [options]
 */
export function recognizeUserPreferenceCssSource(cssText, { limits = {} } = {}) {
  const caps = { ...USER_PREFERENCE_RECOGNITION_LIMITS, ...limits };
  if (typeof cssText !== "string") {
    return { ok: false, errors: ["cssSource: must be a string"], matches: [], mediaQueries: [], declarations: [] };
  }
  if (cssText.length > caps.maxCssSourceLength) {
    return {
      ok: false,
      errors: [`cssSource: exceeds ${caps.maxCssSourceLength} characters`],
      matches: [],
      mediaQueries: [],
      declarations: []
    };
  }
  const mask = maskCssCommentsAndStrings(cssText);
  if (!mask.ok) {
    return { ok: false, errors: [`cssSource: ${mask.error}`], matches: [], mediaQueries: [], declarations: [] };
  }
  const masked = mask.masked;
  const mediaQueries = [];
  const declarations = [];
  const matches = [];
  const atRulePattern = /@(media|import)\b([^;{]*)/gi;
  for (const match of masked.matchAll(atRulePattern)) {
    const query = match[2].trim();
    if (!query) continue;
    const offset = sourceMatchOffset(match, masked);
    mediaQueries.push({ rule: `@${match[1].toLowerCase()}`, query, offset });
    for (const preferenceId of passivePreferencesInQuery(query)) {
      matches.push({
        input: "cssSource",
        preferenceId,
        signalKind: "implementation",
        confidence: "observed",
        sourceOffset: offset
      });
    }
  }
  const declarationPattern = /(?:^|[;{}])\s*([-_a-zA-Z][-_a-zA-Z0-9]*)\s*:\s*([^;{}]*)(?=[;}])/g;
  for (const match of masked.matchAll(declarationPattern)) {
    const property = match[1].trim().toLowerCase();
    const value = match[2].trim();
    const offset = sourceMatchOffset(match, masked) + Math.max(0, match[0].toLowerCase().indexOf(property));
    declarations.push({ property, value, offset });
    for (const signal of passiveSignalsForDeclaration(property, value)) {
      matches.push({
        input: "cssSource",
        preferenceId: signal.preferenceId,
        signalKind: signal.signalKind,
        confidence: signal.confidence,
        sourceOffset: offset
      });
    }
  }
  return { ok: true, errors: [], matches, mediaQueries, declarations };
}

function maskJavaScriptCommentsAndStrings(source) {
  const text = String(source ?? "");
  const chars = new Array(text.length);
  let i = 0;
  const fill = (start, end) => {
    for (let j = start; j < end; j += 1) {
      chars[j] = text[j] === "\n" ? "\n" : text[j] === "\r" ? "\r" : " ";
    }
  };
  while (i < text.length) {
    if (text[i] === "/" && text[i + 1] === "/") {
      const lineEnd = text.indexOf("\n", i + 2);
      const end = lineEnd === -1 ? text.length : lineEnd;
      fill(i, end);
      i = end;
      continue;
    }
    if (text[i] === "/" && text[i + 1] === "*") {
      const end = text.indexOf("*/", i + 2);
      if (end === -1) return { ok: false, error: "unterminated JavaScript comment" };
      fill(i, end + 2);
      i = end + 2;
      continue;
    }
    if (text[i] === "'" || text[i] === "\"" || text[i] === "`") {
      const quote = text[i];
      let j = i + 1;
      let closed = false;
      while (j < text.length) {
        if (text[j] === "\\") {
          j += 2;
          continue;
        }
        if (text[j] === quote) {
          closed = true;
          j += 1;
          break;
        }
        j += 1;
      }
      if (!closed) return { ok: false, error: "unterminated JavaScript string" };
      fill(i, j);
      i = j;
      continue;
    }
    chars[i] = text[i];
    i += 1;
  }
  return { ok: true, masked: chars.join("") };
}

function skipJavaScriptTrivia(source, start) {
  let index = start;
  while (index < source.length) {
    if (/\s/.test(source[index])) {
      index += 1;
      continue;
    }
    if (source[index] === "/" && source[index + 1] === "/") {
      const newline = source.indexOf("\n", index + 2);
      index = newline === -1 ? source.length : newline + 1;
      continue;
    }
    if (source[index] === "/" && source[index + 1] === "*") {
      const end = source.indexOf("*/", index + 2);
      index = end === -1 ? source.length : end + 2;
      continue;
    }
    break;
  }
  return index;
}

function readStaticJavaScriptString(source, start) {
  let index = skipJavaScriptTrivia(source, start);
  const quote = source[index];
  if (quote !== "'" && quote !== "\"" && quote !== "`") return null;
  let value = "";
  index += 1;
  while (index < source.length) {
    const char = source[index];
    if (char === "\\") {
      if (index + 1 >= source.length) return null;
      if (source[index + 1] !== "\n" && source[index + 1] !== "\r") value += source[index + 1];
      index += 2;
      continue;
    }
    if (char === quote) return { value, end: index + 1 };
    if (quote !== "`" && (char === "\n" || char === "\r")) return null;
    if (quote === "`" && char === "$" && source[index + 1] === "{") return null;
    value += char;
    index += 1;
  }
  return null;
}

function matchMediaChangeListener(scriptText, masked, literalEnd) {
  const tail = masked.slice(literalEnd);
  const call = /^\s*\)\s*(?:\?\.|\.)\s*(addEventListener|addListener)\s*\(/.exec(tail);
  if (!call) return null;
  if (call[1] === "addListener") return call[1];
  const event = readStaticJavaScriptString(scriptText, literalEnd + call[0].length);
  return event?.value === "change" ? call[1] : null;
}

/**
 * Scan already-delivered JavaScript source for literal matchMedia() queries,
 * direct matchMedia change listeners, navigator.connection.saveData references,
 * User Preferences API property/override tokens, theme-attribute access and
 * preference-associated storage keys, plus motion-API usage only when the same
 * source also has a reduced-motion query. Comments and quoted code examples are
 * ignored. This is deliberately lexical, not a JS parser or runtime proof;
 * results are candidates only.
 *
 * @param {unknown} scriptText
 * @param {{limits?: Partial<typeof USER_PREFERENCE_RECOGNITION_LIMITS>}} [options]
 */
export function recognizeUserPreferenceScriptSource(scriptText, { limits = {} } = {}) {
  const caps = { ...USER_PREFERENCE_RECOGNITION_LIMITS, ...limits };
  if (typeof scriptText !== "string") {
    return { ok: false, errors: ["scriptSource: must be a string"], matches: [] };
  }
  if (scriptText.length > caps.maxScriptSourceLength) {
    return { ok: false, errors: [`scriptSource: exceeds ${caps.maxScriptSourceLength} characters`], matches: [] };
  }
  const maskedResult = maskJavaScriptCommentsAndStrings(scriptText);
  if (!maskedResult.ok) return { ok: false, errors: [`scriptSource: ${maskedResult.error}`], matches: [] };
  const { masked } = maskedResult;
  const matches = [];
  const callPattern = /\bmatchMedia\s*\(/g;
  for (const match of masked.matchAll(callPattern)) {
    const literal = readStaticJavaScriptString(scriptText, match.index + match[0].length);
    if (!literal) continue;
    for (const preferenceId of passivePreferencesInQuery(literal.value)) {
      matches.push({
        input: "scriptSource",
        preferenceId,
        signalKind: "implementation",
        confidence: "candidate",
        token: "matchMedia",
        query: literal.value,
        sourceOffset: match.index
      });
    }
    const listener = matchMediaChangeListener(scriptText, masked, literal.end);
    if (listener) {
      for (const preferenceId of passivePreferencesInQuery(literal.value)) {
        matches.push({
          input: "scriptSource",
          preferenceId,
          signalKind: "implementation",
          confidence: "candidate",
          token: "matchMedia-listener",
          query: literal.value,
          sourceOffset: match.index
        });
      }
    }
  }
  const saveDataPattern = /\bnavigator\s*\.\s*connection\s*\.\s*saveData\b/g;
  for (const match of masked.matchAll(saveDataPattern)) {
    matches.push({
      input: "scriptSource",
      preferenceId: "reducedData",
      signalKind: "implementation",
      confidence: "candidate",
      token: "navigator.connection.saveData",
      sourceOffset: match.index
    });
  }
  const preferenceApiPattern = /\bnavigator\s*(?:\?\.|\.)\s*preferences\s*(?:\?\.|\.)\s*(colorScheme|contrast|reducedMotion|reducedTransparency|reducedData)\b/g;
  for (const match of masked.matchAll(preferenceApiPattern)) {
    const property = match[1];
    matches.push({
      input: "scriptSource",
      preferenceId: property,
      signalKind: "implementation",
      confidence: "candidate",
      token: `navigator.preferences.${property}`,
      sourceOffset: match.index
    });
    const override = /^\s*(?:\?\.|\.)\s*(requestOverride|clearOverride)\s*\(/.exec(
      masked.slice(match.index + match[0].length)
    );
    if (override) {
      matches.push({
        input: "scriptSource",
        preferenceId: property,
        signalKind: "override-candidate",
        confidence: "candidate",
        token: `navigator.preferences.${property}.${override[1]}`,
        sourceOffset: match.index
      });
    }
  }
  const datasetThemePattern = /\bdataset\s*(?:\?\.|\.)\s*theme\b/g;
  for (const match of masked.matchAll(datasetThemePattern)) {
    matches.push({
      input: "scriptSource",
      preferenceId: "colorScheme",
      signalKind: "implementation",
      confidence: "candidate",
      token: "dataset.theme",
      sourceOffset: match.index
    });
  }
  const attributeCallPattern = /\b(?:set|get|remove|has|toggle)Attribute\s*\(/g;
  for (const match of masked.matchAll(attributeCallPattern)) {
    const attribute = readStaticJavaScriptString(scriptText, match.index + match[0].length);
    if (!attribute || !/^data-theme$/i.test(attribute.value.trim())) continue;
    matches.push({
      input: "scriptSource",
      preferenceId: "colorScheme",
      signalKind: "implementation",
      confidence: "candidate",
      token: "data-theme",
      sourceOffset: match.index
    });
  }
  const attributeSelectorPattern = /\bquerySelector(?:All)?\s*\(/g;
  for (const match of masked.matchAll(attributeSelectorPattern)) {
    const selector = readStaticJavaScriptString(scriptText, match.index + match[0].length);
    if (!selector || !/(?:^|[^\w-])data-theme(?:$|[^\w-])/i.test(selector.value)) continue;
    matches.push({
      input: "scriptSource",
      preferenceId: "colorScheme",
      signalKind: "implementation",
      confidence: "candidate",
      token: "data-theme",
      sourceOffset: match.index
    });
  }
  const storageMethodPattern = /\b(localStorage|sessionStorage)\s*(?:\?\.|\.)\s*(getItem|setItem|removeItem)\s*\(/g;
  for (const match of masked.matchAll(storageMethodPattern)) {
    const literal = readStaticJavaScriptString(scriptText, match.index + match[0].length);
    if (!literal || literal.value.length > 200) continue;
    for (const preferenceId of storagePreferencesForKey(literal.value)) {
      matches.push({
        input: "scriptSource",
        preferenceId,
        signalKind: "implementation",
        confidence: "candidate",
        token: `${match[1]}.${match[2]}`,
        storageKey: literal.value,
        sourceOffset: match.index
      });
    }
  }
  const storagePropertyPattern = /\b(localStorage|sessionStorage)\s*(?:\?\.|\.)\s*([A-Za-z_$][\w$]*)\b/g;
  for (const match of masked.matchAll(storagePropertyPattern)) {
    if (["getItem", "setItem", "removeItem", "clear", "key", "length"].includes(match[2])) continue;
    for (const preferenceId of storagePreferencesForKey(match[2])) {
      matches.push({
        input: "scriptSource",
        preferenceId,
        signalKind: "implementation",
        confidence: "candidate",
        token: `${match[1]}.${match[2]}`,
        storageKey: match[2],
        sourceOffset: match.index
      });
    }
  }
  if (matches.some((match) => match.preferenceId === "reducedMotion" && match.signalKind === "implementation")) {
    const motionApiPattern = /\b(getAnimations|requestAnimationFrame)\s*\(/g;
    for (const match of masked.matchAll(motionApiPattern)) {
      matches.push({
        input: "scriptSource",
        preferenceId: "reducedMotion",
        signalKind: "weak-signal",
        confidence: "candidate",
        token: match[1],
        sourceOffset: match.index
      });
    }
  }
  return { ok: true, errors: [], matches };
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
    if (key !== "media" && key !== "declarations" && key !== "cssSource" && key !== "scriptSource" &&
        key !== "requestHeaders" && key !== "responseHeaders" && key !== "controls") {
      errors.push(`record: unexpected property '${key}'`);
    }
  }

  const media = record.media ?? [];
  const declarations = record.declarations ?? [];
  const hasCssSource = record.cssSource !== undefined;
  const hasScriptSource = record.scriptSource !== undefined;
  if (hasCssSource && typeof record.cssSource !== "string") {
    errors.push("record.cssSource: must be a string");
  } else if (hasCssSource && record.cssSource.length > caps.maxCssSourceLength) {
    errors.push(`record.cssSource: exceeds ${caps.maxCssSourceLength} characters`);
  }
  if (hasScriptSource && typeof record.scriptSource !== "string") {
    errors.push("record.scriptSource: must be a string");
  } else if (hasScriptSource && record.scriptSource.length > caps.maxScriptSourceLength) {
    errors.push(`record.scriptSource: exceeds ${caps.maxScriptSourceLength} characters`);
  }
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
  if (hasCssSource) {
    const sourceResult = recognizeUserPreferenceCssSource(record.cssSource, { limits: caps });
    if (!sourceResult.ok) return { ok: false, errors: sourceResult.errors, matches: [] };
    matches.push(...sourceResult.matches);
  }
  if (hasScriptSource) {
    const sourceResult = recognizeUserPreferenceScriptSource(record.scriptSource, { limits: caps });
    if (!sourceResult.ok) return { ok: false, errors: sourceResult.errors, matches: [] };
    matches.push(...sourceResult.matches);
  }
  const headerResult = classifyUserPreferenceHeaders({
    requestHeaders: record.requestHeaders,
    responseHeaders: record.responseHeaders
  }, { limits: caps });
  if (!headerResult.ok) return { ok: false, errors: headerResult.errors, matches: [] };
  matches.push(...headerResult.matches);
  const controlResult = classifyUserPreferenceControlLabels(record.controls, { limits: caps });
  if (!controlResult.ok) return { ok: false, errors: controlResult.errors, matches: [] };
  matches.push(...controlResult.matches);
  return { ok: true, errors: [], matches };
}
