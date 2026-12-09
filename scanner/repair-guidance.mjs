/**
 * Deterministic repair-guidance resolver (vertical slice: dialog names).
 *
 * The resolver joins an existing Open Scans remediation group to the upstream
 * ACCESSIBILITY.md repair catalogue. It is intentionally retrieval-first:
 * no LLM, no network request, no dependency installation and no new scan step.
 *
 * The vendored catalogue is a small, versioned subset. Upstream pattern ids,
 * barrier ids, repair-option ids and verification text are preserved. Open Scans
 * adds its own selection notes and applicability caveats where the upstream
 * catalogue cannot know the project's component ownership.
 */

import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

import { findRepairPatterns } from "./repair-retrieval.mjs";

export const REPAIR_GUIDANCE_SCHEMA_VERSION = "open-scans-repair-guidance/1";
export const REPAIR_SELECTION_POLICY_VERSION = "1.0.0";
export const REPAIR_CATALOGUE_PATH = new URL("./data/repair-guidance/catalogue.json", import.meta.url);

/**
 * Native remediation family -> canonical upstream pattern + barrier.
 * Unsupported families deliberately return no guidance rather than guessed
 * wording.
 */
export const FAMILY_TO_REPAIR = Object.freeze({
  "dialog-name": Object.freeze({
    patternId: "dialogs",
    barrierId: "dialog-unnamed",
    component: "dialog"
  }),
  "form-control-name": Object.freeze({
    patternId: "forms",
    barrierId: "form-no-label",
    component: "form"
  })
});

let cachedCatalogue = null;

export function loadRepairKnowledge(path = REPAIR_CATALOGUE_PATH) {
  if (cachedCatalogue && path === REPAIR_CATALOGUE_PATH) return cachedCatalogue;
  const text = readFileSync(path, "utf8");
  const catalogue = JSON.parse(text);
  catalogue.__sourceBytes = Buffer.byteLength(text);
  catalogue.__sourceSha256 = createHash("sha256").update(text).digest("hex");
  if (path === REPAIR_CATALOGUE_PATH) cachedCatalogue = catalogue;
  return catalogue;
}

/**
 * Structural checks for the vendored subset. WCAG-criterion existence is
 * checked by scripts/validate-repair-guidance.mjs against the local WCAG Spine.
 */
export function validateRepairKnowledge(catalogue) {
  const errors = [];
  const warnings = [];
  if (catalogue?.schemaVersion !== "open-scans-repair-snapshot/1") errors.push("unexpected snapshot schemaVersion");
  if (!catalogue?.source?.repository) errors.push("missing source.repository");
  if (!catalogue?.source?.commit) errors.push("missing source.commit");
  if (!catalogue?.source?.licence) errors.push("missing source.licence");
  const patterns = Array.isArray(catalogue?.patterns) ? catalogue.patterns : [];
  if (patterns.length === 0) errors.push("no patterns");
  for (const pattern of patterns) {
    if (!pattern.id) errors.push("pattern missing id");
    if (!Array.isArray(pattern.barriers) || pattern.barriers.length === 0) errors.push(`${pattern.id}: no barriers`);
    if (!Array.isArray(pattern.repair_options) || pattern.repair_options.length === 0) errors.push(`${pattern.id}: no repair_options`);
    const barrierIds = new Set((pattern.barriers ?? []).map((barrier) => barrier.id));
    const optionIds = new Set();
    for (const option of pattern.repair_options ?? []) {
      if (!option.id) errors.push(`${pattern.id}: repair option missing id`);
      if (optionIds.has(option.id)) errors.push(`${pattern.id}: duplicate repair option ${option.id}`);
      optionIds.add(option.id);
      if (!option.strategy) warnings.push(`${pattern.id}/${option.id}: no strategy`);
      if (!option.title) warnings.push(`${pattern.id}/${option.id}: no title`);
    }
  }
  for (const [patternId, barrierId] of Object.entries({ dialogs: "dialog-unnamed", forms: "form-no-label" })) {
    const pattern = patterns.find((item) => item.id === patternId);
    if (!pattern) {
      errors.push(`${patternId} pattern missing`);
      continue;
    }
    if (!pattern.barriers?.some((barrier) => barrier.id === barrierId)) errors.push(`${patternId}: ${barrierId} barrier missing`);
    if (!Array.isArray(pattern.verification?.automated)) errors.push(`${patternId}: automated verification missing`);
  }
  return { valid: errors.length === 0, errors, warnings };
}

function firstDefined(value, fallback = null) {
  return value === undefined ? fallback : value;
}

function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

function technologyLabel(context) {
  if (!context || context.identityStatus === "unknown") return "Unknown";
  return `${context.technology}${context.version ? ` ${context.version}` : ""}`;
}

function selectionApplicability(option, technologyContext) {
  const upstream = option.applicability?.status ?? "unknown";
  if (option.strategy === "existing-project-component" && technologyContext?.componentOwnership === "unknown") {
    return {
      status: "potential",
      reason: "The project may already have a shared component, but component ownership was not established from captured evidence."
    };
  }
  if (option.strategy === "native-platform" && technologyContext?.identityStatus === "detected") {
    return {
      status: "conditional",
      reason: "The rendered page already contains an implementation; replacing it with a native platform control requires implementation review and regression testing."
    };
  }
  return { status: upstream, reason: (option.applicability?.reasons ?? []).join(" ") || null };
}

function optionReason(option) {
  return option.applicability?.reasons?.slice(0, 2).join(" ") || option.summary || "";
}

function selectOptions(options, technologyContext) {
  const compatible = options
    .filter((option) => (option.applicability?.status ?? "unknown") !== "incompatible");
  const contextSpecific = compatible.filter((option) => !(
    option.applicability?.status === "unknown" &&
    ["existing-framework-component", "existing-platform-api"].includes(option.strategy)
  ));
  return (contextSpecific.length > 0 ? contextSpecific : compatible)
    .map((option) => ({
      ...option,
      openScansApplicability: selectionApplicability(option, technologyContext)
    }))
    .sort((a, b) => {
      // The upstream hierarchy remains the primary order. For a detected
      // technology with unknown component ownership, surface the existing
      // component for investigation before proposing a replacement.
      if (technologyContext?.identityStatus === "detected") {
        const aExisting = a.strategy === "existing-project-component" ? 0 : 1;
        const bExisting = b.strategy === "existing-project-component" ? 0 : 1;
        if (aExisting !== bExisting) return aExisting - bExisting;
      }
      return (a.rank ?? 99) - (b.rank ?? 99);
    });
}

function toRepairReference(option, catalogue, match, barrierId) {
  return {
    patternId: match.id,
    barrierId,
    optionId: option.id,
    source: "ACCESSIBILITY.md",
    sourceVersion: `${catalogue.catalogueVersion}@${catalogue.source.commit.slice(0, 8)}`,
    strategy: option.strategy,
    title: option.title,
    applicability: option.openScansApplicability.status,
    applicabilityReason: option.openScansApplicability.reason,
    upstreamApplicability: option.applicability?.status ?? "unknown",
    upstreamCompatibility: option.compatibility?.status ?? "unknown",
    summary: option.summary,
    guidance: (option.guidance ?? []).slice(0, 4),
    limitations: (option.known_limitations ?? []).slice(0, 2),
    verificationStatus: option.verification_status,
    lastVerified: option.last_verified ?? null,
    licence: option.licence ?? null
  };
}

function buildVerificationPlan(pattern, catalogue) {
  const verification = pattern.verification ?? {};
  return {
    status: "planned",
    executed: false,
    source: "ACCESSIBILITY.md",
    sourceVersion: `${catalogue.catalogueVersion}@${catalogue.source.commit.slice(0, 8)}`,
    automated: (verification.automated ?? []).map((item) => ({
      engine: item.engine,
      ruleId: item.rule_id,
      note: item.note
    })),
    behavioral: (verification.behavioral ?? []).slice(0, 6),
    assistiveTechnology: (verification.assistive_technology ?? []).slice(0, 4),
    manual: (verification.manual ?? []).slice(0, 4),
    evidence: (verification.evidence ?? []).slice(0, 4),
    localAssessment: {
      anchor: "#manual-assessment",
      note: "Record human outcomes in the report's existing manual assessment workspace. This plan does not prefill or claim an outcome."
    },
    note: "This plan is retrieved from the repair catalogue. It has not been executed by this report."
  };
}

/**
 * @param {{
 *   remediationGroup: object,
 *   observationReferences?: string[],
 *   technologyContext?: object,
 *   knowledgeCatalogue?: object
 * }} input
 * @returns {object|null} null when the family has no canonical mapping
 */
export function resolveRepairGuidance({
  remediationGroup,
  observationReferences = [],
  technologyContext = null,
  knowledgeCatalogue = null
} = {}) {
  if (!remediationGroup) return null;
  const mapping = FAMILY_TO_REPAIR[remediationGroup.familyKey];
  if (!mapping) return null;

  const catalogue = knowledgeCatalogue ?? loadRepairKnowledge();
  const validation = validateRepairKnowledge(catalogue);
  if (!validation.valid) {
    return {
      schemaVersion: REPAIR_GUIDANCE_SCHEMA_VERSION,
      policyVersion: REPAIR_SELECTION_POLICY_VERSION,
      status: "unresolved",
      groupId: remediationGroup.id,
      familyKey: remediationGroup.familyKey,
      canonicalReference: { patternId: mapping.patternId, barrierId: mapping.barrierId },
      reason: "The vendored repair catalogue did not pass validation.",
      errors: validation.errors,
      limitations: ["No repair recommendation is asserted while the knowledge snapshot is invalid."]
    };
  }

  const context = technologyContext;
  const matches = findRepairPatterns(catalogue, {
    component: mapping.component,
    barrierId: mapping.barrierId,
    context: context?.retrievalContext,
    profile: "repair"
  });
  const match = matches.find((pattern) => pattern.id === mapping.patternId) ?? matches[0];
  if (!match) {
    return {
      schemaVersion: REPAIR_GUIDANCE_SCHEMA_VERSION,
      policyVersion: REPAIR_SELECTION_POLICY_VERSION,
      status: "unresolved",
      groupId: remediationGroup.id,
      familyKey: remediationGroup.familyKey,
      canonicalReference: { patternId: mapping.patternId, barrierId: mapping.barrierId },
      reason: "The canonical pattern was not matched in the vendored catalogue.",
      limitations: ["No repair recommendation is asserted."]
    };
  }

  const options = selectOptions(match.repair_options ?? [], context);
  if (options.length === 0) {
    return {
      schemaVersion: REPAIR_GUIDANCE_SCHEMA_VERSION,
      policyVersion: REPAIR_SELECTION_POLICY_VERSION,
      status: "unresolved",
      groupId: remediationGroup.id,
      familyKey: remediationGroup.familyKey,
      canonicalReference: { patternId: match.id, barrierId: mapping.barrierId },
      reason: "All upstream repair options were incompatible with the available context.",
      limitations: ["No repair recommendation is asserted without a compatible option."]
    };
  }

  const missingContext = unique([
    ...(context?.missingContext ?? []),
    ...(context?.componentOwnership === "unknown" ? ["component-source"] : []),
    ...(context?.versionStatus === "unknown" ? ["framework-version"] : [])
  ]);
  const technologyLimitations = [
    ...(context?.limitations ?? []),
    ...(context?.identityStatus === "unknown"
      ? ["Technology identity is unknown; only technology-independent guidance is selected."]
      : [])
  ];

  return {
    schemaVersion: REPAIR_GUIDANCE_SCHEMA_VERSION,
    policyVersion: REPAIR_SELECTION_POLICY_VERSION,
    status: "matched",
    groupId: remediationGroup.id,
    familyKey: remediationGroup.familyKey,
    canonicalRequirements: {
      wcag: (match.requirements?.wcag ?? []).map((item) => ({
        id: item.id,
        relationship: item.relationship,
        note: item.note
      })),
      techniques: (match.requirements?.techniques ?? []).map((item) => ({
        id: item.id,
        title: item.title,
        url: item.url
      })),
      note: "Canonical pattern requirements are repair context. They do not change the native rule mapping or establish conformance."
    },
    canonicalReference: {
      patternId: match.id,
      patternTitle: match.title,
      barrierId: mapping.barrierId,
      barrierTitle: match.barriers?.find((barrier) => barrier.id === mapping.barrierId)?.title ?? null,
      source: "ACCESSIBILITY.md",
      sourceRepository: catalogue.source.repository,
      sourceCommit: catalogue.source.commit,
      catalogueVersion: catalogue.catalogueVersion,
      licence: catalogue.source.licence
    },
    technologyContext: context ? {
      technology: context.technology,
      identityStatus: context.identityStatus,
      version: context.version,
      versionStatus: context.versionStatus,
      componentOwnership: context.componentOwnership,
      componentOwnershipStatus: context.componentOwnershipStatus,
      evidenceReferences: context.evidenceReferences
    } : {
      technology: "unknown",
      identityStatus: "unknown",
      version: null,
      versionStatus: "unknown",
      componentOwnership: "unknown",
      componentOwnershipStatus: "unknown",
      evidenceReferences: []
    },
    technologyLabel: technologyLabel(context),
    repairReferences: options.slice(0, 3).map((option) => toRepairReference(option, catalogue, match, mapping.barrierId)),
    verificationPlan: buildVerificationPlan(match, catalogue),
    missingContext,
    limitations: unique([
      ...technologyLimitations,
      ...(match.assessment_gaps ?? []).map((gap) => {
        const text = typeof gap === "string" ? gap : gap?.description;
        return text ? `Upstream catalogue limitation: ${text}` : null;
      }).filter(Boolean).slice(0, 3),
      "Canonical repair references describe applicable approaches; they are not a verified fix for this implementation."
    ]),
    observationReferences,
    selectionPolicyVersion: REPAIR_SELECTION_POLICY_VERSION
  };
}
