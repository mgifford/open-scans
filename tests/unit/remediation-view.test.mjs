import test from "node:test";
import assert from "node:assert/strict";

import {
  renderOverviewHeader,
  renderPriorityFixes,
  renderSharedFixes,
  renderBeyondAa,
  renderManualPriorities,
  renderRemediationBacklog
} from "../../scanner/remediation-view.mjs";

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function group(overrides = {}) {
  return {
    id: "finding-axe-color-contrast",
    ruleAnchor: "rule-axe-color-contrast",
    displayRuleId: "color-contrast",
    rule: "color-contrast",
    actionTitle: "Improve insufficient text contrast",
    technicalTitle: "Ensures contrast meets WCAG 2 AA",
    impactWeight: 1,
    priority: {
      level: "P1",
      label: "Significant barrier",
      status: "provisional",
      modelVersion: "1.0.0",
      reasons: ["Native severity: Serious", "WCAG mapping: Level AA"],
      humanVerified: false
    },
    userImpact: { description: "People with low vision may be unable to read the text.", affectedGroups: [], evidenceStatus: "potential" },
    standards: { wcag: [{ criterion: "1.4.3", level: "AA", relationship: "mapped" }], actRules: [] },
    responsibilities: { primary: ["visual-designer"], supporting: [], displayNames: ["Visual Designer"] },
    scope: { distinctPageCount: 3, observationCount: 12, excludedPageCount: 0, excludedObservationCount: 0, excludedOnly: false, correlatedFindingCount: null },
    sharedFix: { status: "potential", candidates: ["A11Y-aaaa"] },
    remediation: { recommendation: "Increase contrast.", verificationSteps: [], source: "generic-rule-guidance" },
    evidenceRefs: ["#rule-axe-color-contrast"],
    examples: [],
    ...overrides
  };
}

test("overview header states the site, target, limitations and real counts", () => {
  const html = renderOverviewHeader({
    scanTitle: "Test Site",
    siteUrl: "https://example.com/",
    issueUrl: "https://github.com/example/repo/issues/42",
    issueNumber: 42,
    isoDate: "2026-03-10",
    formattedDate: "March 10, 2026",
    targetLabel: "WCAG 2.2 AA target",
    reliablePages: 7,
    acceptedPages: 10,
    notReliablePages: 3,
    priorityP0: 2,
    priorityP1: 4,
    sharedFixCount: 3,
    changesSummary: "No comparable previous scan was available.",
    reliabilityNoteHtml: '<p class="reliability-note">3 challenge pages excluded.</p>',
    navEntries: [["#priority-fixes", "Priority fixes"], ["#issues", "All findings"]],
    scanContextHtml: "<span>Desktop</span>",
    modeSummaryHtml: "",
    themePreferenceHtml: "<div class=\"theme-preference\"><label for=\"theme-select\">Theme</label></div>"
  }, esc);

  assert.match(html, /<h1>Accessibility findings: Test Site<\/h1>/);
  assert.match(html, /WCAG 2\.2 AA target/);
  assert.match(html, /7 of 10/);
  assert.match(html, /3 challenge pages excluded/);
  assert.match(html, /Automated findings alone cannot establish accessibility or WCAG conformance/);
  assert.match(html, /href="#priority-fixes"/);
});

test("priority fixes are action-oriented, provisional and link to evidence", () => {
  const html = renderPriorityFixes([group()], { totalCount: 9, limit: 5 }, esc);
  assert.match(html, /Start here: priority fixes/);
  assert.match(html, /Improve insufficient text contrast/);
  assert.match(html, /P1/);
  assert.match(html, /Significant barrier/);
  assert.match(html, /Provisional/);
  assert.match(html, /WCAG 2\.2 1\.4\.3 \(AA\)/);
  assert.match(html, /href="#rule-axe-color-contrast"/);
  assert.match(html, /See all 9 actionable remediation groups/);
  assert.doesNotMatch(html, /score|compliance percentage/i);
});

test("priority fixes explain the absence of reliable findings instead of implying accessibility", () => {
  const html = renderPriorityFixes([], { totalCount: 0, limit: 5 }, esc);
  assert.match(html, /No reliable automated findings were available/);
  assert.match(html, /not evidence that the site is accessible/);
});

test("priority fixes escape scanned text", () => {
  const html = renderPriorityFixes([group({
    actionTitle: '<img src=x onerror=alert(1)>',
    technicalTitle: '"><script>alert(1)</script>'
  })], { totalCount: 1, limit: 5 }, esc);
  assert.ok(html.includes("&lt;img src=x onerror=alert(1)&gt;"));
  assert.ok(!html.includes("<img src=x"));
  assert.ok(!html.includes("<script>alert(1)</script>"));
});

test("shared fixes are explicitly hypotheses and use distinct page counts", () => {
  const html = renderSharedFixes([group()], { limit: 5, hasPatternInventory: true }, esc);
  assert.match(html, /Fix once, improve many pages/);
  assert.match(html, /Investigate Improve insufficient text contrast across 3 pages/);
  assert.match(html, /not verified/);
  assert.match(html, /Potential shared component problem/);
  assert.match(html, /#section-patterns/);
});

test("beyond AA distinguishes AAA improvement from AA failure", () => {
  const html = renderBeyondAa([group({
    priority: { level: "P1", label: "Significant barrier", status: "provisional", modelVersion: "1.0.0", reasons: [], humanVerified: false },
    standards: { wcag: [{ criterion: "2.5.5", level: "AAA", relationship: "mapped" }], actRules: [] },
    actionTitle: "Increase interactive target sizes"
  })], { limit: 5 }, esc);
  assert.match(html, /Beyond WCAG 2\.2 AA/);
  assert.match(html, /not AA conformance failures/);
  assert.match(html, /WCAG 2\.2 2\.5\.5 \(AAA\)/);
});

test("manual priorities render a captioned table with procedure links", () => {
  const html = renderManualPriorities([{
    label: "Form controls",
    rules: ["SIA-R8", "aria-input-field-name"],
    pages: 4,
    recommendation: "Accessible names",
    anchor: "#procedure-manual-form-labels-heading"
  }], esc);
  assert.match(html, /What should I test manually next\?/);
  assert.match(html, /<caption>Manual testing priorities/);
  assert.match(html, /Form controls/);
  assert.match(html, /4 pages/);
  assert.match(html, /href="#procedure-manual-form-labels-heading"/);
});

test("priority fixes expose native members and the semantic-group caveat", () => {
  const merged = group({
    engines: ["axe", "alfa"],
    evidenceRelationship: "semantic-grouping-across-engines",
    members: [
      {
        engine: "axe",
        rule: "color-contrast",
        displayRuleId: "color-contrast",
        actionTitle: "Improve insufficient text contrast",
        technicalTitle: "axe contrast",
        priority: { level: "P1", label: "Significant barrier" },
        scope: { distinctPageCount: 3, observationCount: 12 },
        ruleAnchor: "rule-axe-color-contrast",
        evidenceRefs: ["#rule-axe-color-contrast"]
      },
      {
        engine: "alfa",
        rule: "https://alfa.siteimprove.com/rules/sia-r69",
        displayRuleId: "SIA-R69",
        actionTitle: "Improve insufficient text contrast",
        technicalTitle: "ALFA contrast",
        priority: { level: "P1", label: "Significant barrier" },
        scope: { distinctPageCount: 2, observationCount: 8 },
        ruleAnchor: "rule-alfa-sia-r69",
        evidenceRefs: ["#rule-alfa-sia-r69"]
      }
    ]
  });
  const html = renderPriorityFixes([merged], { totalCount: 1, limit: 5 }, esc);
  assert.match(html, /Reported by axe, ALFA/);
  assert.match(html, /Supporting native rules \(2\)/);
  assert.match(html, /not a verified equivalent defect/);
  assert.match(html, /#rule-axe-color-contrast/);
  assert.match(html, /#rule-alfa-sia-r69/);
});


test("remediation backlog exposes filters, stable anchors and export controls", () => {
  const backlogGroup = group({
    id: "remediation-link-accessible-name",
    familyKey: "link-accessible-name",
    actionTitle: "Give links meaningful accessible names",
    scope: {
      distinctPageCount: 2,
      observationCount: 4,
      excludedPageCount: 0,
      excludedObservationCount: 0,
      excludedOnly: false,
      pageUrls: ["https://example.com/a", "https://example.com/b"],
      correlatedFindingCount: null
    },
    members: [
      {
        engine: "axe",
        rule: "link-name",
        displayRuleId: "link-name",
        priority: { level: "P1", label: "Significant barrier" },
        scope: { distinctPageCount: 2, observationCount: 2 },
        ruleAnchor: "rule-axe-link-name"
      }
    ]
  });
  const html = renderRemediationBacklog([backlogGroup], {
    reportMeta: { issueNumber: 461, issueUrl: "https://github.com/example/repo/issues/461" },
    downloads: { jsonUri: "data:application/json;charset=utf-8,%7B%7D" }
  }, esc);
  assert.match(html, /id="remediation-backlog"/);
  assert.match(html, /id="remediation-filters"/);
  assert.match(html, /aria-label="Filter the remediation backlog"/);
  assert.match(html, /id="filter-responsibility"/);
  assert.match(html, /id="filter-priority"/);
  assert.match(html, /id="filter-wcag-level"/);
  assert.match(html, /id="filter-shared"/);
  assert.match(html, /id="filter-page"/);
  assert.match(html, /id="remediation-link-accessible-name"/);
  assert.match(html, /data-priority="P1"/);
  assert.match(html, /data-roles="Visual Designer"/);
  assert.match(html, /data-wcag="AA"/);
  assert.match(html, /data-pages="https:\/\/example\.com\/a\|https:\/\/example\.com\/b"/);
  assert.match(html, /Download remediation backlog \(JSON\)/);
  assert.match(html, /Download all issues \(Markdown\)/);
  assert.match(html, /id="issue-md-remediation-link-accessible-name"/);
  assert.match(html, /data-copy-target="issue-md-remediation-link-accessible-name"/);
  assert.match(html, /download="open-scans-remediation-link-accessible-name\.md"/);
  assert.match(html, /Give links meaningful accessible names/);
});
