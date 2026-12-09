/**
 * Deterministic technology-context detection from already-captured evidence.
 *
 * This module never launches a browser, navigates, fetches a page or calls a
 * model. It reads rendered HTML that the scan already captured (inline during
 * report generation, or from the compact dom-snapshots sidecar) and records
 * what was observed separately from what was inferred.
 *
 * Detecting a platform does not establish component ownership, a version, or
 * that a framework-specific repair is applicable.
 */

const SIGNALS = [
  {
    technology: "SharePoint",
    identity: [
      { id: "layouts-15-path", pattern: /\/_layouts\/15\//i, description: "SharePoint /_layouts/15/ asset path" },
      { id: "sharepoint-team-services", pattern: /MicrosoftSharePointTeamServices/i, description: "MicrosoftSharePointTeamServices metadata" },
      { id: "sharepoint-sod", pattern: /\bSP\.SOD\b|g_SPOffSwitches/i, description: "SharePoint Script On Demand bootstrap" }
    ],
    versionPatterns: [
      /<meta[^>]+name=["']MicrosoftSharePointTeamServices["'][^>]+content=["']([^"']+)["']/i,
      /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']MicrosoftSharePointTeamServices["']/i
    ],
    retrieval: { framework: "sharepoint" }
  },
  {
    technology: "Drupal",
    identity: [
      { id: "drupal-settings", pattern: /drupalSettings|Drupal\.settings/i, description: "Drupal settings object" },
      { id: "drupal-selector", pattern: /data-drupal-selector|data-drupal-/i, description: "Drupal data attribute" },
      { id: "drupal-files", pattern: /\/sites\/default\/files\//i, description: "Drupal sites/default/files path" }
    ],
    versionPatterns: [
      /<meta[^>]+name=["']Generator["'][^>]+content=["']Drupal\s+([^"']+)["']/i,
      /<meta[^>]+content=["']Drupal\s+([^"']+)["'][^>]+name=["']Generator["']/i
    ],
    retrieval: { framework: "drupal" }
  },
  {
    technology: "WordPress",
    identity: [
      { id: "wp-content", pattern: /\/wp-content\//i, description: "WordPress wp-content path" },
      { id: "wp-json", pattern: /\/wp-json\//i, description: "WordPress REST route" }
    ],
    versionPatterns: [
      /<meta[^>]+name=["']generator["'][^>]+content=["']WordPress\s+([^"']+)["']/i
    ],
    retrieval: { framework: "wordpress" }
  },
  {
    technology: "React",
    identity: [
      { id: "react-root", pattern: /data-reactroot|__REACT_DEVTOOLS_GLOBAL_HOOK__/i, description: "React root or devtools marker" }
    ],
    versionPatterns: [],
    retrieval: { framework: "react" }
  }
];

export const TECHNOLOGY_CONTEXT_SCHEMA_VERSION = "open-scans-technology-context/1";

function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

function firstMatch(html, signal) {
  const match = signal.pattern.exec(html);
  return match ? { match, signal } : null;
}

function versionFrom(html, patterns) {
  for (const pattern of patterns) {
    const match = pattern.exec(html);
    if (match?.[1]) return match[1].trim();
  }
  return null;
}

function unknownContext(reason, missingContext = []) {
  return {
    schemaVersion: TECHNOLOGY_CONTEXT_SCHEMA_VERSION,
    technology: "unknown",
    identityStatus: "unknown",
    version: null,
    versionStatus: "unknown",
    componentOwnership: "unknown",
    componentOwnershipStatus: "unknown",
    evidenceReferences: [],
    retrievalContext: {
      platform: "web",
      completeness: "unknown",
      frameworks: [],
      design_systems: [],
      dependencies: [],
      component_libraries: []
    },
    missingContext,
    limitations: [reason, "Rendered markup does not establish source ownership."]
  };
}

/**
 * @param {{html?: string, url?: string}} evidence
 * @returns {object} Technology context record
 */
export function detectTechnologyContext({ html = "", url = "" } = {}) {
  if (!html) return unknownContext("No captured rendered HTML was available for this page.", ["rendered-html", "component-source", "framework-version"]);

  for (const candidate of SIGNALS) {
    const found = candidate.identity.map((signal) => firstMatch(html, signal)).filter(Boolean);
    if (found.length === 0) continue;
    const version = versionFrom(html, candidate.versionPatterns);
    return {
      schemaVersion: TECHNOLOGY_CONTEXT_SCHEMA_VERSION,
      technology: candidate.technology,
      identityStatus: "detected",
      version,
      versionStatus: version ? "detected" : "unknown",
      componentOwnership: "unknown",
      componentOwnershipStatus: "unknown",
      evidenceReferences: found.map(({ signal }) => ({
        artifact: "dom-snapshots.json.gz",
        pageUrl: url || null,
        signal: signal.id,
        description: signal.description,
        observedIn: "rendered-html"
      })),
      retrievalContext: {
        platform: "web",
        completeness: "partial",
        frameworks: [{ name: candidate.retrieval.framework, ...(version ? { version } : {}) }],
        design_systems: [],
        dependencies: [],
        component_libraries: []
      },
      missingContext: ["component-source", ...(version ? [] : ["framework-version"])],
      limitations: [
        `Detected ${candidate.technology} indicators in rendered HTML; this does not establish which component or module owns the affected element.`,
        "Rendered markup does not establish source ownership."
      ]
    };
  }

  return unknownContext("No recognised technology indicator was observed in the captured rendered HTML.", ["component-source", "framework-version"]);
}

/**
 * Build a page-to-context map from already-captured evidence.
 *
 * `results` may contain `axe.renderedHtml` before the compact profile removes
 * it. `domSnapshots` is the compact sidecar map keyed by page URL.
 *
 * @param {{results?: object[], domSnapshots?: Record<string,string>}} input
 * @returns {{pages: Record<string, object>, summary: object}}
 */
export function buildTechnologyContextMap({ results = [], domSnapshots = {} } = {}) {
  const pages = {};
  for (const result of results ?? []) {
    const urls = unique([result?.finalUrl, result?.submittedUrl]);
    if (urls.length === 0) continue;
    const html = urls.map((url) => domSnapshots[url] || result?.axe?.renderedHtml).find(Boolean) || "";
    const context = detectTechnologyContext({ html, url: urls[0] });
    for (const url of urls) pages[url] = context;
  }
  for (const [url, html] of Object.entries(domSnapshots ?? {})) {
    if (!pages[url]) pages[url] = detectTechnologyContext({ html, url });
  }
  const values = Object.values(pages);
  return {
    pages,
    summary: {
      pages: values.length,
      detected: values.filter((context) => context.identityStatus === "detected").length,
      unknown: values.filter((context) => context.identityStatus === "unknown").length
    }
  };
}

function pageContext(pages, url) {
  if (!url) return null;
  const candidates = [url, url.replace(/\/$/, ""), `${url.replace(/\/$/, "")}/`];
  for (const candidate of candidates) {
    if (pages?.[candidate]) return pages[candidate];
  }
  return null;
}

export function getTechnologyContextForPages(pages, pageUrls) {
  const contexts = [...new Set(pageUrls ?? [])]
    .map((url) => pageContext(pages, url))
    .filter(Boolean);
  if (contexts.length === 0) return detectTechnologyContext({});
  const identities = new Set(contexts.map((context) => context.technology));
  if (identities.size > 1) {
    return {
      ...unknownContext("Pages in this remediation group reported different technology indicators; no single technology context is asserted.", ["component-source", "framework-version"]),
      limitations: [
        "Pages in this remediation group reported different technology indicators; no single technology context is asserted.",
        "Rendered markup does not establish source ownership."
      ]
    };
  }
  return contexts[0];
}
