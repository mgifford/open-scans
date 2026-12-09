import test from "node:test";
import assert from "node:assert/strict";

import {
  PRIORITY_MODEL_VERSION,
  REMEDIATION_GROUPING_VERSION,
  buildRemediationGroups,
  classifyPriority,
  getActionTitle,
  getDistinctPageCount,
  selectBeyondAaGroups,
  selectPriorityGroups,
  selectSharedFixGroups,
  summarizeRemediationGroups
} from "../../scanner/remediation-priority.mjs";

function failure(overrides = {}) {
  return {
    rule: "color-contrast",
    engine: "axe",
    totalOccurrences: 5,
    pages: new Map([["https://example.com/a", 3], ["https://example.com/b", 2]]),
    metadata: {
      severity: "Serious",
      roles: ["Visual Designer"],
      blocking: false,
      description: "Ensures the contrast between foreground and background colors meets WCAG 2 AA contrast ratio thresholds",
      wcagCriteria: ["1.4.3"],
      conformanceLevel: "AA"
    },
    wcag: { scs: ["1.4.3"], level: "AA" },
    examples: [
      { url: "https://example.com/a", message: "low contrast", patternId: "A11Y-aaaa" },
      { url: "https://example.com/b", message: "low contrast", patternId: "A11Y-bbbb" }
    ],
    ...overrides
  };
}

test("action titles replace engine rule identifiers with remediation language", () => {
  assert.equal(getActionTitle(failure()), "Improve insufficient text contrast");
  assert.equal(
    getActionTitle(failure({
      engine: "alfa",
      rule: "https://alfa.siteimprove.com/rules/sia-r2",
      metadata: { severity: "Critical", roles: ["Content Author"], blocking: true, description: "" }
    })),
    "Give images appropriate text alternatives"
  );
});

test("priority is separate from native severity and is explainable", () => {
  const criticalAa = classifyPriority(failure({
    metadata: { ...failure().metadata, severity: "Critical", blocking: false }
  }));
  assert.equal(criticalAa.level, "P0");
  assert.equal(criticalAa.status, "provisional");
  assert.equal(criticalAa.modelVersion, PRIORITY_MODEL_VERSION);
  assert.equal(criticalAa.humanVerified, false);
  assert.ok(criticalAa.reasons.some((reason) => reason.includes("Native severity: Critical")));
  assert.ok(criticalAa.reasons.some((reason) => reason.includes("WCAG mapping: Level AA")));
});

test("blocking AAA is a significant improvement, not an AA failure", () => {
  const priority = classifyPriority(failure({
    rule: "SIA-R111",
    engine: "alfa",
    wcag: { scs: ["2.5.5"], level: "AAA" },
    metadata: { ...failure().metadata, severity: "Serious", blocking: true }
  }));
  assert.equal(priority.level, "P1");
  assert.ok(priority.reasons.some((reason) => reason.includes("not an AA conformance failure")));
});

test("AAA and best-practice are additional improvements", () => {
  const aaa = classifyPriority(failure({
    wcag: { scs: ["1.4.6"], level: "AAA" },
    metadata: { ...failure().metadata, severity: "Moderate", blocking: false }
  }));
  assert.equal(aaa.level, "P3");
  const bestPractice = classifyPriority(failure({
    rule: "region",
    wcag: { scs: [], level: "best-practice" },
    metadata: { ...failure().metadata, severity: "Moderate", blocking: false }
  }));
  assert.equal(bestPractice.level, "P3");
});

test("unknown WCAG mapping stays provisional P2, not a verified failure", () => {
  const priority = classifyPriority(failure({
    rule: "aria-dialog-name",
    wcag: { scs: [], level: null },
    metadata: { ...failure().metadata, severity: "Moderate", blocking: false, conformanceLevel: null, wcagCriteria: [] }
  }));
  assert.equal(priority.level, "P2");
  assert.ok(priority.reasons.some((reason) => reason.includes("No verified WCAG conformance level")));
});

test("distinct page counts support Map, object, examples and unknown", () => {
  assert.equal(getDistinctPageCount(failure()), 2);
  assert.equal(getDistinctPageCount(failure({ pages: { "https://example.com/a": 1 } })), 1);
  assert.equal(getDistinctPageCount(failure({ pages: new Map(), examples: [{ url: "https://example.com/c" }] })), 1);
  assert.equal(getDistinctPageCount(failure({ pages: new Map(), examples: [] })), null);
});

test("excluded unreliable pages do not count as affected pages", () => {
  const groups = buildRemediationGroups([failure()], {
    excludedPageUrls: new Set(["https://example.com/b"])
  });
  assert.equal(groups[0].scope.distinctPageCount, 1);
  assert.equal(groups[0].scope.excludedPageCount, 1);
  assert.equal(groups[0].scope.excludedObservationCount, 2);
  assert.equal(groups[0].scope.excludedOnly, false);
  assert.equal(groups[0].examples.length, 1);
});

test("groups found only on unreliable pages are not actionable priorities", () => {
  const onlyChallenge = failure({
    rule: "image-alt",
    wcag: { scs: ["1.1.1"], level: "A" },
    metadata: { ...failure().metadata, severity: "Critical", blocking: true, wcagCriteria: ["1.1.1"], conformanceLevel: "A" },
    pages: new Map([["https://example.com/challenge", 4]]),
    examples: [{ url: "https://example.com/challenge", message: "challenge" }]
  });
  const groups = buildRemediationGroups([onlyChallenge, failure()], {
    excludedPageUrls: new Set(["https://example.com/challenge"])
  });
  assert.equal(groups[0].scope.excludedOnly, true);
  assert.deepEqual(selectPriorityGroups(groups, 5).map((group) => group.displayRuleId), ["color-contrast"]);
  assert.deepEqual(selectSharedFixGroups(groups, 5).map((group) => group.displayRuleId), ["color-contrast"]);
});

test("shared fix status is a hypothesis based on distinct pages", () => {
  const [group] = buildRemediationGroups([failure()]);
  assert.equal(group.sharedFix.status, "potential");
  assert.ok(group.sharedFix.candidates.length > 0);

  const single = buildRemediationGroups([failure({ pages: new Map([["https://example.com/a", 5]]), examples: [] })])[0];
  assert.equal(single.sharedFix.status, "unknown");
});

test("priority selection puts interactive controls before high-volume presentation findings", () => {
  const form = failure({
    rule: "aria-input-field-name",
    engine: "axe",
    totalOccurrences: 1,
    pages: new Map([["https://example.com/form", 1]]),
    metadata: { ...failure().metadata, severity: "Serious", blocking: true, wcagCriteria: ["4.1.2"], conformanceLevel: "A" },
    wcag: { scs: ["4.1.2"], level: "A" },
    examples: [{ url: "https://example.com/form", message: "missing name" }]
  });
  const contrast = failure({ totalOccurrences: 600 });
  const groups = buildRemediationGroups([contrast, form]);
  assert.deepEqual(selectPriorityGroups(groups, 2).map((group) => group.displayRuleId), ["aria-input-field-name", "color-contrast"]);
});

test("beyond-AA selection keeps AAA and best-practice groups", () => {
  const groups = buildRemediationGroups([
    failure({ wcag: { scs: ["1.4.6"], level: "AAA" }, metadata: { ...failure().metadata, severity: "Moderate" } }),
    failure({ rule: "region", wcag: { scs: [], level: "best-practice" }, metadata: { ...failure().metadata, severity: "Moderate" } })
  ]);
  assert.equal(selectBeyondAaGroups(groups, 5).length, 2);
});

test("summary counts are deterministic", () => {
  const groups = buildRemediationGroups([failure(), failure({ rule: "image-alt", wcag: { scs: ["1.1.1"], level: "A" }, metadata: { ...failure().metadata, severity: "Critical", blocking: true } })]);
  assert.deepEqual(summarizeRemediationGroups(groups), { P0: 1, P1: 1, P2: 0, P3: 0 });
});

test("related axe and ALFA rules merge into one semantic remediation group", () => {
  const axeLink = failure({
    rule: "link-name",
    engine: "axe",
    totalOccurrences: 10,
    pages: new Map([["https://example.com/a", 6], ["https://example.com/b", 4]]),
    metadata: { ...failure().metadata, severity: "Serious", blocking: true, wcagCriteria: ["2.4.4", "4.1.2"], conformanceLevel: "A" },
    wcag: { scs: ["2.4.4", "4.1.2"], level: "A" },
    examples: [
      { url: "https://example.com/a", message: "empty link", patternId: "A11Y-aaa" },
      { url: "https://example.com/b", message: "empty link", patternId: "A11Y-bbb" }
    ]
  });
  const alfaLink = failure({
    rule: "https://alfa.siteimprove.com/rules/sia-r11",
    engine: "alfa",
    totalOccurrences: 8,
    pages: new Map([["https://example.com/b", 3], ["https://example.com/c", 5]]),
    metadata: { ...failure().metadata, severity: "Serious", blocking: true, wcagCriteria: ["2.4.4"], conformanceLevel: "A" },
    wcag: { scs: ["2.4.4"], level: "A" },
    examples: [
      { url: "https://example.com/b", message: "link needs name", patternId: "A11Y-ccc" },
      { url: "https://example.com/c", message: "link needs name", patternId: "A11Y-ddd" }
    ]
  });

  const groups = buildRemediationGroups([axeLink, alfaLink]);
  assert.equal(groups.length, 1);
  const [group] = groups;
  assert.equal(group.familyKey, "link-accessible-name");
  assert.equal(group.groupingVersion, REMEDIATION_GROUPING_VERSION);
  assert.equal(group.actionTitle, "Give links meaningful accessible names");
  assert.equal(group.members.length, 2);
  assert.deepEqual(group.engines.sort(), ["alfa", "axe"]);
  assert.equal(group.evidenceRelationship, "semantic-grouping-across-engines");
  assert.equal(group.scope.distinctPageCount, 3, "distinct pages must be a union, not a sum");
  assert.equal(group.scope.observationCount, 18, "native observations remain visible");
  assert.equal(group.sharedFix.status, "potential");
  assert.ok(group.members.every((member) => member.ruleAnchor.startsWith("rule-")));
});

test("same-engine related rules merge but unrelated rules do not", () => {
  const attr = failure({
    rule: "aria-valid-attr",
    totalOccurrences: 2,
    pages: new Map([["https://example.com/a", 2]]),
    examples: [{ url: "https://example.com/a", message: "invalid attr" }]
  });
  const allowed = failure({
    rule: "aria-allowed-attr",
    totalOccurrences: 1,
    pages: new Map([["https://example.com/a", 1]]),
    examples: [{ url: "https://example.com/a", message: "not allowed" }]
  });
  const heading = failure({
    rule: "heading-order",
    totalOccurrences: 1,
    pages: new Map([["https://example.com/a", 1]]),
    examples: [{ url: "https://example.com/a", message: "heading order" }]
  });

  const groups = buildRemediationGroups([attr, allowed, heading]);
  const attrGroup = groups.find((group) => group.familyKey === "aria-attribute-validity");
  assert.ok(attrGroup);
  assert.equal(attrGroup.members.length, 2);
  assert.equal(attrGroup.evidenceRelationship, "semantic-grouping");
  assert.ok(groups.some((group) => group.familyKey === "heading-structure"));
});
