/**
 * Explainable, provisional remediation priority model (Phase 1).
 *
 * Native engine severity answers "how serious is this rule?"; remediation
 * priority answers "what should a team look at first?". They are related but
 * not interchangeable. This module keeps the native severity as evidence and
 * derives a separate priority with visible reasons.
 *
 * The model is deliberately rule-based, deterministic and versioned. It does
 * not claim to know the business criticality of a service, and it never
 * upgrades an automated observation to a verified defect.
 */

import { formatAlfaRule } from "./alfa-rule-metadata.mjs";
import { getEqualAccessRuleName } from "./equalaccess-rule-metadata.mjs";
import { getDisabilitiesFromScs, getFpsData } from "./rule-metadata.mjs";
import { getActRuleIds } from "./act-mapping.mjs";
import { slugify } from "./slug.mjs";

export const PRIORITY_MODEL_VERSION = "1.0.0";

export const PRIORITY_LABELS = Object.freeze({
  P0: "Potential task blocker",
  P1: "Significant barrier",
  P2: "Planned remediation",
  P3: "Additional improvement"
});

const PRIORITY_ORDER = { P0: 0, P1: 1, P2: 2, P3: 3 };
const AA_LEVELS = new Set(["A", "AA"]);
const ADVISORY_LEVELS = new Set(["AAA", "best-practice"]);

const ACTION_TITLES = Object.freeze({
  "image-alt": "Provide appropriate image alternatives",
  "image-redundant-alt": "Avoid redundant image alternatives",
  "link-name": "Give links meaningful accessible names",
  "link-in-text-block": "Make links distinguishable without colour",
  "select-name": "Give dropdown controls accessible names",
  "aria-input-field-name": "Give interactive controls accessible names",
  "aria-valid-attr": "Correct invalid ARIA attribute values",
  "aria-valid-attr-value": "Correct invalid ARIA attribute values",
  "aria-prohibited-attr": "Remove ARIA attributes that are not allowed",
  "aria-allowed-attr": "Correct ARIA attributes used on the element",
  "aria-required-attr": "Add required ARIA attributes",
  "aria-required-parent": "Correct ARIA parent/child relationships",
  "aria-required-children": "Correct ARIA parent/child relationships",
  "aria-dialog-name": "Give dialogs accessible names",
  "label": "Give form controls visible labels",
  "label-title-only": "Give form controls visible labels",
  "label-content-name-mismatch": "Keep visible labels consistent with accessible names",
  "color-contrast": "Improve insufficient text contrast",
  "empty-heading": "Remove empty headings or add meaningful text",
  "heading-order": "Use a logical heading order",
  "page-has-heading-one": "Add a descriptive level-one heading",
  "meta-refresh": "Remove or replace timed meta refresh",
  "frame-title": "Give frames descriptive titles",
  "tabindex": "Avoid positive tabindex values",
  "list": "Mark up lists correctly",
  "region": "Place page content inside landmarks",
  "landmark-one-main": "Provide one main landmark",
  "landmark-unique": "Make landmarks uniquely identifiable",
  "landmark-banner-is-top-level": "Keep the banner landmark at the top level",
  "landmark-no-duplicate-banner": "Use one banner landmark",
  "SIA-R2": "Give images appropriate text alternatives",
  "SIA-R8": "Give form fields accessible names",
  "SIA-R11": "Give links meaningful accessible names",
  "SIA-R13": "Give frames descriptive titles",
  "SIA-R18": "Remove ARIA attributes that are not allowed",
  "SIA-R20": "Correct invalid ARIA attribute values",
  "SIA-R42": "Correct ARIA parent/child relationships",
  "SIA-R53": "Use a logical heading order",
  "SIA-R56": "Make landmarks uniquely identifiable",
  "SIA-R57": "Provide a main landmark for page content",
  "SIA-R61": "Start the page with a level-one heading",
  "SIA-R62": "Make links distinguishable without colour",
  "SIA-R64": "Give headings meaningful text",
  "SIA-R66": "Improve text contrast beyond AA",
  "SIA-R68": "Correct ARIA required child roles",
  "SIA-R69": "Improve insufficient text contrast",
  "SIA-R70": "Remove deprecated attributes",
  "SIA-R73": "Mark up lists correctly",
  "SIA-R78": "Give headings meaningful text",
  "SIA-R87": "Provide a skip link",
  "SIA-R111": "Increase interactive target sizes",
  "SIA-R113": "Give interactive controls accessible names"
});

const USER_IMPACT = Object.freeze({
  "image-alt": "People who cannot see images may miss information conveyed only by the image.",
  "link-name": "Screen-reader users may hear only “link” and not know its destination.",
  "select-name": "Screen-reader users may not know what a dropdown control is for.",
  "aria-input-field-name": "Screen-reader users may not know the purpose of the control.",
  "label": "Screen-reader users may not know what a form field expects.",
  "label-title-only": "Screen-reader users may not get a visible, persistent label for the field.",
  "color-contrast": "People with low vision may be unable to read the text.",
  "aria-valid-attr": "Assistive technology may expose the wrong role, state or property.",
  "aria-valid-attr-value": "Assistive technology may expose the wrong role, state or property.",
  "aria-prohibited-attr": "Assistive technology may expose the wrong role, state or property.",
  "aria-required-parent": "Assistive technology may not announce the intended relationship.",
  "aria-required-children": "Assistive technology may not announce the intended relationship.",
  "frame-title": "Screen-reader users may not be able to tell frames apart.",
  "heading-order": "Screen-reader and keyboard users may find the page outline confusing.",
  "empty-heading": "Screen-reader users may encounter an unhelpful empty heading.",
  "page-has-heading-one": "Screen-reader users may lack a clear top-level page heading.",
  "meta-refresh": "Users may be moved or interrupted without control.",
  "tabindex": "Keyboard users may encounter an unexpected focus order.",
  "list": "Screen-reader users may not hear the content as a list.",
  "landmark-one-main": "Screen-reader users may lack a reliable main-content landmark.",
  "landmark-unique": "Screen-reader users may not be able to distinguish landmarks.",
  "region": "Screen-reader users may not find all page content through landmarks.",
  "SIA-R2": "People who cannot see images may miss information conveyed only by the image.",
  "SIA-R8": "Screen-reader users may not know what a form field expects.",
  "SIA-R11": "Screen-reader users may hear only “link” and not know its destination.",
  "SIA-R18": "Assistive technology may expose the wrong role, state or property.",
  "SIA-R20": "Assistive technology may expose the wrong role, state or property.",
  "SIA-R42": "Assistive technology may not announce the intended relationship.",
  "SIA-R53": "Screen-reader and keyboard users may find the page outline confusing.",
  "SIA-R64": "Screen-reader users may encounter an unhelpful heading.",
  "SIA-R66": "People with low vision may find enhanced contrast easier to read.",
  "SIA-R69": "People with low vision may be unable to read the text.",
  "SIA-R111": "People with motor or touch difficulties may find controls hard to activate."
});

const GUIDANCE = Object.freeze({
  "image-alt": {
    recommendation: "Provide an alt attribute that conveys the image's purpose, or use alt=\"\" when the image is purely decorative.",
    verificationSteps: [
      "Inspect the accessible name of a representative image.",
      "Check that the alternative conveys the same information as the image.",
      "Re-run the image alternative rule."
    ]
  },
  "link-name": {
    recommendation: "Give each link an accessible name that makes sense out of context; avoid “click here” and bare icons.",
    verificationSteps: [
      "Inspect the link's accessible name in the browser accessibility tree.",
      "Navigate the page with a screen reader's link list.",
      "Re-run the link name rule."
    ]
  },
  "aria-input-field-name": {
    recommendation: "Give the control an accessible name with a visible label, aria-label or aria-labelledby, and keep the role and state accurate.",
    verificationSteps: [
      "Inspect the control's role, name, state and value.",
      "Operate it with the keyboard and a screen reader.",
      "Re-run the control name rule."
    ]
  },
  "color-contrast": {
    recommendation: "Increase the contrast between the text and its background, including hover, focus, disabled and dark-mode states.",
    verificationSteps: [
      "Measure the contrast of a representative text/background pair.",
      "Check the same component in every theme and state.",
      "Re-run the contrast rule."
    ]
  },
  "aria-valid-attr": {
    recommendation: "Remove or correct ARIA attributes that are not valid for the element and its role.",
    verificationSteps: [
      "Inspect the element's computed role and exposed properties.",
      "Check the same pattern on every affected page.",
      "Re-run the ARIA attribute rule."
    ]
  },
  "aria-prohibited-attr": {
    recommendation: "Remove ARIA attributes that are prohibited on the element's role; use native semantics where possible.",
    verificationSteps: [
      "Inspect the element's computed role and exposed properties.",
      "Check whether native HTML already provides the semantics.",
      "Re-run the ARIA attribute rule."
    ]
  },
  "aria-required-parent": {
    recommendation: "Place the element inside the role its ARIA relationship requires, or use a native HTML pattern that provides the relationship.",
    verificationSteps: [
      "Inspect the element's computed role and its parent roles.",
      "Check the same component on every affected page.",
      "Re-run the ARIA relationship rule."
    ]
  },
  "label": {
    recommendation: "Associate a visible label with each form control; do not rely on placeholder text alone.",
    verificationSteps: [
      "Inspect the control's accessible name and visible label.",
      "Complete the form with a screen reader.",
      "Re-run the form label rule."
    ]
  },
  "heading-order": {
    recommendation: "Use heading levels to describe the page structure; avoid skipping levels or choosing them for visual size.",
    verificationSteps: [
      "Review the heading outline in the accessibility tree.",
      "Check the same template on every affected page.",
      "Re-run the heading order rule."
    ]
  },
  "empty-heading": {
    recommendation: "Remove empty headings or give them meaningful text that describes the section.",
    verificationSteps: [
      "Review the heading outline and each heading's accessible name.",
      "Check the same template on every affected page.",
      "Re-run the heading rule."
    ]
  },
  "meta-refresh": {
    recommendation: "Remove timed meta refresh, or replace it with a user-controlled update that does not move focus unexpectedly.",
    verificationSteps: [
      "Confirm the page no longer refreshes without user action.",
      "Test the update with a screen reader and keyboard.",
      "Re-run the meta refresh rule."
    ]
  },
  "tabindex": {
    recommendation: "Remove positive tabindex values and rely on DOM order; use tabindex=\"0\" or \"-1\" only when the component pattern requires it.",
    verificationSteps: [
      "Tab through the page and confirm the focus order follows the visual and reading order.",
      "Test the component with a keyboard and screen reader.",
      "Re-run the tabindex rule."
    ]
  }
});

const DEFAULT_VERIFICATION = Object.freeze([
  "Locate a representative element and confirm the finding in context.",
  "Apply a fix that matches the implementation; this report cannot know your source code.",
  "Re-run the applicable automated check.",
  "Verify the result with keyboard and assistive-technology testing."
]);

const ROLE_IDS = Object.freeze({
  "Front-End Developer": "front-end-developer",
  "Content Author": "content-author",
  "UX Designer": "ux-designer",
  "Visual Designer": "visual-designer"
});

/**
 * A small, documented tie-breaker for interactive paths. It is not a claim
 * about the business importance of a service; it prevents high-volume
 * presentation findings from hiding a single control-name finding inside the
 * same priority level.
 */
const TASK_WEIGHTS = Object.freeze({
  "aria-input-field-name": 3,
  "select-name": 3,
  "input-button-name": 3,
  "button-name": 3,
  "label": 3,
  "label-title-only": 3,
  "SIA-R8": 3,
  "SIA-R13": 2,
  "link-name": 2,
  "link-in-text-block": 2,
  "SIA-R11": 2,
  "SIA-R62": 2,
  "SIA-R87": 2,
  "image-alt": 1,
  "SIA-R2": 1,
  "color-contrast": 1,
  "SIA-R69": 1,
  "SIA-R111": 1
});

function getTaskWeight(failure) {
  const displayRuleId = getDisplayRuleId(failure);
  return TASK_WEIGHTS[displayRuleId] ?? TASK_WEIGHTS[failure.rule] ?? 0;
}

function getDisplayRuleId(failure) {
  if (failure.engine === "alfa") return formatAlfaRule(failure.rule).id;
  if (failure.engine === "equalAccess") {
    return failure.ruleTitle || getEqualAccessRuleName(failure.rule) || failure.rule;
  }
  return failure.rule;
}

function getTechnicalTitle(failure, displayRuleId) {
  if (failure.engine === "alfa") {
    return formatAlfaRule(failure.rule).name || failure.ruleTitle || displayRuleId;
  }
  return failure.ruleTitle || failure.metadata?.description || displayRuleId;
}

function getWcag(failure) {
  const scs = failure.wcag?.scs ?? failure.metadata?.wcagCriteria ?? [];
  const level = failure.wcag?.level ?? failure.metadata?.conformanceLevel ?? null;
  return { scs: Array.isArray(scs) ? scs : [], level };
}

function pageEntries(failure) {
  const pages = failure.pages;
  if (pages instanceof Map) return [...pages.entries()];
  if (Array.isArray(pages)) return pages;
  if (pages && typeof pages === "object") return Object.entries(pages);
  return [];
}

/**
 * Distinct affected pages, or null when the report has no page-level evidence.
 * Returning null keeps "unknown" distinct from a real zero.
 */
export function getDistinctPageCount(failure, excludedPageUrls = new Set()) {
  const fromPages = pageEntries(failure)
    .map(([url]) => url)
    .filter((url) => url && !excludedPageUrls.has(url));
  if (fromPages.length > 0) return new Set(fromPages).size;
  const fromExamples = new Set(
    (failure.examples ?? [])
      .map((example) => example?.url)
      .filter((url) => url && !excludedPageUrls.has(url))
  );
  if (fromExamples.size > 0) return fromExamples.size;
  // If page-level evidence exists but every page is excluded, the remaining
  // count is known to be zero. If there is no page-level evidence at all, keep
  // it unknown instead of silently reporting zero.
  return pageEntries(failure).length > 0 ? 0 : null;
}

export function getPageUrls(failure, excludedPageUrls = new Set()) {
  const fromPages = pageEntries(failure).map(([url]) => url).filter((url) => url && !excludedPageUrls.has(url));
  if (fromPages.length > 0) return [...new Set(fromPages)];
  return [...new Set(
    (failure.examples ?? [])
      .map((example) => example?.url)
      .filter((url) => url && !excludedPageUrls.has(url))
  )];
}

export function getPatternIds(failure) {
  return [...new Set(
    (failure.examples ?? [])
      .flatMap((example) => [example?.patternId, example?.a11yPatternDisplayId])
      .filter(Boolean)
  )];
}

/**
 * @param {object} failure Consolidated failure
 * @returns {{
 *   level: "P0"|"P1"|"P2"|"P3",
 *   label: string,
 *   status: "provisional",
 *   modelVersion: string,
 *   reasons: string[],
 *   evidenceConfidence: "unknown",
 *   taskImpact: "potential"|"unknown",
 *   humanVerified: false
 * }}
 */
export function classifyPriority(failure, { excludedPageUrls = new Set() } = {}) {
  const { level: wcagLevel } = getWcag(failure);
  const severity = failure.metadata?.severity ?? null;
  const blocking = failure.metadata?.blocking === true;
  const pages = getDistinctPageCount(failure, excludedPageUrls);
  const reasons = [];
  let level;

  if (blocking && (severity === "Critical" || severity === "Serious")) {
    if (AA_LEVELS.has(wcagLevel)) {
      level = "P0";
      reasons.push("Native rule metadata marks this as potentially task-blocking");
    } else if (ADVISORY_LEVELS.has(wcagLevel)) {
      level = "P1";
      reasons.push("High-impact AAA or best-practice finding; not an AA conformance failure");
    } else {
      level = "P1";
      reasons.push("Native rule metadata marks this as potentially task-blocking; WCAG mapping is not verified");
    }
  } else if (severity === "Critical" && AA_LEVELS.has(wcagLevel)) {
    level = "P0";
  } else if (severity === "Serious" && AA_LEVELS.has(wcagLevel)) {
    level = "P1";
  } else if (AA_LEVELS.has(wcagLevel)) {
    level = "P2";
  } else if (ADVISORY_LEVELS.has(wcagLevel)) {
    level = "P3";
  } else {
    level = "P2";
    reasons.push("No verified WCAG conformance level; provisional");
  }

  reasons.unshift(`Native severity: ${severity ?? "unknown"}`);
  if (wcagLevel) {
    reasons.push(
      ADVISORY_LEVELS.has(wcagLevel)
        ? `WCAG mapping: ${wcagLevel === "best-practice" ? "best practice" : "Level AAA improvement"}`
        : `WCAG mapping: Level ${wcagLevel}`
    );
  } else {
    reasons.push("WCAG mapping: unknown");
  }
  if (pages !== null && pages > 1) reasons.push(`Observed on ${pages} distinct pages`);
  if (blocking) reasons.push("Native rule metadata marks this as potentially task-blocking");
  const taskWeight = getTaskWeight(failure);
  if (taskWeight >= 3) reasons.push("Rule directly affects an interactive control");
  else if (taskWeight === 2) reasons.push("Rule directly affects navigation or link purpose");

  return {
    level,
    label: PRIORITY_LABELS[level],
    status: "provisional",
    modelVersion: PRIORITY_MODEL_VERSION,
    reasons: [...new Set(reasons)],
    evidenceConfidence: "unknown",
    taskImpact: level === "P0" || level === "P1" ? "potential" : "unknown",
    humanVerified: false
  };
}

/**
 * @param {object} failure
 * @returns {string}
 */
export function getActionTitle(failure) {
  const displayRuleId = getDisplayRuleId(failure);
  const direct = ACTION_TITLES[displayRuleId] || ACTION_TITLES[failure.rule];
  if (direct) return direct;
  if (failure.engine === "alfa") {
    return formatAlfaRule(failure.rule).name || getTechnicalTitle(failure, displayRuleId);
  }
  return getTechnicalTitle(failure, displayRuleId);
}

export function getUserImpact(failure) {
  const displayRuleId = getDisplayRuleId(failure);
  const text = USER_IMPACT[displayRuleId] || USER_IMPACT[failure.rule];
  const { scs } = getWcag(failure);
  const disabilities = getDisabilitiesFromScs(scs);
  const affectedGroups = getFpsData(disabilities, scs)
    .map((item) => item.label)
    .filter(Boolean);

  return {
    description: text || (
      affectedGroups.length > 0
        ? `Automated evidence indicates this may affect ${affectedGroups.join(", ")}. The practical impact requires manual verification.`
        : "The automated evidence does not establish the practical user impact; verify with manual testing."
    ),
    affectedGroups,
    evidenceStatus: "potential"
  };
}

export function getRemediationGuidance(failure) {
  const displayRuleId = getDisplayRuleId(failure);
  const guidance = GUIDANCE[displayRuleId] || GUIDANCE[failure.rule];
  return {
    recommendation: guidance?.recommendation || "Review the affected element against the mapped WCAG criterion and the engine guidance. This report does not know your implementation, so the fix must be verified in context.",
    verificationSteps: guidance?.verificationSteps || [...DEFAULT_VERIFICATION],
    source: "generic-rule-guidance"
  };
}

function getResponsibilities(failure) {
  const roles = Array.isArray(failure.metadata?.roles) ? failure.metadata.roles : [];
  const primary = roles[0] ? [ROLE_IDS[roles[0]] || slugify(roles[0])] : [];
  const supporting = roles.slice(1).map((role) => ROLE_IDS[role] || slugify(role));
  return { primary, supporting, displayNames: roles };
}

/**
 * Build one canonical remediation group per consolidated failure. This is
 * intentionally not a second scan model: it references the existing failure,
 * examples and rule anchors.
 */
export function buildRemediationGroups(consolidatedFailures = [], { excludedPageUrls = new Set() } = {}) {
  return (consolidatedFailures ?? []).map((failure) => {
    const displayRuleId = getDisplayRuleId(failure);
    const slug = slugify(`${failure.engine}-${displayRuleId}`);
    const priority = classifyPriority(failure, { excludedPageUrls });
    const allPages = pageEntries(failure);
    const includedPages = allPages.filter(([url]) => url && !excludedPageUrls.has(url));
    const excludedPages = allPages.filter(([url]) => url && excludedPageUrls.has(url));
    const excludedOnly = allPages.length > 0 && includedPages.length === 0;
    const includedExamples = (failure.examples ?? []).filter(
      (example) => !example?.url || !excludedPageUrls.has(example.url)
    );
    const scope = {
      distinctPageCount: getDistinctPageCount(failure, excludedPageUrls),
      observationCount: includedPages.length > 0
        ? includedPages.reduce((sum, [, count]) => sum + count, 0)
        : (allPages.length > 0 ? 0 : (failure.totalOccurrences ?? 0)),
      excludedPageCount: excludedPages.length,
      excludedObservationCount: excludedPages.reduce((sum, [, count]) => sum + count, 0),
      excludedOnly,
      correlatedFindingCount: null
    };
    const patternIds = getPatternIds({ ...failure, examples: includedExamples });
    const sharedFixStatus = scope.distinctPageCount !== null && scope.distinctPageCount >= 2
      ? "potential"
      : "unknown";
    const { scs, level } = getWcag(failure);

    return {
      id: `finding-${slug}`,
      ruleAnchor: `rule-${slug}`,
      engine: failure.engine,
      rule: failure.rule,
      displayRuleId,
      actionTitle: getActionTitle(failure),
      technicalTitle: getTechnicalTitle(failure, displayRuleId),
      impactWeight: getTaskWeight(failure),
      priority,
      userImpact: getUserImpact(failure),
      standards: {
        wcag: scs.map((criterion) => ({
          criterion,
          level,
          relationship: level ? "mapped" : "unknown"
        })),
        actRules: getActRuleIds(failure.engine, failure.rule).map((id) => ({
          id,
          url: `https://www.w3.org/WAI/standards-guidelines/act/rules/${id}/`
        }))
      },
      responsibilities: getResponsibilities(failure),
      scope,
      sharedFix: {
        status: sharedFixStatus,
        candidates: patternIds.slice(0, 3)
      },
      remediation: getRemediationGuidance(failure),
      evidenceRefs: [`#rule-${slug}`],
      examples: includedExamples
    };
  });
}

function comparePriority(a, b) {
  const byPriority = PRIORITY_ORDER[a.priority.level] - PRIORITY_ORDER[b.priority.level];
  if (byPriority !== 0) return byPriority;
  const byImpact = (b.impactWeight ?? 0) - (a.impactWeight ?? 0);
  if (byImpact !== 0) return byImpact;
  const aPages = a.scope.distinctPageCount ?? -1;
  const bPages = b.scope.distinctPageCount ?? -1;
  if (aPages !== bPages) return bPages - aPages;
  if (a.scope.observationCount !== b.scope.observationCount) {
    return b.scope.observationCount - a.scope.observationCount;
  }
  return a.actionTitle.localeCompare(b.actionTitle);
}

export function summarizeRemediationGroups(groups = []) {
  return groups.reduce((summary, group) => {
    summary[group.priority.level] += 1;
    return summary;
  }, { P0: 0, P1: 0, P2: 0, P3: 0 });
}

export function selectPriorityGroups(groups = [], limit = 5) {
  return [...groups]
    .filter((group) => !group.scope.excludedOnly)
    .sort(comparePriority)
    .slice(0, limit);
}

export function selectSharedFixGroups(groups = [], limit = 5) {
  return [...groups]
    .filter((group) => !group.scope.excludedOnly)
    .filter((group) => group.scope.distinctPageCount !== null && group.scope.distinctPageCount >= 2)
    .sort((a, b) => {
      const pageDiff = (b.scope.distinctPageCount ?? 0) - (a.scope.distinctPageCount ?? 0);
      return pageDiff !== 0 ? pageDiff : comparePriority(a, b);
    })
    .slice(0, limit);
}

export function selectBeyondAaGroups(groups = [], limit = 5) {
  return [...groups]
    .filter((group) => !group.scope.excludedOnly)
    .filter((group) => group.priority.level === "P3" || (
      group.priority.level === "P1" &&
      group.standards.wcag.some((item) => item.level === "AAA" || item.level === "best-practice")
    ))
    .sort(comparePriority)
    .slice(0, limit);
}
