import test from "node:test";
import assert from "node:assert/strict";

import { generateInteractiveHtml } from "../../scanner/interactive-report.mjs";

function failure(overrides = {}) {
  return {
    rule: "color-contrast",
    engine: "axe",
    totalOccurrences: 5,
    pages: new Map([["https://example.com/a", 5]]),
    metadata: {
      severity: "Serious",
      roles: ["Visual Designer"],
      blocking: false,
      description: "Contrast",
      wcagCriteria: ["1.4.3"],
      conformanceLevel: "AA"
    },
    wcag: { scs: ["1.4.3"], level: "AA" },
    examples: [{ url: "https://example.com/a", message: "low contrast", patternId: "A11Y-aaaa" }],
    ...overrides
  };
}

function makeSummary() {
  return {
    issueNumber: 42,
    issueUrl: "https://github.com/example/repo/issues/42",
    scanTitle: "Example Site",
    scannedAt: "2026-03-10T00:00:00.000Z",
    totalElapsedMs: 120000,
    totalSubmitted: 2,
    acceptedCount: 2,
    scannedCount: 2,
    scanContext: {
      viewport: { width: 1280, height: 800 },
      viewportPreset: "desktop",
      colorScheme: "both",
      browser: "chromium"
    },
    results: [
      {
        submittedUrl: "https://example.com/a",
        finalUrl: "https://example.com/a",
        statusCode: 200,
        ok: true,
        contentType: "text/html",
        pageTitle: "Example page",
        error: null,
        reflowRisk: { executed: true, result: "failed", description: "Horizontal overflow" }
      },
      {
        submittedUrl: "https://example.com/challenge",
        finalUrl: "https://example.com/challenge",
        statusCode: 429,
        ok: false,
        contentType: "text/html",
        pageTitle: "Just a moment...",
        error: null
      }
    ],
    enhanced: {
      consolidatedFailures: [
        failure({
          rule: "aria-input-field-name",
          totalOccurrences: 2,
          pages: new Map([["https://example.com/a", 2]]),
          metadata: {
            severity: "Serious",
            roles: ["Front-End Developer"],
            blocking: true,
            description: "ARIA input fields need a name",
            wcagCriteria: ["4.1.2"],
            conformanceLevel: "A"
          },
          wcag: { scs: ["4.1.2"], level: "A" },
          examples: [{ url: "https://example.com/a", message: "missing name", patternId: "A11Y-bbbb" }]
        }),
        failure({
          rule: "SIA-R111",
          engine: "alfa",
          totalOccurrences: 8,
          pages: new Map([["https://example.com/a", 8]]),
          metadata: {
            severity: "Serious",
            roles: ["UX Designer"],
            blocking: true,
            description: "Target size",
            wcagCriteria: ["2.5.5"],
            conformanceLevel: "AAA"
          },
          wcag: { scs: ["2.5.5"], level: "AAA" },
          examples: [{ url: "https://example.com/a", message: "small target", patternId: "A11Y-cccc" }]
        }),
        failure({
          rule: "image-alt",
          totalOccurrences: 3,
          pages: new Map([["https://example.com/challenge", 3]]),
          metadata: {
            severity: "Critical",
            roles: ["Content Author"],
            blocking: true,
            description: "Images need alt text",
            wcagCriteria: ["1.1.1"],
            conformanceLevel: "A"
          },
          wcag: { scs: ["1.1.1"], level: "A" },
          examples: [{ url: "https://example.com/challenge", message: "missing alt", patternId: "A11Y-dddd" }]
        })
      ],
      roleStats: { "Front-End Developer": 2, "UX Designer": 8, "Content Author": 3, "Visual Designer": 5 },
      severityStats: { Critical: 3, Serious: 10, Moderate: 5, Minor: 0 }
    }
  };
}

test("remediation-first report has a real overview and reliable-page counts", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.match(html, /<h1>Accessibility findings: Example Site<\/h1>/);
  assert.match(html, /Pages reliably assessed/);
  assert.match(html, /1 of 2/);
  assert.match(html, /1 possible anti-bot challenge page/);
  assert.match(html, /Automated findings alone cannot establish accessibility or WCAG conformance/);
});

test("priority, shared and beyond-AA views are promoted before all findings", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.ok(html.indexOf('id="priority-fixes"') < html.indexOf('id="issues"'));
  assert.ok(html.indexOf('id="shared-fixes"') < html.indexOf('id="issues"'));
  assert.ok(html.indexOf('id="improvements"') < html.indexOf('id="changes"'));
  assert.ok(html.indexOf('id="human-assessment"') < html.indexOf('id="supporting-evidence"'));
  assert.ok(html.indexOf('id="supporting-evidence"') < html.indexOf('id="section-summary"'));
  assert.match(html, /Give form controls accessible names/);
  assert.match(html, /Increase interactive target sizes/);
});

test("only-challenge findings stay in evidence but not in priority or shared fixes", () => {
  const html = generateInteractiveHtml(makeSummary());
  const priority = html.slice(html.indexOf('id="priority-fixes"'), html.indexOf('id="shared-fixes"'));
  assert.doesNotMatch(priority, /image-alt|Provide appropriate image alternatives/);
  assert.match(html, /rule-axe-image-alt/);
  assert.match(html, /native observations remain in the supporting evidence/i);
});

test("all table-of-contents links resolve and ids are unique", () => {
  const html = generateInteractiveHtml(makeSummary());
  const nav = html.match(/<nav class="toc"[\s\S]*?<\/nav>/);
  assert.ok(nav, "report should have a report-sections nav");
  const hrefs = [...nav[0].matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
  for (const id of hrefs) {
    assert.ok(html.includes(`id="${id}"`), `ToC link #${id} must resolve`);
  }
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  assert.deepEqual([...new Set(duplicates)], [], "generated ids must be unique");
});

test("the report does not invent an accessibility score or compliance percentage", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.doesNotMatch(html, /accessibility score|compliance percentage|passed WCAG|conformance percentage/i);
});

test("remediation backlog provides filters, exports and stable group anchors", () => {
  const html = generateInteractiveHtml(makeSummary());
  assert.match(html, /id="remediation-backlog"/);
  assert.match(html, /id="remediation-filters"/);
  assert.match(html, /id="filter-responsibility"/);
  assert.match(html, /id="filter-priority"/);
  assert.match(html, /id="filter-wcag-level"/);
  assert.match(html, /id="filter-shared"/);
  assert.match(html, /id="filter-page"/);
  assert.match(html, /Download remediation backlog \(JSON\)/);
  assert.match(html, /id="download-all-issues"/);
  assert.match(html, /data-copy-target="issue-md-/);
  assert.match(html, /href="#remediation-backlog"/);
  assert.match(html, /remediation-[a-z0-9-]+/);
});

test("all inline report scripts parse without syntax errors", () => {
  const html = generateInteractiveHtml(makeSummary());
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
    .filter(([, attrs]) => !/\bsrc\s*=/.test(attrs) && !/type="application\/json"/.test(attrs))
    .map(([, , body]) => body)
    .filter((body) => body.trim());
  assert.ok(scripts.length > 0);
  for (const script of scripts) {
    assert.doesNotThrow(() => new Function(script), "inline script should parse");
  }
});

function makeDialogSummary() {
  const summary = makeSummary();
  const sharePointHtml = `<!doctype html><html><head>
    <meta name="MicrosoftSharePointTeamServices" content="16.0.0.1036">
    <link rel="stylesheet" href="/_layouts/15/1033/styles/Themable/corev15.css">
  </head><body><div class="modal fade" role="dialog" aria-modal="true" aria-labelledby="dialogTitle"></div></body></html>`;
  summary.results = summary.results.map((result, index) => (
    index === 0 ? { ...result, axe: { renderedHtml: sharePointHtml } } : result
  ));
  summary.enhanced = {
    ...summary.enhanced,
    consolidatedFailures: [
      ...summary.enhanced.consolidatedFailures,
      failure({
        rule: "aria-dialog-name",
        engine: "axe",
        totalOccurrences: 1,
        pages: new Map([["https://example.com/a", 1]]),
        metadata: {
          severity: "Moderate",
          roles: ["Front-End Developer"],
          blocking: false,
          description: "Dialogs need an accessible name",
          wcagCriteria: ["4.1.2"],
          conformanceLevel: "A"
        },
        wcag: { scs: ["4.1.2"], level: "A" },
        examples: [{ url: "https://example.com/a", message: "dialog has no name", patternId: "A11Y-dialog" }]
      })
    ]
  };
  return summary;
}

test("form control group resolves form repair guidance in the priority view", () => {
  const summary = makeSummary();
  const sharePointHtml = `<!doctype html><html><head><link rel="stylesheet" href="/_layouts/15/core.css"></head><body><form><input id="q"></form></body></html>`;
  summary.results[0] = { ...summary.results[0], axe: { renderedHtml: sharePointHtml } };
  const html = generateInteractiveHtml(summary);
  assert.match(html, /Repair guidance and verification/);
  assert.match(html, /Forms and validation/);
  assert.match(html, /The field has no programmatic label/);
  assert.match(html, /Repair the form component the project already uses/);
  assert.match(html, /native labels, fieldsets/);
  assert.match(html, /WCAG 1\.3\.1/);
  assert.match(html, /component ownership: unknown/);
  assert.match(html, /Verification plan \(planned, not executed\)/);
});

test("dialog remediation group resolves canonical repair guidance without claiming execution", () => {
  const html = generateInteractiveHtml(makeDialogSummary());
  assert.match(html, /Repair guidance and verification/);
  assert.match(html, /Dialogs and modal overlays/);
  assert.match(html, /The dialog has no accessible name/);
  assert.match(html, /Canonical pattern requirements:/);
  assert.match(html, /WCAG 4\.1\.2/);
  assert.match(html, /SharePoint/);
  assert.match(html, /component ownership: unknown/);
  assert.match(html, /Repair the dialog component already used by the project/);
  assert.match(html, /native HTML dialog element/);
  assert.match(html, /Verification plan \(planned, not executed\)/);
  assert.match(html, /aria-dialog-name/);
  assert.match(html, /component-source/);

  const jsonLink = html.match(/<a download="open-scans-remediation-backlog\.json" href="([^"]+)"/);
  assert.ok(jsonLink, "backlog JSON download should be present");
  const json = JSON.parse(decodeURIComponent(jsonLink[1].replaceAll("&amp;", "&").split(",").slice(1).join(",")));
  const dialog = json.groups.find((group) => group.familyKey === "dialog-name");
  assert.ok(dialog, "dialog group should be in the backlog");
  assert.equal(dialog.repairGuidance.status, "matched");
  assert.equal(dialog.repairGuidance.canonicalReference.patternId, "dialogs");
  assert.equal(dialog.repairGuidance.verificationPlan.executed, false);
});

test("report states evidence limits and finding volume near the summary", () => {
  const summary = makeSummary();
  summary.observationSummary = { rawFailures: 10 };
  summary.correlationSummary = { insufficientEvidenceObservations: 2, notComparableObservations: 0 };
  summary.evidenceSummary = {
    schemaVersion: "evidence-model/1",
    available: true,
    notIndependentlyAssessed: true,
    reviewProvenance: "No review-status artifact was available for this report.",
    counts: {
      engineObservations: 10,
      uniqueReportedOccurrences: 10,
      uniqueRemediationOpportunities: 3,
      reportedViolations: 10,
      advisories: 0,
      needsReview: 0,
      confirmedFailures: null,
      confirmedFalsePositives: null,
      unresolvedObservations: 2,
      reviewedObservations: null
    }
  };
  const html = generateInteractiveHtml(summary);
  assert.match(html, /id="evidence-summary"/);
  assert.match(html, /Automated findings are potential accessibility issues/);
  assert.match(html, /More reported findings do not necessarily indicate better testing/);
  assert.match(html, /Not independently assessed/);
  assert.doesNotMatch(html, /Confirmed false positives<\/dt><dd>0/);
  assert.match(html, /id="finding-volume"/);
  assert.ok(html.indexOf('id="finding-volume"') < html.indexOf('id="supporting-evidence"'));
});
