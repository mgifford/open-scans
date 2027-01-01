/**
 * Does a page respond to `prefers-contrast: more`, and if not, which text would
 * gain most from it?
 *
 * Uses only the page visit, stylesheets and axe results the scan already has:
 * no extra navigation, request or axe run. WCAG 2.2 A and AA do not require
 * this support, so the result is a recommendation and is never added to
 * failure counts.
 *
 * @module contrast-preference
 */
import { withTimeout } from "./with-timeout.mjs";

export const CONTRAST_PREFERENCE_STATUSES = Object.freeze([
  "supported",
  "missing",
  "review",
  "unknown"
]);

export const CONTRAST_GUIDE_URL =
  "https://mgifford.github.io/ACCESSIBILITY.md/examples/COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.html#when-support-for-more-contrast-is-missing";

const RECORDED_QUERIES = "__openScansContrastQueries";
const INSPECTION_BUDGET_MS = 1500;
const EVALUATE_TIMEOUT_MS = 5000;
const BODY_TIMEOUT_MS = 5000;
const MAX_PAIRS_PER_PAGE = 50;
const MAX_REPORTED = 5;

// `less`, `custom` and `no-preference` alone do not answer a request for more
// contrast. The bare feature matches `more`, so it counts.
const MORE_CONTRAST = /\(\s*prefers-contrast\s*(?::\s*more\s*)?\)/i;
const MORE_CONTRAST_RULE =
  /@(?:media|import|custom-media)\b[^{;]*\(\s*prefers-contrast\s*(?::\s*more\s*)?\)/i;

/** @param {string} query a media query list */
export function asksForMoreContrast(query) {
  return MORE_CONTRAST.test(String(query ?? ""));
}

function stripCssComments(text) {
  return String(text ?? "").replace(/\/\*[\s\S]*?(?:\*\/|$)/g, " ");
}

/** @param {string} css stylesheet source text */
export function cssRespondsToMoreContrast(css) {
  return MORE_CONTRAST_RULE.test(stripCssComments(css));
}

function importedUrls(css, baseUrl) {
  const pattern = /@import\s+(?:url\(\s*)?["']?([^"')\s;]+)/gi;
  return [...stripCssComments(css).matchAll(pattern)].map(([, url]) => {
    try {
      return new URL(url, baseUrl).href;
    } catch {
      return url;
    }
  });
}

/**
 * Start watching a page before it navigates. Stylesheet responses are only
 * remembered here; a body is read later, and only when the browser refuses to
 * expose that stylesheet's rules.
 */
export async function watchContrastPreference(page) {
  const responses = new Map();
  page.on("response", (response) => {
    try {
      const request = response.request();
      if (request.resourceType() !== "stylesheet" || request.frame() !== page.mainFrame()) return;
      for (let hop = request; hop; hop = hop.redirectedFrom()) responses.set(hop.url(), response);
    } catch {
      // A response without a frame cannot belong to this document's styles.
    }
  });
  await page.addInitScript((name) => {
    const original = window.matchMedia;
    if (typeof original !== "function") return;
    const queries = [];
    Object.defineProperty(window, name, { value: queries });
    window.matchMedia = function matchMedia(query) {
      if (queries.length < 500) queries.push(String(query).slice(0, 500));
      return original.call(window, query);
    };
  }, RECORDED_QUERIES);
  return responses;
}

// Runs in the page.
function inspectStyles({ name, budgetMs }) {
  const started = performance.now();
  const queries = [];
  const denied = [];
  let complete = true;
  const visited = new Set();

  const visitRules = (rules) => {
    for (const rule of rules) {
      if (performance.now() - started > budgetMs) {
        complete = false;
        return;
      }
      if (rule.media?.mediaText) queries.push(rule.media.mediaText);
      if (rule.styleSheet) visitSheet(rule.styleSheet);
      if (rule.cssRules?.length) visitRules(rule.cssRules);
    }
  };
  const visitSheet = (sheet) => {
    if (!sheet || visited.has(sheet)) return;
    visited.add(sheet);
    if (sheet.media?.mediaText) queries.push(sheet.media.mediaText);
    let rules;
    try {
      rules = sheet.cssRules;
    } catch {
      denied.push(sheet.href);
      return;
    }
    visitRules(rules);
  };
  const visitRoot = (root) => {
    for (const sheet of [...root.styleSheets, ...(root.adoptedStyleSheets ?? [])]) visitSheet(sheet);
    for (const element of root.querySelectorAll("*")) {
      if (element.shadowRoot) visitRoot(element.shadowRoot);
    }
  };
  visitRoot(document);
  for (const element of document.querySelectorAll("source[media]")) queries.push(element.media);

  return {
    queries: [...new Set(queries)].filter((query) => /prefers-contrast/i.test(query)),
    scriptQueries: [...new Set(window[name] ?? [])].filter((query) => /prefers-contrast/i.test(query)),
    denied,
    complete
  };
}

async function searchDeniedStyles(urls, responses) {
  const queue = [...urls];
  const seen = new Set();
  let complete = true;
  while (queue.length > 0) {
    const url = queue.shift();
    if (seen.has(url)) continue;
    seen.add(url);
    const response = responses.get(url);
    let body = null;
    if (response) {
      try {
        const read = await withTimeout(response.text(), BODY_TIMEOUT_MS);
        if (!read.timedOut) body = read.value;
      } catch {
        body = null;
      }
    }
    if (typeof body !== "string") {
      complete = false;
      continue;
    }
    if (cssRespondsToMoreContrast(body)) return { found: true, complete };
    queue.push(...importedUrls(body, response.url()));
  }
  return { found: false, complete };
}

/**
 * @returns {Promise<{status: string, reason: string}>} `missing` only when every
 * stylesheet could be read. A script that asks without any matching style is
 * `review`: fingerprinting libraries ask too, and change nothing.
 */
export async function detectContrastPreference(page, responses = new Map()) {
  try {
    const inspected = await withTimeout(
      page.evaluate(inspectStyles, { name: RECORDED_QUERIES, budgetMs: INSPECTION_BUDGET_MS }),
      EVALUATE_TIMEOUT_MS
    );
    if (inspected.timedOut) return { status: "unknown", reason: "The stylesheets took too long to inspect." };
    const { queries, scriptQueries, denied, complete } = inspected.value;
    if (queries.some(asksForMoreContrast)) {
      return { status: "supported", reason: "A style on this page responds to more contrast." };
    }
    const deniedResult = await searchDeniedStyles(denied, responses);
    if (deniedResult.found) {
      return { status: "supported", reason: "A stylesheet from another site responds to more contrast." };
    }
    if (!complete || !deniedResult.complete) {
      return { status: "unknown", reason: "Some stylesheets could not be read." };
    }
    if (scriptQueries.some(asksForMoreContrast)) {
      return { status: "review", reason: "A script asks about more contrast, but no styles respond to it." };
    }
    return { status: "missing", reason: "No style responds to more contrast." };
  } catch {
    return { status: "unknown", reason: "The stylesheets could not be inspected." };
  }
}

/**
 * Count text that passes AA but is below AAA, from axe's own `color-contrast`
 * passes. Text that fails AA is left out: it is already reported as a failure.
 *
 * @param {object[]} passes axe `results.passes`
 * @param {string} mode "light" or "dark"
 */
export function measureTextBelowAaa(passes, mode) {
  const nodes = (passes ?? []).find(({ id }) => id === "color-contrast")?.nodes ?? [];
  const pairs = new Map();
  let measured = 0;
  let belowAaa = 0;
  for (const node of nodes) {
    const data = (node.any ?? []).find(({ id }) => id === "color-contrast")?.data;
    const ratio = Number(data?.contrastRatio);
    if (!(ratio > 0)) continue;
    measured += 1;
    const required = parseFloat(data.expectedContrastRatio) <= 3 ? 4.5 : 7;
    if (ratio >= required) continue;
    belowAaa += 1;
    const key = `${data.fgColor} ${data.bgColor} ${required}`;
    const pair = pairs.get(key) ?? {
      mode,
      foreground: data.fgColor,
      background: data.bgColor,
      ratio,
      required,
      elements: 0,
      selector: [node.target?.[0]].flat().join(" ")
    };
    pair.elements += 1;
    pairs.set(key, pair);
  }
  return {
    mode,
    measured,
    belowAaa,
    pairs: [...pairs.values()].sort((a, b) => b.elements - a.elements).slice(0, MAX_PAIRS_PER_PAGE)
  };
}

/**
 * Combine pages. Text counts come only from pages without support, because
 * those are the pages the recommendation is about.
 *
 * @param {object[]} results reliably assessed page results
 */
export function summarizeContrastPreference(results) {
  const pages = Object.fromEntries(CONTRAST_PREFERENCE_STATUSES.map((status) => [status, 0]));
  let notChecked = 0;
  const modes = new Map();
  const pairs = new Map();
  const missingPages = [];
  for (const result of results ?? []) {
    const evidence = result?.axe?.contrastPreference;
    if (!Object.hasOwn(pages, evidence?.status)) {
      notChecked += 1;
      continue;
    }
    pages[evidence.status] += 1;
    if (evidence.status !== "missing" && evidence.status !== "review") continue;
    const url = result.finalUrl ?? result.submittedUrl ?? "";
    let pageBelowAaa = 0;
    for (const text of evidence.text ?? []) {
      const total = modes.get(text.mode) ?? { mode: text.mode, measured: 0, belowAaa: 0 };
      total.measured += text.measured;
      total.belowAaa += text.belowAaa;
      modes.set(text.mode, total);
      // Light and dark mode measure the same elements, so do not add them up.
      pageBelowAaa = Math.max(pageBelowAaa, text.belowAaa);
      for (const pair of text.pairs) {
        const key = `${pair.foreground} ${pair.background} ${pair.required}`;
        const { mode, ...details } = pair;
        const existing = pairs.get(key) ?? { ...details, url, byMode: new Map(), urls: new Set() };
        existing.byMode.set(mode, (existing.byMode.get(mode) ?? 0) + pair.elements);
        existing.urls.add(url);
        pairs.set(key, existing);
      }
    }
    missingPages.push({ url, status: evidence.status, belowAaa: pageBelowAaa });
  }
  return {
    pages,
    notChecked,
    modes: [...modes.values()],
    // The same colours in light and dark mode are one thing to fix, so their
    // elements are not added up twice.
    pairs: [...pairs.values()]
      .map(({ byMode, urls, ...pair }) => ({
        ...pair,
        modes: [...byMode.keys()],
        elements: Math.max(...byMode.values()),
        pages: urls.size
      }))
      .sort((a, b) => b.elements - a.elements)
      .slice(0, MAX_REPORTED),
    topPages: missingPages
      .filter(({ belowAaa }) => belowAaa > 0)
      .sort((a, b) => b.belowAaa - a.belowAaa)
      .slice(0, MAX_REPORTED)
  };
}

const plural = (count, one, many = `${one}s`) => `${count} ${count === 1 ? one : many}`;

/** Plain sentences shared by both report formats. Null when nothing was checked. */
export function describeContrastPreference(summary) {
  if (!summary) return null;
  const { supported, missing, review, unknown } = summary.pages;
  const checked = supported + missing + review + unknown;
  if (checked === 0) return null;

  const counts = [
    `${supported} of ${plural(checked, "checked page")} ${supported === 1 ? "has" : "have"} styles for more contrast.`
  ];
  if (missing > 0) counts.push(`${plural(missing, "page")} ${missing === 1 ? "has" : "have"} none.`);
  if (review > 0) {
    counts.push(`On ${plural(review, "page")} a script asks about more contrast but no styles respond, so check ${review === 1 ? "it" : "them"} by hand.`);
  }
  if (unknown > 0) {
    counts.push(`${plural(unknown, "page")} could not be determined because not every stylesheet could be read.`);
  }
  if (summary.notChecked > 0) counts.push(`${plural(summary.notChecked, "page")} ${summary.notChecked === 1 ? "was" : "were"} not checked.`);

  const needsWork = missing > 0;
  const measured = summary.modes.filter((mode) => mode.measured > 0);
  const below = measured.reduce((total, mode) => total + mode.belowAaa, 0);
  let need = null;
  if (needsWork || review > 0) {
    if (measured.length === 0) {
      need = "No text contrast could be measured on these pages, so the size of the gap is unknown.";
    } else if (below === 0) {
      need = "All measured text on these pages already reaches AAA contrast, so the need is lower. Borders, icons and focus indicators may still need more contrast.";
    } else {
      need = `${measured
        .map((mode) => `In ${mode.mode} mode, ${mode.belowAaa} of ${plural(mode.measured, "text element")} that ${mode.measured === 1 ? "meets" : "meet"} AA ${mode.belowAaa === 1 ? "is" : "are"} below AAA (7:1, or 4.5:1 for large text).`)
        .join(" ")} The colour pairs below affect the most text, so start there.`;
    }
  }

  return {
    needsWork,
    headline: needsWork
      ? `Recommendation: add support for \`prefers-contrast: more\`. ${supported > 0 ? "Some pages do" : "This site does"} not respond when a visitor asks their system for more contrast.`
      : review > 0 || unknown > 0
        ? "Support for `prefers-contrast: more` needs a manual check."
        : "Every checked page has styles for `prefers-contrast: more`. Check by hand that they help.",
    why: needsWork
      ? "People with low vision, or anyone in bright light, can ask for more contrast in their system settings, for example with Increase contrast in macOS and iOS. Keep your default colours at AA and use stronger ones only when a visitor asks. WCAG 2.2 A and AA do not require this, so it is not counted as a failure."
      : null,
    counts: counts.join(" "),
    need,
    example: needsWork
      ? "@media (prefers-contrast: more) {\n  :root {\n    /* Replace these with your own custom properties. Aim for 7:1, or\n       4.5:1 for large text. Add a second set if you have a dark mode. */\n    --text-muted: #333333;\n    --link: #003d99;\n    --border: #595959;\n  }\n}"
      : null
  };
}

const PAIR_HEADINGS = ["Mode", "Text colour", "Background", "Contrast now", "Aim for", "Text elements", "Pages", "Example element"];

function pairCells(pair) {
  return [pair.modes.join(" and "), pair.foreground, pair.background, `${pair.ratio}:1`, `${pair.required}:1`, pair.elements, pair.pages, pair.selector];
}

/** @param {(value: any) => string} esc HTML escaping function */
export function renderContrastPreferenceHtml(summary, esc) {
  const text = describeContrastPreference(summary);
  if (!text) return "";
  const inline = (value) => esc(value).replace(/`([^`]+)`/g, "<code>$1</code>");
  const table = summary.pairs.length > 0
    ? `<div class="table-wrapper" role="region" aria-label="Colour pairs to improve first" tabindex="0">
        <table class="common-issues-table">
          <caption>Colour pairs to improve first when a visitor asks for more contrast</caption>
          <thead><tr>${PAIR_HEADINGS.map((heading) => `<th scope="col">${heading}</th>`).join("")}</tr></thead>
          <tbody>
            ${summary.pairs.map((pair) => `<tr>${pairCells(pair).map((cell, index) =>
              index === 7 ? `<td><code>${esc(cell)}</code> on <a href="${esc(pair.url)}">${esc(pair.url)}</a></td>` : `<td>${esc(cell)}</td>`).join("")}</tr>`).join("\n            ")}
          </tbody>
        </table>
      </div>`
    : "";
  const pages = summary.topPages.length > 1
    ? `<h3>Pages with the most text below AAA</h3>
      <ul>${summary.topPages.map((page) => `<li><a href="${esc(page.url)}">${esc(page.url)}</a>: ${esc(plural(page.belowAaa, "text element"))}</li>`).join("")}</ul>`
    : "";
  return `<section id="more-contrast" class="remediation-workspace" aria-labelledby="more-contrast-heading">
      <h2 id="more-contrast-heading" class="section-heading" tabindex="-1">Support for more contrast</h2>
      <p><strong>${inline(text.headline)}</strong></p>
      ${text.why ? `<p>${inline(text.why)}</p>` : ""}
      <p>${inline(text.counts)}</p>
      ${text.need ? `<p>${inline(text.need)}</p>` : ""}
      ${table}
      ${pages}
      ${text.example ? `<h3>Example</h3>
      <pre tabindex="0" role="region" aria-label="Example CSS"><code>${esc(text.example)}</code></pre>
      <p><a href="${esc(CONTRAST_GUIDE_URL)}">How to support more contrast</a></p>` : ""}
      <p class="data-note">This checks whether styles exist, not whether they work. Text over images or gradients is not measured.</p>
    </section>`;
}

/** @param {(value: any) => string} escMd Markdown escaping function */
export function renderContrastPreferenceMarkdown(summary, escMd) {
  const text = describeContrastPreference(summary);
  if (!text) return "";
  const lines = ["## Support for more contrast", "", `**${text.headline}**`, ""];
  if (text.why) lines.push(text.why, "");
  lines.push(text.counts, "");
  if (text.need) lines.push(text.need, "");
  if (summary.pairs.length > 0) {
    lines.push(`| ${PAIR_HEADINGS.join(" | ")} |`, `|${PAIR_HEADINGS.map(() => "---").join("|")}|`);
    for (const pair of summary.pairs) lines.push(`| ${pairCells(pair).map((cell, index) =>
      index === 7 ? `\`${escMd(cell).replaceAll("`", "'")}\`` : escMd(cell)).join(" | ")} |`);
    lines.push("");
  }
  if (text.example) lines.push("```css", text.example, "```", "", `[How to support more contrast](${CONTRAST_GUIDE_URL})`, "");
  lines.push("This checks whether styles exist, not whether they work. Text over images or gradients is not measured.", "");
  return lines.join("\n");
}
