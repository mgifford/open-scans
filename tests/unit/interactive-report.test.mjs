import test from "node:test";
import assert from "node:assert/strict";
import { generateInteractiveHtml, getPriorityTableUniqueTotal, getSiteUrl } from "../../scanner/interactive-report.mjs";

/** Minimal summary fixture for testing the HTML report */
function makeSummary(overrides = {}) {
  return {
    issueNumber: 42,
    issueUrl: "https://github.com/example/repo/issues/42",
    scanTitle: "Test Site",
    scannedAt: "2026-03-10T00:00:00.000Z",
    totalElapsedMs: 120000,
    totalSubmitted: 2,
    acceptedCount: 2,
    scannedCount: 2,
    darkModeUrlCount: 1,
    scanContext: {
      viewport: { width: 1280, height: 800 },
      viewportPreset: "desktop",
      colorScheme: "both",
      browser: "chromium"
    },
    results: [],
    enhanced: {
      consolidatedFailures: [
        {
          rule: "color-contrast",
          engine: "axe",
          wcag: { scs: ["1.4.3"], level: "AA" },
          totalOccurrences: 5,
          pages: new Map([["https://example.com/page1", 3], ["https://example.com/page2", 2]]),
          metadata: {
            severity: "Serious",
            roles: ["Content"],
            blocking: false,
            description: "Ensures the contrast between foreground and background colors meets WCAG 2 AA contrast ratio thresholds",
          },
          examples: [
            {
              url: "https://example.com/page1",
              message: "Element has insufficient color contrast",
              colorScheme: "light",
              html: '<p class="low-contrast">Text</p>',
              xpath: "/html/body/p[1]",
            },
            {
              url: "https://example.com/page1",
              message: "Element has insufficient color contrast",
              colorScheme: "dark",
              html: '<p class="low-contrast">Text</p>',
              xpath: "/html/body/p[2]",
            },
          ],
        },
      ],
      roleStats: { Content: 5, Navigation: 0, Form: 0 },
      severityStats: { Critical: 0, Serious: 5, Moderate: 0, Minor: 0 },
    },
    ...overrides,
  };
}

test("the report site URL keeps a scoped crawl path", () => {
  const project = getSiteUrl([
    { submittedUrl: "https://mgifford.github.io/record-a-goose-sighting/" },
    { submittedUrl: "https://mgifford.github.io/record-a-goose-sighting/defects/" },
    { submittedUrl: "https://mgifford.github.io/record-a-goose-sighting/lab/" }
  ]);
  assert.equal(project, "https://mgifford.github.io/record-a-goose-sighting/");

  assert.equal(getSiteUrl([
    { submittedUrl: "https://example.com/" },
    { submittedUrl: "https://example.com/about/" }
  ]), "https://example.com/");
  assert.equal(getSiteUrl([{ submittedUrl: "https://example.com/report.html" }]), "https://example.com/");
  assert.equal(getSiteUrl([]), null);
});

test("generateInteractiveHtml produces a valid HTML document", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(html.startsWith("<!DOCTYPE html>"), "Should start with doctype");
  assert.ok(html.includes('<html lang="en">'), "Should have lang attribute");
  assert.ok(html.includes("</html>"), "Should close html tag");
});

test("generateInteractiveHtml links to the more-contrast recommendation", () => {
  const html = generateInteractiveHtml(makeSummary({
    contrastPreference: {
      pages: { supported: 0, missing: 2, review: 0, unknown: 0 }, notChecked: 0,
      modes: [{ mode: "light", measured: 10, belowAaa: 0 }], pairs: [], topPages: []
    }
  }));
  assert.match(html, /More contrast<\/a>:<\/strong> support is missing/);
  assert.match(html, /href="#more-contrast"[\s\S]*id="more-contrast"/);
  assert.ok(!generateInteractiveHtml(makeSummary()).includes('id="more-contrast"'), "older reports have no claim");
});

test("getPriorityTableUniqueTotal dedupes ACT-aligned axe and ALFA findings", () => {
  const total = getPriorityTableUniqueTotal(
    {
      axe: {
        failures: [
          { rule: "image-alt", xpath: "/html/body/img[1]", html: "<img src=\"cat.jpg\">" }
        ]
      },
      alfa: {
        failures: [
          { rule: "https://alfa.siteimprove.com/rules/sia-r2", xpath: "/html/body/img[1]", html: "<img src=\"cat.jpg\">" }
        ]
      }
    },
    ["axe", "alfa"]
  );

  assert.equal(total, 1, "ACT-aligned axe and ALFA findings should count once");
});

test("generateInteractiveHtml shows ACT alignment for shared rules", () => {
  const html = generateInteractiveHtml(makeSummary({
    results: [],
    enhanced: {
      consolidatedFailures: [
        {
          rule: "image-alt",
          engine: "axe",
          totalOccurrences: 2,
          pages: new Map([["https://example.com/page", 2]]),
          metadata: {
            severity: "Serious",
            roles: ["Content"],
            blocking: false,
            description: "Images must have alternative text"
          },
          examples: [
            {
              url: "https://example.com/page",
              message: "Image missing alt text",
              colorScheme: "light",
              html: '<img src="cat.jpg">',
              xpath: "/html/body/img[1]"
            }
          ]
        },
        {
          rule: "https://alfa.siteimprove.com/rules/sia-r2",
          engine: "alfa",
          totalOccurrences: 1,
          pages: new Map([["https://example.com/page", 1]]),
          metadata: {
            severity: "Serious",
            roles: ["Content"],
            blocking: false,
            description: "Images must have alternative text"
          },
          examples: [
            {
              url: "https://example.com/page",
              message: "Image missing alt text",
              colorScheme: "light",
              html: '<img src="cat.jpg">',
              xpath: "/html/body/img[1]"
            }
          ]
        }
      ],
      roleStats: { Content: 3 },
      severityStats: { Critical: 0, Serious: 3, Moderate: 0, Minor: 0 }
    }
  }));

  assert.ok(html.includes("ACT alignment"), "Report should include an ACT alignment section");
  assert.ok(html.includes("ACT 23a2a8"), "Report should surface the shared ACT rule id");
  assert.ok(html.includes("axe: image-alt"), "Report should list the axe rule in the ACT alignment block");
  assert.ok(html.includes("ALFA: SIA-R2"), "Report should list the ALFA rule in the ACT alignment block");
});

// ── Anchor links ──────────────────────────────────────────────────────────────

test("canonical metrics and grouped advisories appear in the report", () => {
  const summary = makeSummary({
    results: [{
      submittedUrl: "https://example.com/",
      finalUrl: "https://example.com/",
      sa11y: { warnings: [{ rule: "LINK_IDENTICAL_NAME", message: "Warning" }] }
    }],
    reportSummary: {
      metrics: { remediationOpportunities: 67, reportedOccurrences: 1705, advisoryFindings: 101 },
      engines: [],
      advisories: {
        change: 5,
        patterns: [
          { rule: "LINK_IDENTICAL_NAME", engine: "Sa11y", count: 83, message: "Warning" }
        ]
      }
    }
  });
  const html = generateInteractiveHtml(summary);
  assert.match(html, /Remediation opportunities/);
  assert.match(html, /1,705/);
  assert.match(html, /Editorial advisories/);
  assert.match(html, /id="advisories"/);
  assert.match(html, /LINK_IDENTICAL_NAME/);
  assert.match(html, /href="#advisories"/);
  assert.match(html, /not counted as\s+WCAG failures/);
  assert.match(html, /class="table-wrapper"[\s\S]*Advisory patterns grouped by native rule/);
  assert.match(html, /href="#engine-warnings"/);
});

test("the report header uses the canonical engine inventory", () => {
  const summary = makeSummary({
    reportSummary: {
      engines: [
        { id: "axe", name: "axe", version: "4.14.0", observedVersions: ["4.14.0"], executed: true },
        { id: "equalAccess", name: "Equal Access", version: "4.0.30", observedVersions: ["4.0.30"], executed: true }
      ]
    }
  });
  const html = generateInteractiveHtml(summary);
  assert.match(html, /class="report-engines"/);
  assert.match(html, /Engines:<\/strong> axe 4\.14\.0, Equal Access 4\.0\.30/);
});

test("generateInteractiveHtml includes a skip-to-main-content link", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('class="skip-link"') && html.includes('href="#main-content"'),
    "Should have a skip link pointing to #main-content"
  );
  assert.ok(
    html.includes('id="main-content"'),
    "Should have a main-content landmark target"
  );
});

test("generateInteractiveHtml includes anchor link for Summary section", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('id="section-summary"'),
    "Should have id='section-summary' on the Summary heading"
  );
  assert.ok(
    html.includes('href="#section-summary"'),
    "Should have an anchor link to #section-summary"
  );
  assert.ok(
    html.includes('aria-label="Link to Assessment summary section"'),
    "Anchor link should have a descriptive aria-label"
  );
});

test("generateInteractiveHtml includes anchor link for Issues section", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('id="section-issues"'),
    "Should have id='section-issues' on the Issues heading"
  );
  assert.ok(
    html.includes('href="#section-issues"'),
    "Should have an anchor link to #section-issues"
  );
  assert.ok(
    html.includes('aria-label="Link to All findings section"'),
    "Anchor link should have a descriptive aria-label"
  );
});

test("generateInteractiveHtml gives each rule card a stable id", () => {
  const html = generateInteractiveHtml(makeSummary());
  // axe + "color-contrast" → slug "axe-color-contrast"
  assert.ok(
    html.includes('id="rule-axe-color-contrast"'),
    "Rule card should have a predictable id based on engine and rule id"
  );
});

test("contrast findings name Limited Vision, not Without Vision", () => {
  const html = generateInteractiveHtml(makeSummary());
  const cardStart = html.indexOf('id="rule-axe-color-contrast"');
  assert.ok(cardStart !== -1, "Contrast rule card should exist");
  const card = html.slice(cardStart);
  const sectionStart = card.indexOf('Who is affected');
  const sectionEnd = card.indexOf('</section>', sectionStart);
  const section = card.slice(sectionStart, sectionEnd);
  assert.match(section, /Limited Vision/);
  assert.doesNotMatch(section, /Without Vision/);
  assert.match(section, /contrast-sensitivity/);
  assert.match(section, /not a count of the people who benefit/);
  assert.match(section, /CDC vision estimates/);
});

test("generateInteractiveHtml includes inline anchor link on rule card", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('href="#rule-axe-color-contrast"') &&
      html.includes('aria-label="Link to color-contrast rule"'),
    "Rule card summary should include an inline anchor link with aria-label"
  );
});

test("generateInteractiveHtml anchor links have visually-hidden fallback text", () => {
  const html = generateInteractiveHtml(makeSummary());
  // The # symbol should be aria-hidden and real label on the <a> itself
  assert.ok(
    html.includes('<span aria-hidden="true">#</span>'),
    "Anchor icon # should be aria-hidden"
  );
});

test("generateInteractiveHtml keeps anchor links out of heading names", () => {
  const html = generateInteractiveHtml(makeSummary());
  const headings = html.match(/<h[1-6][\s>][\s\S]*?<\/h[1-6]>/g) ?? [];
  assert.ok(headings.length > 0, "the report has headings");
  assert.deepEqual(headings.filter((heading) => heading.includes('class="anchor-link"')), []);
});

// ── Light / dark mode ─────────────────────────────────────────────────────────

test("generateInteractiveHtml includes CSS custom properties for both light and dark", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes("prefers-color-scheme: dark"),
    "Should include dark mode media query"
  );
  assert.ok(
    html.includes('[data-theme="dark"]'),
    "Should include manual dark theme override"
  );
  assert.ok(
    html.includes('[data-theme="light"]'),
    "Should include manual light theme override"
  );
  assert.ok(
    html.includes("--link: #0550ae;") && html.includes("--link: #79c0ff;"),
    "Should define accessible link color tokens for light and dark themes"
  );
  assert.ok(
    html.includes("--link-visited: #6f42c1;") && html.includes("--link-visited: #d2a8ff;"),
    "Should define accessible visited-link color tokens for light and dark themes"
  );
});

test("generateInteractiveHtml includes a native theme preference", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('id="theme-select"'),
    "Should have a theme select"
  );
  assert.ok(
    html.includes('<label for="theme-select">Theme</label>'),
    "Select should have a visible label"
  );
  assert.ok(
    html.includes('<option value="system">System</option>'),
    "Select should offer the System default"
  );
  assert.ok(
    html.includes('<option value="light">Light</option>') &&
      html.includes('<option value="dark">Dark</option>'),
    "Select should offer Light and Dark"
  );
  assert.ok(
    html.includes('id="theme-status"') && html.includes('role="status"'),
    "Should have a status region for save feedback"
  );
});

test("generateInteractiveHtml shows the top-level scan context summary", () => {
  const html = generateInteractiveHtml(makeSummary({
    scanContext: {
      viewport: { width: 390, height: 844 },
      viewportPreset: "mobile-portrait",
      colorScheme: "dark",
      browser: "firefox"
    }
  }));
  assert.ok(html.includes("<strong>Viewport:</strong> Mobile Portrait (390×844)"));
  assert.ok(html.includes("<strong>Color scheme:</strong> dark"));
  assert.ok(html.includes("<strong>Browser:</strong> firefox"));
});

test("generateInteractiveHtml includes a replicate-this-scan section", () => {
  const html = generateInteractiveHtml(makeSummary({
    scanContext: {
      viewport: { width: 390, height: 844 },
      viewportPreset: "mobile-portrait",
      colorScheme: "dark",
      browser: "firefox"
    }
  }));
  assert.ok(html.includes('id="section-replication"'));
  assert.ok(html.includes("VIEWPORT:mobile-portrait COLORSCHEME:dark BROWSER:firefox"));
  assert.ok(html.includes("### Scan context"));
});

test("generateInteractiveHtml inlines the shared preference script", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes("open-scans-display.v1"),
    "Should use the shared, versioned preference key"
  );
  assert.ok(
    html.includes("localStorage.setItem(STORAGE_KEY"),
    "Should persist the chosen theme under the shared key"
  );
  assert.ok(
    html.includes("localStorage.getItem(STORAGE_KEY)"),
    "Should read the stored theme on load"
  );
  assert.ok(
    html.includes("sanitizeTheme") && html.includes("applyTheme"),
    "Should validate the stored value and apply it"
  );
});

test("generateInteractiveHtml includes prefers-reduced-motion for smooth scroll", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes("prefers-reduced-motion: no-preference"),
    "Should wrap smooth scroll in prefers-reduced-motion media query"
  );
  assert.ok(
    html.includes("scroll-behavior: smooth"),
    "Should enable smooth scroll within the media query"
  );
});

test("generateInteractiveHtml includes forced-colors support", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes("forced-colors: active"),
    "Should include forced-colors media query for high contrast support"
  );
});

// ── Hardcoded colour replacement ──────────────────────────────────────────────

test("generateInteractiveHtml uses CSS variables instead of hardcoded hex colours for key elements", () => {
  const html = generateInteractiveHtml(makeSummary());
  // These specific hardcoded values should be gone from CSS declarations
  assert.ok(
    !html.includes("background: white"),
    "Container background should use CSS variable, not 'white'"
  );
  assert.ok(
    !html.includes("background: #fafafa"),
    "Summary background should use CSS variable, not #fafafa"
  );
  assert.ok(
    !html.includes("background: #f0f0f0"),
    "Hover background should use CSS variable, not #f0f0f0"
  );
  assert.ok(
    !html.includes("background: #eee"),
    "Bar background should use CSS variable, not #eee"
  );
  assert.ok(
    !html.includes("background: #f8f9fa"),
    "Code background should use CSS variable, not #f8f9fa"
  );
});

// ── Existing behaviour preserved ──────────────────────────────────────────────

test("generateInteractiveHtml still renders rule cards with severity and occurrence badges", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(html.includes("badge-count"), "Should include occurrence count badge");
  assert.ok(html.includes("badge-severity"), "Should include severity badge");
  assert.ok(html.includes("Serious"), "Should display severity label");
  assert.ok(html.includes("color-contrast"), "Should display rule id");
});

test("generateInteractiveHtml renders dark mode badge on dark-mode example", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(html.includes("badge-dark"), "Should render a dark-mode badge for dark examples");
  assert.ok(html.includes("badge-light"), "Should render a light-mode badge for light examples");
});

test("generateInteractiveHtml shows dark mode URL count in header when present", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes("🌙 Dark Mode:") && html.includes("1 / 2 URLs"),
    "Should display dark mode URL count in the meta area"
  );
});

test("generateInteractiveHtml omits dark mode header info when count is zero", () => {
  const html = generateInteractiveHtml(makeSummary({ darkModeUrlCount: 0 }));
  assert.ok(
    !html.includes("🌙 Dark Mode:"),
    "Should not display dark mode line when count is 0"
  );
});

test("generateInteractiveHtml shows reduced motion URL count in header when present", () => {
  const html = generateInteractiveHtml(makeSummary({ reducedMotionUrlCount: 2 }));
  assert.ok(
    html.includes("⚡ Reduced Motion:") && html.includes("2 / 2 URLs"),
    "Should display reduced motion URL count in the meta area"
  );
});

test("generateInteractiveHtml omits reduced motion header info when count is zero", () => {
  const html = generateInteractiveHtml(makeSummary({ reducedMotionUrlCount: 0 }));
  assert.ok(
    !html.includes("⚡ Reduced Motion:"),
    "Should not display reduced motion line when count is 0"
  );
});

test("generateInteractiveHtml shows high contrast URL count in header when present", () => {
  const html = generateInteractiveHtml(makeSummary({ highContrastUrlCount: 1 }));
  assert.ok(
    html.includes("🔍 High Contrast:") && html.includes("1 / 2 URLs"),
    "Should display high contrast URL count in the meta area"
  );
});

test("generateInteractiveHtml shows forced colors URL count in header when present", () => {
  const html = generateInteractiveHtml(makeSummary({ forcedColorsUrlCount: 2 }));
  assert.ok(
    html.includes("🖥️ Forced Colors:") && html.includes("2 / 2 URLs"),
    "Should display forced colors URL count in the meta area"
  );
});

test("generateInteractiveHtml shows reduced transparency URL count in header when present", () => {
  const html = generateInteractiveHtml(makeSummary({ reducedTransparencyUrlCount: 1 }));
  assert.ok(
    html.includes("🪟 Reduced Transparency:") && html.includes("1 / 2 URLs"),
    "Should display reduced transparency URL count in the meta area"
  );
});

test("generateInteractiveHtml escapes HTML in example code blocks", () => {
  const summary = makeSummary();
  summary.enhanced.consolidatedFailures[0].examples[0].html = '<img src="x" onerror="alert(1)">';
  const html = generateInteractiveHtml(summary);
  assert.ok(
    html.includes("&lt;img") && !html.includes('<img src="x"'),
    "Example HTML content should be escaped to prevent XSS"
  );
});

test("generateInteractiveHtml includes per-engine accordion sections after priority table", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(html.includes('accordion-section'), "Should have accordion-section elements");
  assert.ok(html.includes('accordion-header'), "Should have accordion-header elements");
  assert.ok(html.includes('All axe findings'), "Should have native axe findings heading");
  assert.ok(html.includes('id="most-common-issues"'), "Should have the prominent Most common issues summary");
});

// ── Priority table ─────────────────────────────────────────────────────────────

function buildPrioritySummary() {
  return {
    issueNumber: 42,
    issueUrl: "https://github.com/example/repo/issues/42",
    issueTitle: "SCAN: Test Site",
    scanTitle: "Test Site",
    submittedBy: "testuser",
    scannedAt: "2026-03-01T12:00:00.000Z",
    totalElapsedMs: 30000,
    totalSubmitted: 2,
    acceptedCount: 2,
    scannedCount: 2,
    darkModeUrlCount: 0,
    results: [
      {
        submittedUrl: "https://example.com/page1",
        finalUrl: "https://example.com/page1",
        pageTitle: "Page One",
        axe: { uniqueFailedCount: 6, counts: { failed: 6 }, failures: [], failedRules: [] },
        alfa: { uniqueFailedCount: 14, counts: { failed: 14 }, failures: [], failedRules: [] },
        equalAccess: { uniqueFailedCount: 24, counts: { failed: 24 }, failures: [], failedRules: [] },
        accesslint: { uniqueFailedCount: 12, counts: { failed: 12 }, failures: [], failedRules: [] },
        qualweb: { counts: { failed: 25 }, failures: [], failedRules: [] },
        duplicateFindingCount: 0
      },
      {
        submittedUrl: "https://example.com/page2",
        finalUrl: "https://example.com/page2",
        pageTitle: "Page Two",
        axe: { uniqueFailedCount: 2, counts: { failed: 2 }, failures: [], failedRules: [] },
        alfa: { uniqueFailedCount: 3, counts: { failed: 3 }, failures: [], failedRules: [] },
        equalAccess: { uniqueFailedCount: 0, counts: { failed: 0 }, failures: [], failedRules: [] },
        accesslint: { uniqueFailedCount: 1, counts: { failed: 1 }, failures: [], failedRules: [] },
        qualweb: { counts: { failed: 2 }, failures: [], failedRules: [] },
        duplicateFindingCount: 0
      }
    ],
    enhanced: {
      consolidatedFailures: [
        {
          rule: "color-contrast",
          engine: "axe",
          metadata: { severity: "Serious", roles: ["Visual"], blocking: false, description: "Ensure sufficient color contrast" },
          pages: new Map([["https://example.com/page1", 4], ["https://example.com/page2", 2]]),
          totalOccurrences: 6,
          examples: [
            { url: "https://example.com/page1", html: "<button>Click</button>", xpath: "/html/body/button", message: "Low contrast", colorScheme: "light" }
          ]
        },
        {
          rule: "https://alfa.siteimprove.com/rules/sia-r69",
          engine: "alfa",
          metadata: { severity: "Critical", roles: ["UX"], blocking: true, description: "Links must have discernible text" },
          pages: new Map([["https://example.com/page1", 14]]),
          totalOccurrences: 14,
          examples: [
            { url: "https://example.com/page1", html: "<a href='#'></a>", xpath: "/html/body/a", message: null, colorScheme: "light" }
          ]
        }
      ],
      roleStats: { UX: 14, Visual: 6, Content: 0, Dev: 0 },
      severityStats: { Critical: 14, Serious: 6, Moderate: 0, Minor: 0 }
    }
  };
}

test("priority table is included in interactive HTML report", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());

  assert.ok(html.includes("🎯 Pages with Most Errors"), "Pages with Most Errors table heading should be present");
  assert.ok(html.includes("priority-table"), "Priority table CSS class should be present");
  assert.ok(html.includes('class="page-link"'), "Priority table should have page links");
  assert.ok(!html.includes(">View Page<"), "Priority table should not use 'View Page' as link text");
});

test("priority table contains correct error counts", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());

  // Counts appear in aria-label attributes on buttons: "Filter: N EngineName errors on ..."
  assert.ok(html.includes("Filter: 6 axe errors on"), "axe unique count for page1 should be in button aria-label");
  assert.ok(html.includes("Filter: 14 ALFA errors on"), "alfa unique count for page1 should be in button aria-label");
  assert.ok(html.includes("Filter: 24 Equal Access errors on"), "equalAccess unique count for page1 should be in button aria-label");
});

test("priority table count buttons have correct data attributes", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());

  assert.ok(html.includes('class="count-btn"'), "Count buttons should have count-btn class");
  // Filter button should use submittedUrl (not finalUrl) to match consolidatedFailures.pages keys
  assert.ok(html.includes('data-page-url="https://example.com/page1"'), "Button should have submitted page URL as data attribute");
  assert.ok(html.includes('data-engine="axe"'), "Button should have axe engine data attribute");
  assert.ok(html.includes('data-engine="alfa"'), "Button should have alfa engine data attribute");
  // Engine label stored directly to avoid fragile aria-label parsing
  assert.ok(html.includes('data-engine-label="axe"'), "Button should have axe engine label data attribute");
  assert.ok(html.includes('data-engine-label="ALFA"'), "Button should have ALFA engine label data attribute");
});

test("rule cards have data-engine and data-page-urls attributes", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());

  assert.ok(html.includes('data-engine="axe"'), "Rule cards should have data-engine attribute for axe");
  assert.ok(html.includes('data-engine="alfa"'), "Rule cards should have data-engine attribute for alfa");
  assert.ok(html.includes('data-page-urls='), "Rule cards should have data-page-urls attribute");
  assert.ok(html.includes('https://example.com/page1'), "Page URLs should be embedded in data attribute");
});

test("action summaries are promoted ahead of secondary technical sections", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());
  const indexOf = (id) => html.indexOf(`id="${id}"`);
  assert.ok(indexOf("priority-fixes") < indexOf("most-common-issues"));
  assert.ok(indexOf("most-common-issues") < indexOf("top-pages"));
  assert.ok(indexOf("top-pages") < indexOf("shared-fixes"));
  assert.ok(indexOf("shared-fixes") < indexOf("issues"));
  assert.ok(indexOf("issues") < indexOf("remediation-backlog"));
  assert.match(html, /Most common issues \(axe\)/);
  assert.match(html, /Pages to check first/);
  assert.match(html, /Open evidence and affected pages/);
  assert.match(html, /Details, user impact and verification/);
  assert.match(html, /id="shared-fixes" class="remediation-workspace secondary-section"/);
  assert.match(html, /id="remediation-backlog" class="remediation-workspace secondary-section"/);
  assert.doesNotMatch(html, /### Expected Behaviour/);
});

test("accordion sections are present per engine with failures", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());

  assert.ok(html.includes('id="accordion-axe"'), "Should have axe accordion section");
  assert.ok(html.includes('id="accordion-alfa"'), "Should have alfa accordion section");
  assert.ok(html.includes('All axe findings'), "Should have axe findings section label");
  assert.ok(html.includes('All ALFA findings'), "Should have ALFA findings section label");
  // Sections should be collapsed by default (no 'open' attribute on accordion-section details elements)
  // Extract accordion-section details tags and verify none have 'open' attribute
  const accordionMatches = html.match(/<details class="accordion-section"[^>]*>/g) || [];
  assert.ok(accordionMatches.length > 0, "Should have accordion-section elements");
  assert.ok(accordionMatches.every(tag => !tag.includes(' open')), "All accordion sections should be collapsed by default");
});

test("rule cards include engine badge", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());

  assert.ok(html.includes('badge-engine'), "Engine badge class should be present on rule cards");
});

test("pages sorted by axe errors descending by default in priority table", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());

  // Page 1 has axe=6, Page 2 has axe=2 — Page 1 should appear first
  const page1Pos = html.indexOf("Page One");
  const page2Pos = html.indexOf("Page Two");

  assert.ok(page1Pos !== -1, "Page One should be in the report");
  assert.ok(page2Pos !== -1, "Page Two should be in the report");
  assert.ok(page1Pos < page2Pos, "Page 1 (more axe errors) should appear before Page 2 by default");
});

test("zero error counts are shown without filter button", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());

  // Page 2 has equalAccess=0, which should show as plain 0 not a button
  assert.ok(html.includes('count-zero">0<'), "Zero counts should be styled differently without click functionality");
});

test("page title is shown in priority table", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());

  assert.ok(html.includes("Page One"), "Page title should appear in priority table");
  assert.ok(html.includes("Page Two"), "Page title should appear in priority table");
});

test("priority table headers have sort buttons", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());

  assert.ok(html.includes('class="priority-sort-btn"'), "Table headers should have sort buttons");
  assert.ok(html.includes('data-sort-col="page"'), "Page column should have sort button");
  assert.ok(html.includes('data-sort-col="total"'), "Total column should have sort button");
  assert.ok(html.includes('data-sort-col="axe"'), "axe column should have sort button");
});

test("priority table rows carry sort data attributes", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());

  assert.ok(html.includes('data-sort-page="Page One"'), "Row should have sort-page data attribute");
  assert.ok(html.includes('data-sort-axe="6"'), "Row should have sort-axe data attribute for Page One");
  assert.ok(html.includes('data-sort-total="'), "Row should have sort-total data attribute");
});

test("axe column sort button shows descending arrow by default", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());

  // The axe sort button should have the descending icon (↓) in its sort-icon span
  assert.ok(html.includes('data-sort-col="axe"'), "axe column should have a sort button");
  // The axe <th> should have aria-sort="descending" as the default active sort
  assert.ok(html.includes('aria-sort="descending"'), "axe column th should have aria-sort=descending");
  // The ↓ icon should appear somewhere in the axe header button area
  const axeThPos = html.indexOf('data-sort-col="axe"');
  const axeThEnd = html.indexOf('</th>', axeThPos);
  const axeThHtml = html.substring(axeThPos, axeThEnd);
  assert.ok(axeThHtml.includes('↓'), "axe column sort button should show the descending arrow icon");
});

test("interactive HTML includes JavaScript for priority table navigation", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());

  assert.ok(html.includes("count-btn"), "Priority table should have clickable count buttons");
  assert.ok(html.includes("accordion"), "JS should reference accordion elements");
  assert.ok(html.includes("active-filter"), "JS should track active filter button");
});

test("JavaScript opens accordion on priority table click", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());

  // The click handler should open the relevant accordion and scroll to it
  assert.ok(html.includes("accordion-"), "JS should reference accordion by engine id");
  assert.ok(html.includes("setAttribute('open'"), "JS should open accordion via open attribute");
  assert.ok(html.includes("scrollIntoView"), "JS should scroll to accordion");
});

test("priority table is absent when all pages have zero errors", () => {
  const summary = buildPrioritySummary();
  summary.results = [];
  summary.enhanced.consolidatedFailures = [];
  summary.enhanced.roleStats = { UX: 0, Visual: 0, Content: 0, Dev: 0 };
  summary.enhanced.severityStats = { Critical: 0, Serious: 0, Moderate: 0, Minor: 0 };

  const html = generateInteractiveHtml(summary);

  assert.ok(typeof html === "string", "Should still generate valid HTML");
  // When there are no results, the priority TABLE element should not appear
  assert.ok(!html.includes('<table class="priority-table"'), "Priority table element should not appear when there are no results");
});

// ── Show all pages toggle ──────────────────────────────────────────────────────

function buildLargePrioritySummary() {
  const results = Array.from({ length: 15 }, (_, i) => ({
    submittedUrl: `https://example.com/page${i + 1}`,
    finalUrl: `https://example.com/page${i + 1}`,
    pageTitle: `Page ${i + 1}`,
    axe: { uniqueFailedCount: 10 - i, counts: { failed: 10 - i }, failures: [], failedRules: [] },
    alfa: { uniqueFailedCount: 5, counts: { failed: 5 }, failures: [], failedRules: [] },
    equalAccess: { uniqueFailedCount: 3, counts: { failed: 3 }, failures: [], failedRules: [] },
    accesslint: { uniqueFailedCount: 2, counts: { failed: 2 }, failures: [], failedRules: [] },
    qualweb: { counts: { failed: 1 }, failures: [], failedRules: [] },
    duplicateFindingCount: 0
  }));
  const base = buildPrioritySummary();
  return { ...base, totalSubmitted: 15, acceptedCount: 15, scannedCount: 15, results };
}

test("show-all button appears when there are more than 10 pages with errors", () => {
  const html = generateInteractiveHtml(buildLargePrioritySummary());
  assert.ok(html.includes('id="show-all-pages-btn"'), "Show-all button should be present");
  assert.ok(html.includes("Show all 15 pages"), "Button should show the total page count");
  assert.ok(html.includes('aria-expanded="false"'), "Button should start collapsed");
});

test("show-all button does not appear when there are 10 or fewer pages with errors", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());
  assert.ok(!html.includes('id="show-all-pages-btn"'), "Show-all button should NOT be present for ≤10 pages");
});

test("extra rows beyond 10 are marked hidden in priority table", () => {
  const html = generateInteractiveHtml(buildLargePrioritySummary());
  assert.ok(html.includes('class="priority-row-extra" hidden'), "Rows beyond the first 10 should have hidden attribute");
});

test("first 10 rows are not marked as extra in priority table", () => {
  const html = generateInteractiveHtml(buildLargePrioritySummary());
  // The first row (Page 1) should NOT have the extra class
  const page1Index = html.indexOf("Page 1");
  const extraClassIndex = html.indexOf('priority-row-extra');
  // Page 1 appears before any extra rows
  assert.ok(page1Index < extraClassIndex, "First rows should appear before the extra hidden rows");
});

test("show-all toggle JavaScript is included when extra rows exist", () => {
  const html = generateInteractiveHtml(buildLargePrioritySummary());
  assert.ok(html.includes("show-all-pages-btn"), "JS should reference the show-all button");
  assert.ok(html.includes("priority-row-extra"), "JS should reference extra rows by class");
  assert.ok(html.includes("Show fewer pages"), "JS should have 'show fewer' text for toggling back");
});

// ── WCAG filtering ────────────────────────────────────────────────────────────

/** Build a failure fixture with explicit WCAG data for filtering tests */
function makeWcagSummary(wcagScs, wcagLevel) {
  return makeSummary({
    enhanced: {
      consolidatedFailures: [
        {
          rule: "color-contrast",
          engine: "axe",
          totalOccurrences: 5,
          pages: new Map([["https://example.com/page1", 5]]),
          wcag: { scs: wcagScs, level: wcagLevel },
          metadata: {
            severity: "Serious",
            roles: ["Visual"],
            blocking: false,
            description: "Ensure sufficient color contrast",
            wcagCriteria: wcagScs,
            conformanceLevel: wcagLevel,
          },
          examples: [],
        },
      ],
      roleStats: { Visual: 5 },
      severityStats: { Serious: 5 },
    },
  });
}

test("rule cards include data-wcag-level attribute", () => {
  const html = generateInteractiveHtml(makeWcagSummary(["1.4.3"], "AA"));

  assert.ok(html.includes('data-wcag-level="AA"'), "Rule card should have data-wcag-level=AA for a WCAG AA rule");
});

test("rule cards include data-wcag-version attribute for WCAG 2.0 criterion", () => {
  const html = generateInteractiveHtml(makeWcagSummary(["1.4.3"], "AA"));

  // SC 1.4.3 was introduced in WCAG 2.0
  assert.ok(html.includes('data-wcag-version="2.0"'), "Rule card for SC 1.4.3 (WCAG 2.0) should have data-wcag-version=2.0");
});

test("best-practice rule cards have data-wcag-level=best-practice and data-wcag-version=best-practice", () => {
  const summary = makeSummary({
    enhanced: {
      consolidatedFailures: [
        {
          rule: "heading-order",
          engine: "axe",
          totalOccurrences: 3,
          pages: new Map([["https://example.com/page1", 3]]),
          wcag: { scs: [], level: "best-practice" },
          metadata: {
            severity: "Moderate",
            roles: ["Content"],
            blocking: false,
            description: "Heading levels should only increase by one",
            wcagCriteria: [],
            conformanceLevel: "best-practice",
          },
          examples: [],
        },
      ],
      roleStats: { Content: 3 },
      severityStats: { Moderate: 3 },
    },
  });
  const html = generateInteractiveHtml(summary);

  assert.ok(
    html.includes('data-wcag-level="best-practice"'),
    "Best-practice rule should have data-wcag-level=best-practice"
  );
  assert.ok(
    html.includes('data-wcag-version="best-practice"'),
    "Best-practice rule should have data-wcag-version=best-practice"
  );
});

test("rule cards for WCAG 2.1-only criteria have data-wcag-version=2.1", () => {
  const summary = makeSummary({
    enhanced: {
      consolidatedFailures: [
        {
          rule: "some-reflow-rule",
          engine: "axe",
          totalOccurrences: 2,
          pages: new Map([["https://example.com/page1", 2]]),
          wcag: { scs: ["1.4.10"], level: "AA" },
          metadata: {
            severity: "Serious",
            roles: ["Visual"],
            blocking: false,
            description: "Content should not require scrolling in two dimensions",
            wcagCriteria: ["1.4.10"],
            conformanceLevel: "AA",
          },
          examples: [],
        },
      ],
      roleStats: { Visual: 2 },
      severityStats: { Serious: 2 },
    },
  });
  const html = generateInteractiveHtml(summary);

  assert.ok(
    html.includes('data-wcag-version="2.1"'),
    "Rule with SC 1.4.10 (introduced in WCAG 2.1) should have data-wcag-version=2.1"
  );
});

test("rule cards for WCAG 2.2-only criteria have data-wcag-version=2.2", () => {
  const summary = makeSummary({
    enhanced: {
      consolidatedFailures: [
        {
          rule: "target-size",
          engine: "alfa",
          totalOccurrences: 4,
          pages: new Map([["https://example.com/page1", 4]]),
          wcag: { scs: ["2.5.8"], level: "AA" },
          metadata: {
            severity: "Serious",
            roles: ["UX"],
            blocking: true,
            description: "Target size should be at least 24x24 CSS pixels",
            wcagCriteria: ["2.5.8"],
            conformanceLevel: "AA",
          },
          examples: [],
        },
      ],
      roleStats: { UX: 4 },
      severityStats: { Serious: 4 },
    },
  });
  const html = generateInteractiveHtml(summary);

  assert.ok(
    html.includes('data-wcag-version="2.2"'),
    "Rule with SC 2.5.8 (introduced in WCAG 2.2) should have data-wcag-version=2.2"
  );
});

test("filter controls are present in the HTML report", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());

  assert.ok(html.includes('id="rule-filters"'), "Filter controls should be present");
  assert.ok(html.includes('id="filter-type"'), "Type filter should be present");
  assert.ok(html.includes('id="filter-level"'), "Level filter should be present");
  assert.ok(html.includes('id="filter-version"'), "Version filter should be present");
  assert.ok(html.includes('id="filter-engine"'), "Engine filter should be present");
});

test("filter controls include WCAG level options A, A+AA, and A+AA+AAA", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());

  assert.ok(html.includes('value="A"'), "Level A option should be present");
  assert.ok(html.includes('value="A+AA"'), "Level A+AA option should be present");
  assert.ok(html.includes('value="A+AA+AAA"'), "Level A+AA+AAA option should be present");
});

test("filter controls include WCAG version options 2.0, 2.1, and 2.2", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());

  assert.ok(html.includes('value="2.0"'), "WCAG 2.0 version option should be present");
  assert.ok(html.includes('value="2.1"'), "WCAG 2.1 version option should be present");
  assert.ok(html.includes('value="2.2"'), "WCAG 2.2 version option should be present");
});

test("filter controls include Best Practices and WCAG Requirements type options", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());

  assert.ok(html.includes('value="wcag"'), "WCAG requirements type option should be present");
  assert.ok(html.includes('value="best-practice"'), "Best practices type option should be present");
});

test("filter controls include engine options for active engines", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());

  assert.ok(html.includes('value="axe"'), "axe engine option should be present in filter");
  assert.ok(html.includes('value="alfa"'), "alfa engine option should be present in filter");
});

test("filter JavaScript references filter control elements", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());

  assert.ok(html.includes("applyRuleFilters"), "JS should define applyRuleFilters function");
  assert.ok(html.includes("filter-type"), "JS should reference type filter");
  assert.ok(html.includes("filter-level"), "JS should reference level filter");
  assert.ok(html.includes("filter-version"), "JS should reference version filter");
  assert.ok(html.includes("clear-rule-filters"), "JS should reference clear filters button");
  assert.ok(html.includes("filter-rule-count"), "JS should reference filter count display");
});

test("filter controls have accessible labels", () => {
  const html = generateInteractiveHtml(buildPrioritySummary());

  assert.ok(html.includes('aria-label="Filter by requirement type"'), "Type filter should have aria-label");
  assert.ok(html.includes('aria-label="Filter by WCAG conformance level"'), "Level filter should have aria-label");
  assert.ok(html.includes('aria-label="Filter by WCAG version"'), "Version filter should have aria-label");
  assert.ok(html.includes('aria-label="Filter by accessibility engine"'), "Engine filter should have aria-label");
  assert.ok(html.includes('aria-live="polite"'), "Filter count should use aria-live for announcements");
});

// ── Issues breakdown card ─────────────────────────────────────────────────────

test("issues overview card shows By Level breakdown", () => {
  const summary = makeSummary({
    enhanced: {
      consolidatedFailures: [
        {
          rule: "color-contrast",
          engine: "axe",
          totalOccurrences: 3,
          pages: new Map([["https://example.com/page1", 3]]),
          wcag: { scs: ["1.4.3"], level: "AA" },
          metadata: { severity: "Serious", roles: ["Visual"], blocking: false, description: "Color contrast" },
          examples: [],
        },
        {
          rule: "image-alt",
          engine: "axe",
          totalOccurrences: 2,
          pages: new Map([["https://example.com/page1", 2]]),
          wcag: { scs: ["1.1.1"], level: "A" },
          metadata: { severity: "Critical", roles: ["Content"], blocking: true, description: "Images must have alt text" },
          examples: [],
        },
      ],
      roleStats: { Visual: 3, Content: 2 },
      severityStats: { Serious: 3, Critical: 2 },
    },
  });
  const html = generateInteractiveHtml(summary);

  assert.ok(html.includes("By Level:"), "Issues card should show 'By Level:' heading");
  assert.ok(html.includes("A (2)"), "Issues card should show A count of 2");
  assert.ok(html.includes("AA (3)"), "Issues card should show AA count of 3");
  assert.ok(!html.includes("AAA (0)"), "Issues card should hide AAA when count is 0");
});

test("issues overview card shows By Version breakdown for A and AA issues", () => {
  const summary = makeSummary({
    enhanced: {
      consolidatedFailures: [
        {
          rule: "color-contrast",
          engine: "axe",
          totalOccurrences: 4,
          pages: new Map([["https://example.com/page1", 4]]),
          wcag: { scs: ["1.4.3"], level: "AA" },
          metadata: { severity: "Serious", roles: ["Visual"], blocking: false, description: "Color contrast" },
          examples: [],
        },
        {
          rule: "reflow",
          engine: "axe",
          totalOccurrences: 2,
          pages: new Map([["https://example.com/page1", 2]]),
          wcag: { scs: ["1.4.10"], level: "AA" },
          metadata: { severity: "Serious", roles: ["Visual"], blocking: false, description: "Reflow" },
          examples: [],
        },
        {
          rule: "target-size",
          engine: "alfa",
          totalOccurrences: 1,
          pages: new Map([["https://example.com/page1", 1]]),
          wcag: { scs: ["2.5.8"], level: "AA" },
          metadata: { severity: "Serious", roles: ["UX"], blocking: false, description: "Target size" },
          examples: [],
        },
      ],
      roleStats: { Visual: 6, UX: 1 },
      severityStats: { Serious: 7 },
    },
  });
  const html = generateInteractiveHtml(summary);

  // HTML-encodes & as &amp; because the template uses &amp; for the ampersand in "A & AA"
  assert.ok(html.includes("By Version (A &amp; AA):"), "Issues card should show 'By Version (A & AA):' heading");
  assert.ok(html.includes("WCAG 2.0 (4)"), "Issues card should show WCAG 2.0 count of 4");
  assert.ok(html.includes("WCAG 2.1 (2)"), "Issues card should show WCAG 2.1 count of 2");
  assert.ok(html.includes("WCAG 2.2 (1)"), "Issues card should show WCAG 2.2 count of 1");
});

test("issues overview card shows engines used and clearer finding types", () => {
  const summary = makeSummary({
    engines: ["alfa", "axe"],
    axeTotals: { cantTell: 2 },
    enhanced: {
      consolidatedFailures: [
        {
          rule: "color-contrast",
          engine: "axe",
          totalOccurrences: 5,
          pages: new Map([["https://example.com/page1", 5]]),
          wcag: { scs: ["1.4.3"], level: "AA" },
          metadata: { severity: "Serious", roles: ["Visual"], blocking: false, description: "Color contrast" },
          examples: [],
        },
        {
          rule: "heading-order",
          engine: "axe",
          totalOccurrences: 3,
          pages: new Map([["https://example.com/page1", 3]]),
          wcag: { scs: [], level: "best-practice" },
          metadata: { severity: "Moderate", roles: ["Content"], blocking: false, description: "Heading order" },
          examples: [],
        },
        {
          rule: "target-size",
          engine: "alfa",
          totalOccurrences: 2,
          pages: new Map([["https://example.com/page1", 2]]),
          wcag: { scs: ["2.5.8"], level: "AA" },
          metadata: { severity: "Serious", roles: ["UX"], blocking: false, description: "Target size" },
          examples: [],
        },
      ],
      roleStats: { Visual: 5, Content: 3, UX: 2 },
      severityStats: { Serious: 7, Moderate: 3 },
    },
  });
  const html = generateInteractiveHtml(summary);

  assert.ok(html.includes("Engines used:"), "Issues card should show an engines-used line");
  assert.ok(html.includes("ALFA, AXE"), "Issues card should list both requested engines");
  assert.ok(html.includes("By Finding Type:"), "Issues card should use the new finding-type heading");
  assert.ok(html.includes("Known errors (7)"), "Issues card should show the known error count");
  assert.ok(html.includes("Best practices (3)"), "Issues card should show the best-practice count");
  assert.ok(html.includes("Manual testing needed:"), "Issues card should show the manual-testing line");
  assert.ok(html.includes("2 axe incomplete findings"), "Issues card should show the incomplete axe count");
});

test("issues overview card shows total count with engine and rule counts", () => {
  const summary = makeSummary({
    enhanced: {
      consolidatedFailures: [
        {
          rule: "color-contrast",
          engine: "axe",
          totalOccurrences: 5,
          pages: new Map([["https://example.com/page1", 5]]),
          wcag: { scs: ["1.4.3"], level: "AA" },
          metadata: { severity: "Serious", roles: ["Visual"], blocking: false, description: "Color contrast" },
          examples: [],
        },
        {
          rule: "target-size",
          engine: "alfa",
          totalOccurrences: 2,
          pages: new Map([["https://example.com/page1", 2]]),
          wcag: { scs: ["2.5.8"], level: "AA" },
          metadata: { severity: "Serious", roles: ["UX"], blocking: false, description: "Target size" },
          examples: [],
        },
      ],
      roleStats: { Visual: 5, UX: 2 },
      severityStats: { Serious: 7 },
    },
  });
  const html = generateInteractiveHtml(summary);

  assert.ok(html.includes("Total:"), "Issues card should show 'Total:' label");
  assert.ok(html.includes(">7<"), "Issues card should show total count of 7");
  assert.ok(html.includes("2 unique rules"), "Issues card should mention 2 unique rules");
  assert.ok(html.includes("2 accessibility engines"), "Issues card should mention 2 accessibility engines");
  assert.ok(html.includes("unique rules &amp;"), "Issues card should use '&amp;' not 'and' in total line");
});

// ── Copy failure details ──────────────────────────────────────────────────────

test("generateInteractiveHtml includes Copy failure details button in example items", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('btn-copy-failure'),
    "Should include a button with class btn-copy-failure"
  );
  assert.ok(
    html.includes('Copy failure details'),
    "Button should have 'Copy failure details' text"
  );
});

test("generateInteractiveHtml includes data attributes on example items for copy", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('data-copy-rule-id="color-contrast"'),
    "Should have data-copy-rule-id attribute with rule ID"
  );
  assert.ok(
    html.includes('data-copy-desc='),
    "Should have data-copy-desc attribute with rule description"
  );
  assert.ok(
    html.includes('data-copy-engine="axe"'),
    "Should have data-copy-engine attribute with engine name"
  );
  assert.ok(
    html.includes('data-copy-page-url='),
    "Should have data-copy-page-url attribute"
  );
  assert.ok(
    html.includes('data-copy-html='),
    "Should have data-copy-html attribute with HTML snippet"
  );
  assert.ok(
    html.includes('data-copy-xpath='),
    "Should have data-copy-xpath attribute with element path"
  );
  assert.ok(
    html.includes('data-copy-message='),
    "Should have data-copy-message attribute with failure message"
  );
  assert.ok(
    html.includes('data-copy-wcag-scs='),
    "Should have data-copy-wcag-scs attribute with WCAG SCs JSON"
  );
});

test("generateInteractiveHtml includes SCAN_TITLE constant in script for copy", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('const SCAN_TITLE = "Test Site"'),
    "Should embed scan title as SCAN_TITLE constant in script"
  );
});

test("generateInteractiveHtml includes buildFailureDetails function in script", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('function buildFailureDetails'),
    "Should include buildFailureDetails function in script"
  );
  assert.ok(
    html.includes('btn-copy-failure'),
    "Should include click handler for .btn-copy-failure"
  );
});

test("generateInteractiveHtml includes ruleUrl data attribute when ruleUrl is present", () => {
  const summary = makeSummary({
    enhanced: {
      consolidatedFailures: [
        {
          rule: "list",
          engine: "axe",
          ruleUrl: "https://dequeuniversity.com/rules/axe/4.11/list",
          totalOccurrences: 1,
          pages: new Map([["https://example.com/", 1]]),
          wcag: { scs: ["1.3.1"], level: "A" },
          metadata: { severity: "Serious", roles: ["Content Author"], blocking: false, description: "Ensure that lists are structured correctly" },
          examples: [
            {
              url: "https://example.com/",
              message: "List element has direct children that are not allowed: h2",
              colorScheme: "light",
              html: "<ul>",
              xpath: "#gnbList > h2",
            },
          ],
        },
      ],
      roleStats: { "Content Author": 1 },
      severityStats: { Serious: 1, Critical: 0, Moderate: 0, Minor: 0 },
    },
  });
  const html = generateInteractiveHtml(summary);
  assert.ok(
    html.includes('data-copy-rule-url="https://dequeuniversity.com/rules/axe/4.11/list"'),
    "Should embed ruleUrl in data-copy-rule-url attribute"
  );
});

test("generateInteractiveHtml Copy failure details button has accessible aria-label", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('aria-label="Copy failure details for example'),
    "Copy button should have a descriptive aria-label"
  );
});

test("generateInteractiveHtml includes data-copy-color-scheme attribute on example items", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('data-copy-color-scheme="light"'),
    "Should have data-copy-color-scheme attribute with light value for light mode example"
  );
  assert.ok(
    html.includes('data-copy-color-scheme="dark"'),
    "Should have data-copy-color-scheme attribute with dark value for dark mode example"
  );
});

test("generateInteractiveHtml includes data-copy-viewport attribute on example items", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('data-copy-viewport="desktop"'),
    "Should have data-copy-viewport attribute with desktop value"
  );
});

test("generateInteractiveHtml includes data-copy-severity attribute on example items", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('data-copy-severity='),
    "Should have data-copy-severity attribute on example items"
  );
});

test("generateInteractiveHtml includes data-copy-pages-count attribute on example items", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('data-copy-pages-count='),
    "Should have data-copy-pages-count attribute on example items"
  );
});

test("generateInteractiveHtml includes data-copy-occurrences attribute on example items", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('data-copy-occurrences='),
    "Should have data-copy-occurrences attribute on example items"
  );
});

test("generateInteractiveHtml includes data-copy-disabilities attribute on example items", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('data-copy-disabilities='),
    "Should have data-copy-disabilities attribute on example items"
  );
});

test("generateInteractiveHtml buildFailureDetails includes Colour mode line", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('${colorScheme}'),
    "buildFailureDetails should include colour mode in copied text"
  );
});

test("generateInteractiveHtml buildFailureDetails includes Viewport line", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('${viewport}'),
    "buildFailureDetails should include viewport in copied text"
  );
});

test("generateInteractiveHtml buildFailureDetails uses Markdown heading format", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('## Accessibility Issue:'),
    "buildFailureDetails should use Markdown heading for issue title"
  );
});

test("generateInteractiveHtml buildFailureDetails includes Severity field", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('**Severity:**'),
    "buildFailureDetails should include Severity field in copied text"
  );
});

test("generateInteractiveHtml buildFailureDetails includes Frequency field", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('**Frequency:**'),
    "buildFailureDetails should include Frequency field in copied text"
  );
});

test("generateInteractiveHtml buildFailureDetails includes Impact section", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('### Impact'),
    "buildFailureDetails should include Impact section"
  );
});

// ── Disability category icons ─────────────────────────────────────────────────

test("rule card includes data-disabilities attribute with affected disability categories", () => {
  // SC 1.4.3 (contrast) → visual
  const html = generateInteractiveHtml(makeWcagSummary(["1.4.3"], "AA"));
  assert.ok(
    html.includes('data-disabilities=\'["visual"]\''),
    'Rule card should have data-disabilities with ["visual"] for contrast SC 1.4.3'
  );
});

test("rule card shows disability badge SVG icons for visual disability", () => {
  const html = generateInteractiveHtml(makeWcagSummary(["1.4.3"], "AA"));
  assert.ok(
    html.includes('class="disability-badge disability-visual"'),
    "Should render a disability-visual badge for a visually-affecting rule"
  );
  assert.ok(
    html.includes('class="disability-icon"'),
    "Should include a disability SVG icon"
  );
});

test("rule card shows hearing disability badge for caption SC 1.2.2", () => {
  const html = generateInteractiveHtml(makeWcagSummary(["1.2.2"], "A"));
  assert.ok(
    html.includes('class="disability-badge disability-hearing"'),
    "Should render a disability-hearing badge for SC 1.2.2 (Captions)"
  );
});

test("rule card shows motor disability badge for keyboard SC 2.1.1", () => {
  const html = generateInteractiveHtml(makeWcagSummary(["2.1.1"], "A"));
  assert.ok(
    html.includes('class="disability-badge disability-motor"'),
    "Should render a disability-motor badge for SC 2.1.1 (Keyboard)"
  );
});

test("rule card shows cognitive disability badge for error identification SC 3.3.1", () => {
  const html = generateInteractiveHtml(makeWcagSummary(["3.3.1"], "A"));
  assert.ok(
    html.includes('class="disability-badge disability-cognitive"'),
    "Should render a disability-cognitive badge for SC 3.3.1"
  );
});

test("rule card shows multiple disability badges for multi-disability SC", () => {
  // 4.1.2 affects visual, cognitive, motor
  const html = generateInteractiveHtml(makeWcagSummary(["4.1.2"], "A"));
  assert.ok(
    html.includes('class="disability-badge disability-visual"'),
    "4.1.2 should show visual badge"
  );
  assert.ok(
    html.includes('class="disability-badge disability-cognitive"'),
    "4.1.2 should show cognitive badge"
  );
  assert.ok(
    html.includes('class="disability-badge disability-motor"'),
    "4.1.2 should show motor badge"
  );
});

test("rule card has no disability badges for best-practice rules", () => {
  const summary = makeSummary({
    enhanced: {
      consolidatedFailures: [
        {
          rule: "heading-order",
          engine: "axe",
          totalOccurrences: 3,
          pages: new Map([["https://example.com/", 3]]),
          wcag: { scs: [], level: "best-practice" },
          metadata: {
            severity: "Moderate",
            roles: ["Content"],
            blocking: false,
            description: "Heading levels should only increase by one",
          },
          examples: [],
        },
      ],
      roleStats: { Content: 3 },
      severityStats: { Moderate: 3 },
    },
  });
  const html = generateInteractiveHtml(summary);
  assert.ok(
    html.includes('data-disabilities=\'[]\''),
    "Best-practice rule should have empty data-disabilities"
  );
  assert.ok(
    !html.includes('class="disability-badge'),
    "Best-practice rule should not show any disability badges"
  );
});

test("disability filter select is present in the filter bar", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes('id="filter-disability"'),
    "Should include a disability filter dropdown"
  );
  assert.ok(
    html.includes('aria-label="Filter by disability category affected"'),
    "Disability filter should have a descriptive aria-label"
  );
  assert.ok(
    html.includes('<option value="visual">Visual</option>'),
    "Should include a Visual option in disability filter"
  );
  assert.ok(
    html.includes('<option value="hearing">Hearing</option>'),
    "Should include a Hearing option in disability filter"
  );
  assert.ok(
    html.includes('<option value="motor">Motor</option>'),
    "Should include a Motor option in disability filter"
  );
  assert.ok(
    html.includes('<option value="cognitive">Cognitive</option>'),
    "Should include a Cognitive option in disability filter"
  );
});

test("disability icons have aria-hidden SVGs with visible text labels", () => {
  const html = generateInteractiveHtml(makeWcagSummary(["1.4.3"], "AA"));
  assert.ok(
    html.includes('aria-hidden="true" focusable="false"'),
    "Disability SVG icons should be aria-hidden to avoid AT duplication"
  );
  assert.ok(
    html.includes(">Visual<"),
    "Disability badge should include a visible text label for the category"
  );
});

// ── Retired engine ────────────────────────────────────────────────────────────

test("QualWeb is not displayed in reports", () => {
  const summary = makeSummary({
    enhanced: {
      consolidatedFailures: [
        {
          rule: "QW-ACT-R76",
          engine: "qualweb",
          ruleTitle: "Text has enhanced contrast",
          totalOccurrences: 3,
          pages: new Map([["https://example.com/page1", 3]]),
          metadata: {
            severity: "Moderate",
            roles: ["Front-End Developer"],
            blocking: false
          },
          examples: [
            {
              url: "https://example.com/page1",
              message: "Element has insufficient contrast",
              colorScheme: "light",
              html: "<p>Low contrast</p>",
              xpath: "/html/body/p"
            }
          ]
        }
      ],
      roleStats: { "Front-End Developer": 3 },
      severityStats: { Moderate: 3 }
    }
  });

  const html = generateInteractiveHtml(summary);
  assert.equal(html.includes("QualWeb"), false, "QualWeb must not appear in the report");
  assert.equal(html.includes("QW-ACT-R76"), false, "Retired engine findings must not be listed");
});

test("generateInteractiveHtml includes openDetailsByHash function for anchor navigation", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes("openDetailsByHash"),
    "Should include openDetailsByHash function in script"
  );
  assert.ok(
    html.includes("window.location.hash"),
    "Should read window.location.hash on page load"
  );
  assert.ok(
    html.includes("hashchange"),
    "Should listen for hashchange events"
  );
});

test("openDetailsByHash opens the target details element and its ancestors", () => {
  const html = generateInteractiveHtml(makeSummary());
  // Verify the function opens the element itself and ancestors
  assert.ok(
    html.includes("target.setAttribute('open', '')"),
    "Should open the target <details> element"
  );
  assert.ok(
    html.includes("el.setAttribute('open', '')"),
    "Should open ancestor <details> elements"
  );
  assert.ok(
    html.includes("scrollIntoView"),
    "Should scroll the target into view"
  );
});

test("openDetailsByHash handles pageshow event for bfcache restoration", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    html.includes("pageshow"),
    "Should listen for pageshow events to handle bfcache restoration"
  );
  assert.ok(
    html.includes("e.persisted"),
    "Should check persisted flag to detect bfcache page restoration"
  );
});

// ── Unique identifier (Pattern ID / fingerprint) ─────────────────────────────

/** makeSummary variant with fingerprint data on examples */
function makeSummaryWithFingerprint() {
  return makeSummary({
    enhanced: {
      consolidatedFailures: [
        {
          rule: "color-contrast",
          engine: "axe",
          totalOccurrences: 2,
          pages: new Map([["https://example.com/page1", 2]]),
          metadata: {
            severity: "Serious",
            roles: ["Content"],
            blocking: false,
            description: "Ensures the contrast between foreground and background colors meets WCAG 2 AA contrast ratio thresholds",
          },
          examples: [
            {
              url: "https://example.com/page1",
              message: "Element has insufficient color contrast",
              colorScheme: "light",
              html: '<p class="low-contrast">Text</p>',
              xpath: "/html/body/p[1]",
              fingerprint: "abc123def456",
              patternId: "A11Y-feedcafe",
              firstSeenAt: "2026-01-15T10:00:00.000Z",
            },
          ],
        },
      ],
      roleStats: { Content: 2, Navigation: 0, Form: 0 },
      severityStats: { Critical: 0, Serious: 2, Moderate: 0, Minor: 0 },
    },
  });
}

test("generateInteractiveHtml shows Pattern ID visually when fingerprint is set", () => {
  const html = generateInteractiveHtml(makeSummaryWithFingerprint());
  assert.ok(
    html.includes('<span class="bug-id-display"'),
    "Should render bug-id-display span when fingerprint is present"
  );
  assert.ok(
    html.includes("Pattern ID:"),
    "Should show 'Pattern ID:' label"
  );
  assert.ok(
    html.includes("A11Y-feedcafe"),
    "Should include the pattern identifier value in the HTML"
  );
  assert.ok(
    html.includes("bug-id-code"),
    "Should use bug-id-code class for the code element"
  );
});

test("generateInteractiveHtml omits Pattern ID display when fingerprint is absent", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    !html.includes('<span class="bug-id-display"'),
    "Should not render bug-id-display element when fingerprint is absent"
  );
});

test("generateInteractiveHtml sets data-copy-fingerprint when fingerprint is present", () => {
  const html = generateInteractiveHtml(makeSummaryWithFingerprint());
  assert.ok(
    html.includes('data-copy-fingerprint="abc123def456"'),
    "Should set data-copy-fingerprint attribute to the fingerprint value"
  );
});

test("generateInteractiveHtml buildFailureDetails includes Pattern ID when fingerprint is present", () => {
  const html = generateInteractiveHtml(makeSummaryWithFingerprint());
  assert.ok(
    html.includes("**Pattern ID:**"),
    "buildFailureDetails should include Pattern ID field"
  );
});

test("generateInteractiveHtml shows first-identified date when firstSeenAt is set", () => {
  const html = generateInteractiveHtml(makeSummaryWithFingerprint());
  assert.ok(
    html.includes("first-seen"),
    "Should render first-seen span when firstSeenAt is present"
  );
  assert.ok(
    html.includes("First identified:"),
    "Should show 'First identified:' label"
  );
  assert.ok(
    html.includes("2026-01-15"),
    "Should show the formatted first-seen date"
  );
});

test("generateInteractiveHtml does not show first-identified date when firstSeenAt is absent", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    !html.includes("First identified:"),
    "Should not render 'First identified:' label when firstSeenAt is absent"
  );
});

// ── Corroboration badge ────────────────────────────────────────────────────

function makeSummaryWithCorroboration() {
  const summary = makeSummaryWithFingerprint();
  summary.enhanced.consolidatedFailures[0].examples[0].corroboratedBy = ["semantica11y"];
  return summary;
}

test("generateInteractiveHtml shows corroboration badge when corroboratedBy is set", () => {
  const html = generateInteractiveHtml(makeSummaryWithCorroboration());
  assert.ok(
    html.includes('<span class="corroboration-badge"'),
    "Should render corroboration-badge span when corroboratedBy is present"
  );
  assert.ok(
    html.includes("Corroborated by Semantica11y"),
    "Should show the corroborating tool's display label"
  );
});

test("generateInteractiveHtml omits corroboration badge when corroboratedBy is absent", () => {
  const html = generateInteractiveHtml(makeSummaryWithFingerprint());
  assert.ok(
    !html.includes('<span class="corroboration-badge"'),
    "Should not render corroboration-badge span when corroboratedBy is absent"
  );
});

// ── Change tracking section ────────────────────────────────────────────────

test("generateInteractiveHtml includes change tracking section when new issues exist", () => {
  const html = generateInteractiveHtml(makeSummary({
    changeTracking: {
      newCount: 3,
      notObservedCount: 0,
      newIssues: [
        { fingerprint: "abc123def456", url: "https://example.com/page1", ruleKey: "axe:region", engine: "axe" }
      ],
      notObservedIssues: []
    }
  }));
  assert.ok(
    html.includes('id="change-tracking-heading"'),
    "Should render change-tracking-section when newCount > 0"
  );
  assert.ok(
    html.includes("New unique issue"),
    "Should show new issues badge"
  );
  assert.ok(
    html.includes("A11Y-abc123de"),
    "Should include the A11Y ID for new issues"
  );
});

test("generateInteractiveHtml includes change tracking section when not-observed issues exist", () => {
  const html = generateInteractiveHtml(makeSummary({
    changeTracking: {
      newCount: 0,
      notObservedCount: 2,
      newIssues: [],
      notObservedIssues: [
        { fingerprint: "def456abc123", url: "https://example.com/page2", ruleKey: "axe:color-contrast", engine: "axe", lastSeenAt: "2026-04-20T00:00:00.000Z" }
      ]
    }
  }));
  assert.ok(
    html.includes('id="change-tracking-heading"'),
    "Should render change-tracking-section when notObservedCount > 0"
  );
  assert.ok(
    html.includes("Not observed"),
    "Should show not-observed issues badge"
  );
  assert.ok(
    html.includes("A11Y-def456ab"),
    "Should include the A11Y ID for not-observed issues"
  );
  assert.ok(
    html.includes("2026-04-20"),
    "Should include the last-seen date for not-observed issues"
  );
});

test("generateInteractiveHtml omits change tracking section when no changes", () => {
  const html = generateInteractiveHtml(makeSummary({
    changeTracking: {
      newCount: 0,
      notObservedCount: 0,
      newIssues: [],
      notObservedIssues: []
    }
  }));
  assert.ok(
    !html.includes('id="change-tracking-heading"'),
    "Should not render change-tracking-section element when no changes"
  );
});

test("generateInteractiveHtml omits change tracking section when changeTracking is absent", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(
    !html.includes('id="change-tracking-heading"'),
    "Should not render change-tracking-section element when changeTracking is undefined"
  );
});

test("pattern inventory section groups unique patterns by semantic container", () => {
  const summary = makeSummary({
    patternInventory: {
      schema: "a11y-pattern-inventory/1",
      generatedAt: "2026-03-10T00:00:00.000Z",
      summary: {
        uniquePatterns: 1,
        occurrences: 2,
        pages: 2,
        categories: 1,
        byCategory: { navigation: { patterns: 1, occurrences: 2, pages: 2, patternIds: ["A11Y-aaaaaaaa"] } },
        byContainerElement: { navigation: { patterns: 1, occurrences: 2, pages: 2, patternIds: ["A11Y-aaaaaaaa"] } },
        byComponentId: {},
        unassignedPatterns: 0,
        ownershipEstablished: false,
        note: "Container categories are selector-derived candidates, not component ownership."
      },
      categoryLabels: { navigation: "Navigation" },
      patterns: [{
        patternId: "A11Y-aaaaaaaa",
        displayId: "A11Y-aaaaaaaa",
        identitySource: "legacy",
        legacyPatternId: "A11Y-aaaaaaaa",
        canonicalPatternFingerprint: null,
        engine: "axe",
        engineLabel: "axe-core",
        rule: "link-name",
        wcagSc: ["244", "412"],
        actRuleIds: ["c487ae"],
        impact: "serious",
        category: "navigation",
        container: {
          category: "navigation",
          label: "Navigation",
          element: "navigation",
          componentId: null,
          componentTypeId: null,
          componentLabel: null,
          basis: "selector-token",
          confidence: "low",
          ownershipEstablished: false,
          uncertainty: ["Selector-derived region candidate."]
        },
        occurrenceCount: 2,
        pageCount: 2,
        pages: ["https://example.com/page1", "https://example.com/page2"],
        firstSeenAt: "2026-03-10T00:00:00.000Z",
        lastSeenAt: "2026-03-10T00:00:00.000Z",
        examples: []
      }]
    }
  });
  const html = generateInteractiveHtml(summary);
  assert.match(html, /Pattern and container inventory/);
  assert.match(html, /Unique accessibility patterns by semantic container category/);
  assert.match(html, /Patterns by container/);
  assert.match(html, /A11Y-aaaaaaaa/);
  assert.match(html, /patterns\.csv/);
  assert.match(html, /not component ownership/);
});

test("table of contents links resolve to real sections", () => {
  const html = generateInteractiveHtml(makeSummary());
  const nav = html.match(/<nav class="toc"[\s\S]*?<\/nav>/);
  assert.ok(nav, "report should have a table of contents");

  const hrefs = [...nav[0].matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
  assert.ok(hrefs.length >= 3, "table of contents should list the rendered sections");
  for (const id of hrefs) {
    assert.ok(html.includes(`id="${id}"`), `ToC link #${id} must resolve to an element id`);
  }
  assert.ok(hrefs.includes("section-summary"));
  assert.ok(hrefs.includes("issues"));
  assert.ok(hrefs.includes("priority-fixes"));
  assert.ok(hrefs.includes("supporting-evidence"));
});

test("remediation views precede supporting evidence", () => {
  const correlation = {
    counts: {
      rawObservations: 0, correlatedIssues: 0, verifiedEquivalentFindings: 0,
      versionMismatchedFindings: 0, inferredEquivalentFindings: 0, singleEngineFindings: 0,
      relatedFindings: 0, targetDisagreements: 0, notComparableObservations: 0,
      insufficientEvidenceObservations: 0
    },
    issues: [], disagreements: [], related: []
  };
  const actCoverage = {
    rules: [{ actRuleId: "23a2a8", url: "https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/", title: "Image has non-empty accessible name", ruleType: "atomic", ruleStatus: "approved", wcag: ["1.1.1"], mappings: [], enginesMapped: [], enginesReporting: [], enginesSilentButExecuted: [], observations: {}, findings: 0, distinctTargets: 0, coverage: "single-engine", reviewSuggested: true }],
    summary: { actRulesObserved: 1, multipleEngines: 0, multipleEnginesWithSilence: 0, singleEngine: 1, reviewSuggested: 1 }
  };
  const html = generateInteractiveHtml(makeSummary(), null, null, {
    correlation,
    observations: { observations: [] },
    actCoverage
  });
  assert.ok(html.indexOf('id="priority-fixes"') < html.indexOf('id="issues"'));
  assert.ok(html.indexOf('id="issues"') < html.indexOf('id="changes"'));
  assert.ok(html.indexOf('id="changes"') < html.indexOf('id="human-assessment"'));
  assert.ok(html.indexOf('id="human-assessment"') < html.indexOf('id="supporting-evidence"'));
  assert.ok(html.indexOf('id="supporting-evidence"') < html.indexOf('id="multi-engine-evidence"'));
  assert.ok(html.indexOf('id="multi-engine-evidence"') < html.indexOf('id="act-rule-coverage"'));
  assert.ok(html.indexOf('id="supporting-evidence"') < html.indexOf('id="section-summary"'));
});

test("generateInteractiveHtml exposes the optional EARL download links only after generation", () => {
  const without = generateInteractiveHtml(makeSummary());
  assert.equal(without.includes('href="earl.jsonld"'), false);

  const withExport = generateInteractiveHtml(makeSummary({
    earlExport: {
      requested: true,
      generated: true,
      status: "partial",
      assertionCount: 14,
      truncated: false
    }
  }));
  assert.ok(withExport.includes('href="earl.jsonld"'));
  assert.ok(withExport.includes("Download EARL 1.0 JSON-LD"));
  assert.ok(withExport.includes('href="earl-coverage.json"'));
  assert.ok(withExport.includes("not a WCAG conformance claim"));
  assert.equal(withExport.includes("EARL export failed"), false);
});

test("generateInteractiveHtml makes an export-only failure visible and gives it no download link", () => {
  const html = generateInteractiveHtml(makeSummary({
    earlExport: {
      requested: true,
      generated: false,
      status: "failed",
      error: "Synthetic export failed"
    }
  }));
  assert.ok(html.includes("EARL export failed"));
  assert.ok(html.includes("Synthetic export failed"));
  assert.ok(html.includes("not a clean result"));
  assert.equal(html.includes('href="earl.jsonld"'), false);
});

test("generateInteractiveHtml links optional technology evidence only after generation", () => {
  const without = generateInteractiveHtml(makeSummary());
  assert.equal(without.includes('href="technology-observations.json"'), false);

  const withEvidence = generateInteractiveHtml(makeSummary({
    technologyEvidence: {
      requested: true,
      generated: true,
      status: "partial",
      pages: 7,
      componentCandidates: 5,
      candidateGroups: 5
    }
  }));
  assert.ok(withEvidence.includes('href="technology-observations.json"'));
  assert.ok(withEvidence.includes("Download technology-observations.json"));
  assert.ok(withEvidence.includes("not ownership or causation"));
  assert.equal(withEvidence.includes("Technology evidence failed"), false);
});

test("generateInteractiveHtml makes a technology-evidence failure visible with no download link", () => {
  const html = generateInteractiveHtml(makeSummary({
    technologyEvidence: {
      requested: true,
      generated: false,
      status: "failed",
      error: "Synthetic technology export failed"
    }
  }));
  assert.ok(html.includes("Technology evidence failed"));
  assert.ok(html.includes("Synthetic technology export failed"));
  assert.ok(html.includes("not a clean result"));
  assert.equal(html.includes('href="technology-observations.json"'), false);
});

test("copied failure details can read the browser version", () => {
  const html = generateInteractiveHtml(makeSummary());
  const source = html.match(/const chromeMatch = ua\.match\(\/(.+)\/\);/)[1];
  assert.equal("Mozilla/5.0 Chrome/143.0.0.0 Safari/537.36".match(new RegExp(source))?.[1], "143.0.0.0");
});
