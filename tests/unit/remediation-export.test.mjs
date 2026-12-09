import assert from "node:assert/strict";
import test from "node:test";

import {
  BACKLOG_SCHEMA_VERSION,
  buildAllIssuesMarkdown,
  buildRemediationBacklog,
  renderIssueMarkdown,
  toDataUri
} from "../../scanner/remediation-export.mjs";

function group(overrides = {}) {
  return {
    id: "remediation-link-accessible-name",
    familyKey: "link-accessible-name",
    groupingVersion: "1.0.0",
    actionTitle: "Give links meaningful accessible names",
    priority: {
      level: "P0",
      label: "Potential task blocker",
      status: "provisional",
      modelVersion: "1.0.0",
      reasons: ["Native severity: Serious", "Semantic remediation group combines 2 native rules"]
    },
    userImpact: { description: "Screen-reader users may hear only “link”.", affectedGroups: [], evidenceStatus: "potential" },
    standards: {
      wcag: [{ criterion: "2.4.4", level: "A", relationship: "mapped" }],
      actRules: [{ id: "2779a5", url: "https://www.w3.org/WAI/standards-guidelines/act/rules/2779a5/" }]
    },
    responsibilities: {
      primary: ["content-author"],
      supporting: ["front-end-developer"],
      displayNames: ["Content Author", "Front-End Developer"]
    },
    scope: {
      distinctPageCount: 2,
      observationCount: 4,
      excludedPageCount: 0,
      excludedObservationCount: 0,
      excludedOnly: false,
      pageUrls: ["https://example.com/a", "https://example.com/b"],
      correlatedFindingCount: null
    },
    sharedFix: { status: "potential", candidates: ["A11Y-abc"] },
    remediation: {
      recommendation: "Give each link a visible or programmatic name that describes its destination.",
      verificationSteps: ["Check link names with a screen reader.", "Re-run the rule."]
    },
    members: [
      {
        engine: "axe",
        rule: "link-name",
        displayRuleId: "link-name",
        priority: { level: "P0", label: "Potential task blocker" },
        scope: { distinctPageCount: 2, observationCount: 2 },
        ruleAnchor: "rule-axe-link-name",
        evidenceRefs: ["#rule-axe-link-name"]
      },
      {
        engine: "alfa",
        rule: "https://alfa.siteimprove.com/rules/sia-r11",
        displayRuleId: "SIA-R11",
        priority: { level: "P0", label: "Potential task blocker" },
        scope: { distinctPageCount: 1, observationCount: 2 },
        ruleAnchor: "rule-alfa-sia-r11",
        evidenceRefs: ["#rule-alfa-sia-r11"]
      }
    ],
    evidenceRefs: ["#rule-axe-link-name", "#rule-alfa-sia-r11"],
    examples: [
      {
        url: "https://example.com/a",
        message: "Link has no accessible name",
        xpath: "/html/body/main/a",
        html: "<a href=\"/next\"></a>"
      }
    ],
    ...overrides
  };
}

const reportMeta = {
  issueNumber: 461,
  issueUrl: "https://github.com/mgifford/open-scans/issues/461",
  scanTitle: "MDH",
  scannedAt: "2026-12-07T17:54:56.766Z",
  targetLabel: "MDH",
  reportPath: ""
};

test("issue Markdown has actionable sections and evidence", () => {
  const markdown = renderIssueMarkdown(group(), reportMeta);
  assert.match(markdown, /## Accessibility problem/);
  assert.match(markdown, /Give links meaningful accessible names/);
  assert.match(markdown, /## User impact/);
  assert.match(markdown, /P0: Potential task blocker/);
  assert.match(markdown, /## Affected pages and components/);
  assert.match(markdown, /https:\/\/example\.com\/a/);
  assert.match(markdown, /## Applicable standard/);
  assert.match(markdown, /WCAG 2\.2 SC 2\.4\.4 \(Level A\)/);
  assert.match(markdown, /## Native evidence/);
  assert.match(markdown, /axe: link-name/);
  assert.match(markdown, /ALFA: SIA-R11/);
  assert.match(markdown, /## Recommended remediation/);
  assert.match(markdown, /## Acceptance criteria/);
  assert.match(markdown, /- \[ \] Check link names with a screen reader\./);
  assert.match(markdown, /## Evidence/);
  assert.match(markdown, /#remediation-link-accessible-name/);
  assert.match(markdown, /automated finding; human verification pending/);
  assert.match(markdown, /#rule-axe-link-name/);
});

test("scanned HTML and messages stay inside indented code blocks", () => {
  const markdown = renderIssueMarkdown(group({
    examples: [{ url: "https://example.com/a", message: "<script>alert(1)</script>", xpath: "//a", html: "<img onerror=alert(1)>" }]
  }), reportMeta);
  const lines = markdown.split("\n");
  assert.ok(lines.includes("    <script>alert(1)</script>"));
  assert.ok(lines.includes("    <img onerror=alert(1)>"));
  assert.ok(!lines.includes("<script>alert(1)</script>"));
});

test("backlog JSON is versioned, stable and does not claim verification", () => {
  const backlog = buildRemediationBacklog([group()], reportMeta, { generatedAt: "2026-12-08T00:00:00.000Z" });
  assert.equal(backlog.schemaVersion, BACKLOG_SCHEMA_VERSION);
  assert.equal(backlog.generatedAt, "2026-12-08T00:00:00.000Z");
  assert.equal(backlog.priorityModelVersion, "1.0.0");
  assert.equal(backlog.groupingVersion, "1.0.0");
  assert.equal(backlog.report.issueNumber, 461);
  assert.equal(backlog.groups.length, 1);
  assert.equal(backlog.groups[0].id, "remediation-link-accessible-name");
  assert.equal(backlog.groups[0].members.length, 2);
  assert.equal(backlog.groups[0].scope.distinctPageCount, 2);
});

test("all issues bundle separates groups and data URIs encode content", () => {
  const combined = buildAllIssuesMarkdown([group(), group({ id: "remediation-image-text-alternative", familyKey: "image-text-alternative", actionTitle: "Give images appropriate text alternatives" })], reportMeta);
  assert.ok(combined.includes("---"));
  assert.match(combined, /Give links meaningful accessible names/);
  assert.match(combined, /Give images appropriate text alternatives/);
  const uri = toDataUri("a b & c", "text/markdown");
  assert.match(uri, /^data:text\/markdown;charset=utf-8,/);
  assert.match(uri, /a%20b%20%26%20c/);
});

test("repair guidance is preserved in Markdown and the JSON backlog", () => {
  const guided = group({
    repairGuidance: {
      schemaVersion: "open-scans-repair-guidance/1",
      status: "matched",
      technologyLabel: "SharePoint",
      canonicalReference: {
        patternId: "dialogs",
        patternTitle: "Dialogs and modal overlays",
        barrierId: "dialog-unnamed",
        barrierTitle: "The dialog has no accessible name",
        source: "ACCESSIBILITY.md",
        sourceCommit: "f2371e5d2d2084dc9c737a59938aa65dd039debb",
        catalogueVersion: "1.0",
        licence: "MIT"
      },
      canonicalRequirements: {
        wcag: [{ id: "4.1.2", relationship: "primary", note: "Dialog name" }],
        techniques: [],
        note: "Canonical pattern requirements are repair context. They do not change the native rule mapping or establish conformance."
      },
      technologyContext: {
        technology: "SharePoint",
        identityStatus: "detected",
        versionStatus: "unknown",
        componentOwnershipStatus: "unknown"
      },
      repairReferences: [
        {
          title: "Repair the dialog component already used by the project",
          applicability: "potential",
          strategy: "existing-project-component",
          summary: "Inspect the shared component.",
          applicabilityReason: "Component ownership is unknown.",
          guidance: ["Locate the shared dialog component."],
          limitations: ["Ownership is not verified."]
        }
      ],
      verificationPlan: {
        status: "planned",
        executed: false,
        automated: [{ engine: "axe-core", ruleId: "aria-dialog-name" }],
        behavioral: ["Open the dialog and inspect its name."],
        manual: ["Confirm the name is meaningful."],
        assistiveTechnology: ["Confirm the announcement includes the dialog name."]
      },
      missingContext: ["component-source"],
      limitations: ["Rendered markup does not establish source ownership."]
    }
  });
  const markdown = renderIssueMarkdown(guided, reportMeta);
  assert.match(markdown, /## Repair guidance/);
  assert.match(markdown, /Canonical pattern requirements:/);
  assert.match(markdown, /Dialogs and modal overlays/);
  assert.match(markdown, /SharePoint/);
  assert.match(markdown, /Verification plan \(planned, not executed\)/);
  assert.match(markdown, /aria-dialog-name/);
  assert.match(markdown, /component-source/);

  const backlog = buildRemediationBacklog([guided], reportMeta, { generatedAt: "2026-12-08T00:00:00.000Z" });
  assert.equal(backlog.groups[0].repairGuidance.status, "matched");
  assert.equal(backlog.groups[0].repairGuidance.canonicalReference.patternId, "dialogs");
  assert.equal(backlog.groups[0].repairGuidance.verificationPlan.executed, false);
});
