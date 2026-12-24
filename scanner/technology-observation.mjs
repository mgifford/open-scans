/**
 * Opt-in, bounded technology and component evidence built from artifacts the
 * scan already produced.
 *
 * This module reads the already-captured rendered HTML snapshot (plus the
 * report and observations) and never fetches a URL, runs JavaScript, launches
 * a browser or fingerprints a user or device. It records page-level technology
 * exposure separately from local component candidates and source-attribution
 * hypotheses. A detected framework is never treated as the cause or owner of
 * an accessibility failure.
 *
 * @module technology-observation
 */
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { associateFinding } from "./component-association.mjs";
import { buildDomIndex, elementsOf, getNodeByPath } from "./dom-index.mjs";
import { OBSERVATION_SCHEMA_VERSION } from "./observations.mjs";
import { getRuleSemantics } from "./rule-semantics.mjs";
import {
  TECHNOLOGY_SIGNATURE_CATALOGUE,
  TECHNOLOGY_SIGNATURE_CATALOGUE_VERSION,
  TECHNOLOGY_SIGNATURE_CATALOGUE_DIGEST
} from "./technology-signatures.mjs";

export const TECHNOLOGY_OBSERVATION_SCHEMA_VERSION = "a11y-technology-observation/1";
export const TECHNOLOGY_DETECTOR_VERSION = "open-scans-technology-observation/1";
export const TECHNOLOGY_DETECTOR_SOURCE = "already-captured-rendered-html";
export const TECHNOLOGY_OBSERVATION_LIMITS = Object.freeze({
  maxObservations: 5000,
  maxTechnologiesPerPage: 20,
  maxSignalsPerTechnology: 12,
  maxAncestors: 5,
  maxClassTokens: 12,
  maxEvidenceEntries: 20000
});

export const SOURCE_HYPOTHESIS_STATUSES = Object.freeze([
  "unknown",
  "associated",
  "candidate-component",
  "reproduced",
  "confirmed",
  "rejected"
]);

const TECHNOLOGY_BY_ID = new Map(
  TECHNOLOGY_SIGNATURE_CATALOGUE.technologies.map((technology) => [technology.id, technology])
);

function sha(value) {
  return createHash("sha256").update(value).digest("hex");
}

function clip(value, length = 240) {
  const text = String(value ?? "");
  return text.length > length ? text.slice(0, length) : text;
}

function unique(values) {
  return [...new Set(values.filter((value) => value !== null && value !== undefined && value !== ""))];
}

function originOf(url) {
  try {
    const parsed = new URL(url);
    return parsed.origin;
  } catch {
    return null;
  }
}

function pageUrlOfResult(result) {
  return result?.finalUrl || result?.submittedUrl || null;
}

function documentKey(url, documentHash) {
  return `${url ?? ""}\u0000${documentHash ?? ""}`;
}

function stateKeyFor(observation) {
  return JSON.stringify([
    observation?.url ?? null,
    observation?.document?.hash ?? null,
    observation?.testContext?.contextKey ?? null,
    observation?.interactionState ?? null
  ]);
}

function hostnameOf(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

function valuesForUnique(entries, key) {
  return unique(entries.map(key));
}

function safeResourceUrl(value, pageUrl) {
  if (!value || typeof value !== "string") return null;
  try {
    const parsed = new URL(value, pageUrl);
    if (!["http:", "https:"].includes(parsed.protocol)) return null;
    return {
      origin: parsed.origin,
      pathname: parsed.pathname,
      lowerPathname: parsed.pathname.toLowerCase()
    };
  } catch {
    return null;
  }
}

function metaElements(index) {
  return elementsOf(index).filter((node) => node.tag === "meta");
}

function scriptElements(index) {
  return elementsOf(index).filter((node) => node.tag === "script");
}

function resourceElements(index) {
  return elementsOf(index).filter((node) =>
    (node.tag === "script" && typeof node.attrs?.src === "string")
    || (node.tag === "link" && typeof node.attrs?.href === "string")
  );
}

function resourceReference(node) {
  if (node.tag === "script") return node.attrs?.src ?? null;
  if (node.tag === "link") return node.attrs?.href ?? null;
  return null;
}

/**
 * Match one catalogue signal against one DOM index. Only bounded, safe
 * observations are returned; inline script bodies are never copied out.
 */
function matchSignal(index, pageUrl, signal) {
  const kind = signal.kind;
  const match = signal.match ?? {};
  let count = 0;
  let evidenceValue = null;
  let versionInput = null;
  let firstElement = null;

  if (kind === "meta-generator") {
    const contentRegex = match.contentRegex ? new RegExp(match.contentRegex, "i") : null;
    for (const node of metaElements(index)) {
      const name = String(node.attrs?.name ?? "").toLowerCase();
      const content = String(node.attrs?.content ?? "");
      if (name !== (match.metaName ?? "generator").toLowerCase()) continue;
      if (contentRegex && !contentRegex.test(content)) continue;
      count += 1;
      if (!evidenceValue) {
        firstElement = node;
        versionInput = content;
        evidenceValue = {
          element: "meta",
          metaName: name,
          content: clip(content, 240)
        };
      }
    }
  } else if (kind === "meta-name") {
    const wantedName = String(match.name ?? "").toLowerCase();
    for (const node of metaElements(index)) {
      const name = String(node.attrs?.name ?? "").toLowerCase();
      if (name !== wantedName) continue;
      count += 1;
      if (!evidenceValue) {
        firstElement = node;
        versionInput = String(node.attrs?.content ?? "");
        evidenceValue = {
          element: "meta",
          metaName: name,
          content: clip(versionInput, 240)
        };
      }
    }
  } else if (kind === "attribute-presence" || kind === "attribute-prefix") {
    const wanted = String(kind === "attribute-presence" ? match.name : match.prefix ?? "").toLowerCase();
    for (const node of elementsOf(index)) {
      const attrs = node.attrs ?? {};
      const names = Object.keys(attrs);
      for (const attrName of names) {
        const lowerName = attrName.toLowerCase();
        if (kind === "attribute-presence" ? lowerName !== wanted : !lowerName.startsWith(wanted)) continue;
        count += 1;
        if (!evidenceValue) {
          firstElement = node;
          const value = String(attrs[attrName] ?? "");
          versionInput = value;
          evidenceValue = {
            elementTag: node.tag,
            attribute: clip(attrName, 120),
            ...(signal.versionRegex || value.length <= 80 ? { value: clip(value, 80) } : {})
          };
        }
      }
    }
  } else if (kind === "class-prefix") {
    const prefix = String(match.prefix ?? "").toLowerCase();
    for (const node of elementsOf(index)) {
      for (const token of node.classes ?? []) {
        if (!String(token).toLowerCase().startsWith(prefix)) continue;
        count += 1;
        if (!evidenceValue) {
          firstElement = node;
          versionInput = token;
          evidenceValue = { elementTag: node.tag, class: clip(token, 80) };
        }
      }
    }
  } else if (kind === "resource-path" || kind === "resource-path-regex") {
    const pathContains = String(match.pathContains ?? "").toLowerCase();
    const pathRegex = match.pathRegex ? new RegExp(match.pathRegex, "i") : null;
    for (const node of resourceElements(index)) {
      const reference = safeResourceUrl(resourceReference(node), pageUrl);
      if (!reference) continue;
      const matched = kind === "resource-path"
        ? pathContains !== "" && reference.lowerPathname.includes(pathContains)
        : pathRegex?.test(reference.lowerPathname);
      if (!matched) continue;
      count += 1;
      if (!evidenceValue) {
        firstElement = node;
        versionInput = reference.pathname;
        evidenceValue = {
          elementTag: node.tag,
          resourceOrigin: reference.origin,
          resourcePath: clip(reference.pathname, 300)
        };
      }
    }
  } else if (kind === "inline-script-regex") {
    const regex = match.regex ? new RegExp(match.regex, "i") : null;
    if (!regex) return null;
    for (const node of scriptElements(index)) {
      if (node.attrs?.src) continue;
      const text = typeof node.text === "string" ? node.text : "";
      if (!regex.test(text)) continue;
      count += 1;
      if (!evidenceValue) {
        firstElement = node;
        versionInput = text;
        evidenceValue = { elementTag: "script", matchedSignal: signal.id };
      }
    }
  } else {
    return null;
  }

  if (count === 0 || !evidenceValue) return null;
  return {
    count,
    evidenceValue,
    versionInput,
    elementTag: firstElement?.tag ?? null
  };
}

function extractSignalVersion(signal, match) {
  if (!signal.versionRegex || !match?.versionInput) return null;
  let regex;
  try {
    regex = new RegExp(signal.versionRegex, "i");
  } catch {
    return null;
  }
  const found = regex.exec(match.versionInput);
  if (!found) return null;
  const version = String(found[1] ?? found[0]).trim();
  if (!version) return null;
  return {
    version: clip(version, 80),
    status: signal.versionStatus ?? "inferred",
    signalId: signal.id
  };
}

function strengthScore(strength) {
  return { high: 3, medium: 2, low: 1 }[strength] ?? 1;
}

function confidenceFromSignals(matched) {
  const score = matched.reduce((total, entry) => total + strengthScore(entry.strength), 0);
  if (score >= 6) return "high";
  if (score >= 3) return "medium";
  return "low";
}

function localSignalMatch(signal, node, ancestors) {
  const candidates = [
    { node, relation: "target", depth: 0 },
    ...ancestors.map((ancestor, index) => ({ node: ancestor, relation: "ancestor", depth: index + 1 }))
  ];
  const kind = signal.kind;
  const match = signal.match ?? {};

  for (const candidate of candidates) {
    const nodeObject = candidate.node;
    if (kind === "attribute-prefix" || kind === "attribute-presence") {
      const wanted = String(kind === "attribute-presence" ? match.name : match.prefix ?? "").toLowerCase();
      for (const attrName of Object.keys(nodeObject.attrs ?? {})) {
        const lowerName = attrName.toLowerCase();
        if (kind === "attribute-presence" ? lowerName !== wanted : !lowerName.startsWith(wanted)) continue;
        return {
          elementTag: nodeObject.tag,
          attribute: clip(attrName, 120),
          relation: candidate.relation,
          ancestorDepth: candidate.depth,
          nodePath: nodeObject.path,
          value: clip(String(nodeObject.attrs?.[attrName] ?? ""), 80)
        };
      }
    } else if (kind === "class-prefix") {
      const prefix = String(match.prefix ?? "").toLowerCase();
      for (const token of nodeObject.classes ?? []) {
        if (!String(token).toLowerCase().startsWith(prefix)) continue;
        return {
          elementTag: nodeObject.tag,
          class: clip(token, 80),
          relation: candidate.relation,
          ancestorDepth: candidate.depth,
          nodePath: nodeObject.path
        };
      }
    }
  }
  return null;
}

function matchLocalSignals(technology, node, ancestors) {
  const matched = [];
  for (const signal of technology.localSignals ?? []) {
    const found = localSignalMatch(signal, node, ancestors);
    if (found) matched.push({ signal,...found, signalId: signal.id, revision: signal.revision ?? "1" });
  }
  return matched;
}

function mechanismFor(engine, ruleId, cache) {
  const key = `${engine}:${ruleId}`;
  if (cache.has(key)) return cache.get(key);
  const semantics = getRuleSemantics(engine, ruleId);
  const actRuleIds = unique(semantics.actRuleIds ?? []).sort();
  const family = semantics.family ?? null;
  let mechanismKey;
  if (family) mechanismKey = `semantic:${family}`;
  else if (actRuleIds.length > 0) mechanismKey = `act:${actRuleIds.join("+")}`;
  else mechanismKey = `native:${engine}:${ruleId}`;
  const mechanism = {
    key: mechanismKey,
    family,
    label: semantics.label ?? (actRuleIds.length > 0 ? `ACT ${actRuleIds.join(", ")}` : `${engine}: ${ruleId}`),
    provenance: semantics.provenance ?? "unmapped",
    actRuleIds,
    mappingEvidence: semantics.mappingEvidence ?? "unmapped",
    versionAligned: semantics.versionAligned ?? null,
    semanticsVersion: semantics.semanticsVersion ?? null
  };
  cache.set(key, mechanism);
  return mechanism;
}

function fingerprintContextFor(observation) {
  const fingerprints = observation.fingerprints ?? {};
  const engine = observation.engine?.name ?? null;
  const ruleId = observation.engine?.ruleId ?? "unknown-rule";
  const url = observation.url ?? null;
  const locatorValue = observation.target?.nativeLocator ?? observation.htmlEvidence ?? null;
  return {
    profiles: ["a11y/pattern/v1", "a11y/occurrence/v1"],
    observed: {
      patternFingerprint: fingerprints.pattern?.value ?? null,
      patternDisplayId: fingerprints.pattern?.displayId ?? null,
      occurrenceFingerprint: fingerprints.occurrence?.value ?? null,
      occurrenceDisplayId: fingerprints.occurrence?.displayId ?? null,
      legacyFindingFingerprint: fingerprints.legacy ?? null
    },
    availableInputs: {
      targetScope: { scopeType: "site-origin", scopeId: originOf(url) },
      nativeRuleNamespace: engine,
      nativeRuleId: ruleId,
      locatorType: observation.target?.locatorType ?? null,
      locatorValue,
      stateKey: null,
      occurrenceLocationKey: url,
      testProfile: null
    },
    missingInputs: [
      "fingerprint.inputs.locator.normalization_profile",
      "fingerprint.inputs.canonicalized_payload"
    ],
    reconstructed: false,
    note:
      "Observed fingerprint IDs are copied verbatim. These current fields are clues, not a reconstruction of a redacted historical digest; no digest is recomputed."
  };
}

function validateSources(summary, observations) {
  if (!observations || typeof observations !== "object" || !Array.isArray(observations.observations)) {
    throw new TypeError("buildTechnologyObservationArtifact needs an observations artifact with an observations array");
  }
  if (observations.schemaVersion && observations.schemaVersion !== OBSERVATION_SCHEMA_VERSION) {
    throw new Error(
      `Unsupported observations schema version for technology evidence: ${observations.schemaVersion}`
    );
  }
  if (!summary || typeof summary !== "object") {
    throw new TypeError("buildTechnologyObservationArtifact needs a report summary");
  }
}

/**
 * Build the portable technology evidence artifact from stored scan artifacts.
 *
 * @param {object} options
 * @param {object} options.summary redacted report.json / scan summary
 * @param {object} options.observations observations.json artifact
 * @param {Record<string,string>} [options.domSnapshots] optional url -> HTML map (e.g. dom-snapshots.json.gz)
 * @param {string|null} [options.generatedAt]
 * @param {object} [options.caps]
 * @param {boolean} [options.synthetic]
 * @returns {object} a11y-technology-observation/1
 */
export function buildTechnologyObservationArtifact({
  summary,
  observations,
  domSnapshots = {},
  generatedAt = null,
  caps = {},
  synthetic = false
} = {}) {
  validateSources(summary, observations);
  const limits = {
    ...TECHNOLOGY_OBSERVATION_LIMITS,
    ...(caps ?? {})
  };
  const scan = observations.scan ?? {};
  const scanDate = scan.scannedAt ?? summary.scannedAt ?? null;
  const effectiveGeneratedAt = generatedAt ?? observations.generatedAt ?? scanDate ?? null;
  const issueNumber = observations.issueNumber ?? summary.issueNumber ?? null;
  const runId = sha(JSON.stringify(["technology-observation", issueNumber, scanDate]));

  const sourceObservations = observations.observations.filter((entry) => entry && typeof entry === "object");
  const htmlByUrl = new Map();
  for (const result of summary.results ?? []) {
    const pageUrl = pageUrlOfResult(result);
    if (!pageUrl) continue;
    const html = result?.axe?.renderedHtml ?? result?.documentHtml ?? null;
    if (typeof html === "string" && html.length > 0) {
      htmlByUrl.set(pageUrl, html);
      if (result.finalUrl && result.submittedUrl && result.finalUrl !== result.submittedUrl) {
        htmlByUrl.set(result.submittedUrl, html);
      }
    }
  }

  const documentRecords = new Map();
  for (const entry of observations.documents ?? []) {
    if (!entry?.url) continue;
    documentRecords.set(documentKey(entry.url, entry.documentHash ?? null), {
      url: entry.url,
      available: entry.available === true,
      documentHash: entry.documentHash ?? null,
      nodes: entry.nodes ?? null,
      derivedFromObservation: false
    });
  }
  for (const observation of sourceObservations) {
    const url = observation.url ?? "(unknown-url)";
    const documentHash = observation.document?.hash ?? null;
    const key = documentKey(url, documentHash);
    if (!documentRecords.has(key)) {
      documentRecords.set(key, {
        url,
        available: observation.document?.available === true,
        documentHash,
        nodes: null,
        derivedFromObservation: true
      });
    }
  }

  // Deterministic document order: explicit document records first, then any
  // records only known through an observation.
  const orderedDocuments = [...documentRecords.values()];

  const safeEvidence = [];
  const evidenceById = new Map();
  let evidenceLimitReached = false;
  const addEvidence = ({ kind, value, url, documentHash, signalId = null, source = TECHNOLOGY_DETECTOR_SOURCE }) => {
    const core = { kind, value, url, documentHash, signalId, source };
    const evidenceId = `evidence:${sha(JSON.stringify(core)).slice(0, 24)}`;
    if (evidenceById.has(evidenceId)) return evidenceId;
    if (safeEvidence.length >= limits.maxEvidenceEntries) {
      evidenceLimitReached = true;
      return null;
    }
    evidenceById.set(evidenceId, evidenceId);
    safeEvidence.push({ evidenceId, ...core });
    return evidenceId;
  };

  const observationsByDocument = new Map();
  for (const observation of sourceObservations) {
    const key = documentKey(observation.url ?? "(unknown-url)", observation.document?.hash ?? null);
    if (!observationsByDocument.has(key)) observationsByDocument.set(key, []);
    observationsByDocument.get(key).push(observation);
  }

  const indexByDocument = new Map();
  const exposureByDocument = new Map();
  const pageExposures = [];
  let omittedPageTechnologies = 0;
  let omittedPageSignals = 0;
  let snapshotHashMismatches = 0;
  let snapshotTruncated = 0;

  for (const document of orderedDocuments) {
    const key = documentKey(document.url, document.documentHash);
    const html = domSnapshots?.[document.url]
      ?? htmlByUrl.get(document.url)
      ?? null;
    const index = typeof html === "string" && html.trim() !== "" ? buildDomIndex(html, { url: document.url }) : null;
    const snapshotAvailable = Boolean(index?.available);
    const documentHash = document.documentHash ?? index?.documentHash ?? null;
    const hashMatches = !document.documentHash || !index || index.documentHash === document.documentHash;
    const observationsForDocument = observationsByDocument.get(key) ?? [];
    const technologyObservationId = `technology-observation:${sha(JSON.stringify([runId, document.url, documentHash]))}`;

    let status = "unobserved";
    let reasons = [];
    let detectedTechnologies = [];
    const unresolvedSignals = [];

    if (!snapshotAvailable) {
      reasons = [document.available
        ? "The stored document record says a snapshot was available, but its HTML was not present in this export input."
        : "No already-captured rendered HTML snapshot was available for this page. Absence of a snapshot is not absence of technology."];
    } else if (!hashMatches) {
      snapshotHashMismatches += 1;
      reasons = ["The captured HTML document hash does not match the observation snapshot hash; technology was not inferred from a changed snapshot."];
    } else {
      if (index?.truncated) snapshotTruncated += 1;
      for (const technology of TECHNOLOGY_SIGNATURE_CATALOGUE.technologies) {
        const matched = [];
        for (const signal of technology.signals ?? []) {
          if (signal.excludedFromObservation) continue;
          const match = matchSignal(index, document.url, signal);
          if (!match) continue;
          matched.push({ signal, match });
        }
        if (matched.length === 0) continue;
        const threshold = Number(technology.minimumIndependentSignals ?? 1);
        if (matched.length < threshold) {
          unresolvedSignals.push({
            technologyId: technology.id,
            matchedSignalIds: matched.map((entry) => entry.signal.id),
            reason: `requires at least ${threshold} independent signals; only ${matched.length} matched`
          });
          continue;
        }
        if (detectedTechnologies.length >= limits.maxTechnologiesPerPage) {
          omittedPageTechnologies += 1;
          continue;
        }
        const relevant = matched.slice(0, limits.maxSignalsPerTechnology);
        if (matched.length > relevant.length) omittedPageSignals += matched.length - relevant.length;
        const versionCandidates = [];
        const matchedSignals = [];
        const evidenceRefs = [];
        for (const { signal, match } of relevant) {
          const versionInfo = extractSignalVersion(signal, match);
          if (versionInfo) versionCandidates.push(versionInfo);
          const evidenceRef = addEvidence({
            kind: `signal:${signal.kind}`,
            value: match.evidenceValue,
            url: document.url,
            documentHash,
            signalId: signal.id
          });
          if (evidenceRef) evidenceRefs.push(evidenceRef);
          matchedSignals.push({
            signalId: signal.id,
            signalRevision: signal.revision ?? "1",
            kind: signal.kind,
            strength: signal.strength ?? "low",
            description: signal.description ?? signal.id,
            matchCount: match.count,
            evidenceRef: evidenceRef ?? null
          });
        }
        const versions = unique(versionCandidates.map((entry) => entry.version));
        let version = null;
        let versionStatus = "unknown";
        let versionSourceSignalId = null;
        if (versions.length === 1) {
          const candidatesForVersion = versionCandidates.filter((entry) => entry.version === versions[0]);
          version = versions[0];
          versionSourceSignalId = candidatesForVersion[0].signalId;
          versionStatus = candidatesForVersion.some((entry) => entry.status === "observed") ? "observed" : "inferred";
        } else if (versions.length > 1) {
          versionStatus = "conflicting";
        }
        detectedTechnologies.push({
          technologyId: technology.id,
          name: technology.name,
          kind: technology.kind ?? "unknown",
          description: technology.description ?? null,
          homepage: technology.homepage ?? null,
          status: "detected",
          confidence: confidenceFromSignals(matchedSignals),
          version,
          versionStatus,
          versionSourceSignalId,
          versionCandidates: versions.length > 1 ? versionCandidates : undefined,
          visibility: "page-level",
          ownershipEstablished: false,
          humanConfirmed: false,
          matchedSignals,
          evidenceRefs,
          limitations: [
            "A technology signal identifies exposure on this page, not ownership of an accessibility finding.",
            "Absence of a detected technology is not proof of absence; it means no catalogue signature matched the captured snapshot."
          ]
        });
      }
      status = detectedTechnologies.length > 0 ? "detected" : "unknown";
      if (status === "unknown") {
        reasons = ["No catalogue technology signature matched the captured rendered HTML. This remains unknown, not a claim that no technology is present."];
      }
    }

    const contexts = [];
    const contextKeys = new Set();
    for (const observation of observationsForDocument) {
      const context = {
        browser: observation.testContext?.browser ?? null,
        viewport: observation.testContext?.viewport ?? null,
        colorScheme: observation.testContext?.colorScheme ?? null,
        contextKey: observation.testContext?.contextKey ?? null,
        interactionState: observation.interactionState ?? null
      };
      const contextId = JSON.stringify(context);
      if (!contextKeys.has(contextId)) {
        contextKeys.add(contextId);
        contexts.push(context);
      }
    }

    const exposure = {
      technologyObservationId,
      url: document.url,
      documentHash,
      snapshotAvailable,
      snapshotTruncated: Boolean(index?.truncated),
      snapshotHashMatches: hashMatches,
      status,
      statusReasons: reasons,
      detectedTechnologies,
      unresolvedSignals,
      contexts,
      observationIds: observationsForDocument.map((observation) => observation.observationId).filter(Boolean),
      limitations: [
        "Technology exposure is page/run/state scoped. It does not identify a person or device.",
        "Raw matched facts, inferred version/confidence and human confirmation are kept separate."
      ]
    };
    pageExposures.push(exposure);
    exposureByDocument.set(key, exposure);
    if (snapshotAvailable && hashMatches && index) {
      indexByDocument.set(key, index);
    }
  }

  const componentCandidateMap = new Map();
  const sourceCandidateById = new Map();
  const sourceHypotheses = [];
  const observationAssociations = [];
  const mechanismCache = new Map();

  const addSourceCandidate = (candidate) => {
    if (!sourceCandidateById.has(candidate.sourceCandidateId)) {
      sourceCandidateById.set(candidate.sourceCandidateId, candidate);
    }
    return candidate.sourceCandidateId;
  };

  for (const observation of sourceObservations) {
    const observationId = observation.observationId ?? null;
    const url = observation.url ?? "(unknown-url)";
    const documentHash = observation.document?.hash ?? null;
    const key = documentKey(url, documentHash);
    const exposure = exposureByDocument.get(key) ?? null;
    const technologyObservationRef = exposure?.technologyObservationId ?? null;
    const documentIndex = indexByDocument.get(key) ?? null;
    const engine = observation.engine?.name ?? "unknown";
    const ruleId = observation.engine?.ruleId ?? "unknown-rule";
    const target = observation.target ?? {};
    const inFrame = Array.isArray(target.framePath) && target.framePath.length > 1;
    const shadowRoot = target.resolution === "unsupported"
      && (String(target.resolutionMethod ?? "") === "shadow-root"
        || /(?:>>>|\/shadow-root\/|::shadow)/.test(String(target.nativeLocator ?? "")));
    const contextScope = inFrame ? "frame" : shadowRoot ? "shadow-root" : "document";
    const targetResolved = target.resolution === "resolved" && !inFrame && !shadowRoot;
    const contextLimitations = [];
    if (inFrame) contextLimitations.push("Target is inside a frame; top-level page technology evidence is not propagated into the frame.");
    if (shadowRoot) contextLimitations.push("Target is inside a shadow-root path; the static snapshot cannot resolve it and no local component attribution is made.");
    if (contextScope === "document" && target.resolution !== "resolved") {
      contextLimitations.push("Target did not resolve to exactly one element; technology evidence remains page-level and no local component candidate is inferred.");
    }

    let node = null;
    let ancestors = [];
    let domEvidenceRef = null;
    let semanticRegion = null;
    let semanticEvidenceRef = null;
    let localComponentMatches = [];
    const localEvidenceRefs = [];
    const observationEvidenceRefs = [];

    if (targetResolved) {
      const resolvedTargetId = target.resolvedTargetId ?? "";
      const prefix = documentHash ? `dom:v1:${documentHash}:` : null;
      const nodePath = prefix && resolvedTargetId.startsWith(prefix)
        ? resolvedTargetId.slice(prefix.length)
        : null;
      node = nodePath ? getNodeByPath(documentIndex, nodePath) : null;
      if (node) {
        let parent = getNodeByPath(documentIndex, node.parentPath);
        while (parent && ancestors.length < limits.maxAncestors) {
          ancestors.push(parent);
          parent = getNodeByPath(documentIndex, parent.parentPath);
        }
        const nodeContext = {
          nodePath: node.path,
          elementTag: node.tag,
          classes: (node.classes ?? []).slice(0, limits.maxClassTokens).map((token) => clip(token, 80)),
          ancestors: ancestors.map((ancestor) => ({
            elementTag: ancestor.tag,
            classes: (ancestor.classes ?? []).slice(0, limits.maxClassTokens).map((token) => clip(token, 80))
          })),
          depth: ancestors.length
        };
        domEvidenceRef = addEvidence({
          kind: "local-dom-ancestry",
          value: nodeContext,
          url,
          documentHash,
          source: TECHNOLOGY_DETECTOR_SOURCE
        });
        if (domEvidenceRef) localEvidenceRefs.push(domEvidenceRef);
        const semantic = associateFinding({
          locator: target.nativeLocator ?? null,
          html: observation.htmlEvidence ?? null
        });
        if (semantic.semanticRegion) {
          semanticRegion = {
            value: semantic.semanticRegion,
            basis: semantic.basis,
            confidence: semantic.confidence,
            ownershipEstablished: false,
            uncertainty: semantic.uncertainty
          };
          semanticEvidenceRef = addEvidence({
            kind: "semantic-region-candidate",
            value: semanticRegion,
            url,
            documentHash,
            source: "component-association"
          });
          if (semanticEvidenceRef) localEvidenceRefs.push(semanticEvidenceRef);
        }
        for (const technology of exposure?.detectedTechnologies ?? []) {
          const catalogueTechnology = TECHNOLOGY_BY_ID.get(technology.technologyId);
          if (!catalogueTechnology) continue;
          const allLocalSignals = matchLocalSignals(catalogueTechnology, node, ancestors);
          // A candidate needs a local marker on the target itself, or multiple
          // independent local markers across the bounded ancestry. A single
          // framework attribute on a page wrapper is page context, not a
          // candidate component for an unrelated descendant finding.
          const candidateWorthy = allLocalSignals.some((entry) => entry.relation === "target")
            || unique(allLocalSignals.map((entry) => entry.signalId)).length >= 2;
          const localSignals = candidateWorthy ? allLocalSignals : [];
          for (const localMatch of localSignals.slice(0, limits.maxLocalSignalsPerTechnology ?? 4)) {
            const localEvidenceRef = addEvidence({
              kind: "local-dom-marker",
              value: {
                signalId: localMatch.signalId,
                elementTag: localMatch.elementTag,
                attribute: localMatch.attribute ?? null,
                class: localMatch.class ?? null,
                relation: localMatch.relation,
                ancestorDepth: localMatch.ancestorDepth,
                nodePath: localMatch.nodePath
              },
              url,
              documentHash,
              signalId: localMatch.signalId,
              source: TECHNOLOGY_DETECTOR_SOURCE
            });
            if (localEvidenceRef) localEvidenceRefs.push(localEvidenceRef);
            const sourceCandidateId = `source:component:${technology.technologyId}:${localMatch.signalId}`;
            localComponentMatches.push({
              sourceCandidateId,
              technologyId: technology.technologyId,
              localSignalId: localMatch.signalId,
              componentHint: localMatch.signal.componentHint ?? `${technology.technologyId}-local-marker`,
              evidenceRef: localEvidenceRef
            });
          }
        }
      }
    }

    if (contextScope === "document" && exposure) {
      for (const technology of exposure.detectedTechnologies) {
        const sourceCandidateId = addSourceCandidate({
          sourceCandidateId: `source:technology:${technology.technologyId}`,
          kind: "page-technology",
          label: technology.name,
          technologyId: technology.technologyId,
          technologyKind: technology.kind,
          scope: "page",
          ownershipEstablished: false,
          source: {
            project: technology.name,
            package: null,
            sourceLink: technology.homepage ?? null,
            versionRange: null
          },
          limitations: [
            "Page-level exposure does not establish that this technology owns or causes a finding."
          ]
        });
        const hypothesisId = `source-hypothesis:${sha(JSON.stringify([runId, observationId, sourceCandidateId]))}`;
        const hypothesis = {
          hypothesisId,
          observationId,
          sourceCandidateId,
          relationshipStatus: "associated",
          confidence: technology.confidence,
          reasons: [
            `${technology.name} was detected at page level from ${technology.matchedSignals.length} matched signal(s).`,
            "This is a page-stack association only; it is not component ownership or a causal claim.",
            ...(target.resolution !== "resolved"
              ? ["The observation target did not resolve to one element; no local component candidate was inferred."]
              : [])
          ],
          evidenceRefs: [
            ...technology.evidenceRefs,
            ...(domEvidenceRef ? [domEvidenceRef] : []),
            ...observationEvidenceRefs
          ],
          reviewed: null,
          limitations: ["Ownership was not verified."]
        };
        sourceHypotheses.push(hypothesis);
      }
    }

    for (const localMatch of localComponentMatches) {
      const candidateId = addSourceCandidate({
        sourceCandidateId: localMatch.sourceCandidateId,
        kind: "local-component",
        label: `${TECHNOLOGY_BY_ID.get(localMatch.technologyId)?.name ?? localMatch.technologyId} local component candidate (${localMatch.localSignalId})`,
        technologyId: localMatch.technologyId,
        localSignalId: localMatch.localSignalId,
        componentCandidateId: localMatch.sourceCandidateId,
        confidence: "low",
        scope: "node",
        ownershipEstablished: false,
        source: {
          project: technologyName(localMatch.technologyId),
          package: null,
          sourceLink: TECHNOLOGY_BY_ID.get(localMatch.technologyId)?.homepage ?? null,
          versionRange: null
        },
        limitations: [
          "Multiple local and page-level signals are candidates only; component ownership is not established.",
          "A different component, theme override or local content could produce the same markup."
        ]
      });
      const candidate = componentCandidateMap.get(candidateId) ?? {
        componentCandidateId: candidateId,
        label: sourceCandidateById.get(candidateId)?.label ?? candidateId,
        technologyId: localMatch.technologyId,
        localSignalId: localMatch.localSignalId,
        kind: "local-component",
        confidence: "low",
        ownershipEstablished: false,
        observationIds: [],
        evidenceRefs: [],
        limitations: sourceCandidateById.get(candidateId)?.limitations ?? []
      };
      if (!candidate.observationIds.includes(observationId)) candidate.observationIds.push(observationId);
      for (const ref of [localMatch.evidenceRef, domEvidenceRef, semanticEvidenceRef, ...(exposure?.detectedTechnologies.find((tech) => tech.technologyId === localMatch.technologyId)?.evidenceRefs ?? [])]) {
        if (ref && !candidate.evidenceRefs.includes(ref)) candidate.evidenceRefs.push(ref);
      }
      componentCandidateMap.set(candidateId, candidate);

      const hypothesisId = `source-hypothesis:${sha(JSON.stringify([runId, observationId, candidateId]))}`;
      sourceHypotheses.push({
        hypothesisId,
        observationId,
        sourceCandidateId: candidateId,
        relationshipStatus: "candidate-component",
        confidence: "low",
        reasons: [
          "The target resolved to one element in the same document snapshot.",
          `${technologyName(localMatch.technologyId)} was detected at page level and a local DOM marker matched on the target or an ancestor.`,
          "This is a candidate component association, not verified ownership or a causal claim."
        ],
        evidenceRefs: [
          localMatch.evidenceRef,
          domEvidenceRef,
          semanticEvidenceRef,
          ...(exposure?.detectedTechnologies.find((tech) => tech.technologyId === localMatch.technologyId)?.evidenceRefs ?? [])
        ].filter(Boolean),
        reviewed: null,
        limitations: [
          "Matching markup and a CSS prefix alone are not treated as ownership verification."
        ]
      });
    }

    const localContentCandidateId = addSourceCandidate({
      sourceCandidateId: `source:local-content:${sha(JSON.stringify([url, documentHash]))}`,
      kind: "local-content",
      label: "Local page content, theme override or configuration (unproven alternative)",
      technologyId: null,
      scope: "page",
      ownershipEstablished: false,
      source: { project: null, package: null, sourceLink: null, versionRange: null },
      limitations: ["This is an alternative hypothesis for local content, a theme override or configuration; it is not a confirmed source."]
    });
    const localContentHypothesis = {
      hypothesisId: `source-hypothesis:${sha(JSON.stringify([runId, observationId, localContentCandidateId]))}`,
      observationId,
      sourceCandidateId: localContentCandidateId,
      relationshipStatus: "unknown",
      confidence: "unknown",
      reasons: [
        "Local content, a theme override, configuration or another upstream source cannot be excluded from this evidence."
      ],
      evidenceRefs: localEvidenceRefs,
      reviewed: null,
      limitations: ["No local or upstream source ownership is established."]
    };
    if (contextScope !== "document") {
      localContentHypothesis.reasons.push("Top-level technology was not attributed because the target context is frame or shadow scoped.");
    }
    sourceHypotheses.push(localContentHypothesis);

    const hypothesisIds = sourceHypotheses
      .filter((hypothesis) => hypothesis.observationId === observationId)
      .map((hypothesis) => hypothesis.hypothesisId);

    observationAssociations.push({
      observationId,
      technologyObservationRef,
      url,
      engine: {
        name: engine,
        version: observation.engine?.version ?? null,
        nativeRuleId: ruleId,
        nativeRuleNamespace: engine,
        originalRuleId: observation.engine?.originalRuleId ?? null
      },
      outcome: observation.outcome ?? null,
      nativeOutcome: observation.nativeOutcome ?? null,
      rawEvidenceRef: observation.rawEvidenceRef ?? null,
      context: {
        browser: observation.testContext?.browser ?? null,
        viewport: observation.testContext?.viewport ?? null,
        colorScheme: observation.testContext?.colorScheme ?? null,
        contextKey: observation.testContext?.contextKey ?? null,
        interactionState: observation.interactionState ?? null
      },
      stateKey: stateKeyFor(observation),
      targetContext: {
        resolution: target.resolution ?? "unresolved",
        resolutionMethod: target.resolutionMethod ?? "none",
        resolvedTargetId: target.resolvedTargetId ?? null,
        documentHash,
        documentSnapshotAvailable: observation.document?.available === true,
        framePath: target.framePath ?? null,
        scope: contextScope,
        locatorType: target.locatorType ?? "none",
        specificLocator: target.specificLocator === true,
        semanticRegion,
        domContext: domEvidenceRef ? { evidenceRef: domEvidenceRef, elementTag: node?.tag ?? null } : null,
        evidenceRefs: unique(localEvidenceRefs),
        contextLimitations
      },
      componentCandidateIds: unique(localComponentMatches.map((entry) => entry.sourceCandidateId)),
      sourceHypothesisIds: hypothesisIds,
      fingerprintContext: fingerprintContextFor(observation)
    });
  }

  const allObservationCount = observationAssociations.length;
  const keptObservationAssociations = observationAssociations.slice(0, limits.maxObservations);
  const keptObservationIds = new Set(keptObservationAssociations.map((entry) => entry.observationId));
  const omittedObservationCount = allObservationCount - keptObservationAssociations.length;
  const keptHypotheses = sourceHypotheses.filter((hypothesis) => keptObservationIds.has(hypothesis.observationId));
  const keptPageExposures = pageExposures.map((exposure) => ({
    ...exposure,
    observationIds: exposure.observationIds.filter((id) => keptObservationIds.has(id))
  }));
  const usedCandidateIds = new Set(keptHypotheses.map((hypothesis) => hypothesis.sourceCandidateId));
  const keptSourceCandidates = [...sourceCandidateById.values()].filter((candidate) => usedCandidateIds.has(candidate.sourceCandidateId));
  const keptComponentCandidates = [...componentCandidateMap.values()]
    .filter((candidate) => usedCandidateIds.has(candidate.componentCandidateId))
    .map((candidate) => ({
      ...candidate,
      observationIds: candidate.observationIds.filter((id) => keptObservationIds.has(id))
    }));

  // Candidate groups are a lead for investigation, never a merge of
  // observations. Different component candidates with the same rule remain
  // separate groups.
  const groupMap = new Map();
  for (const observation of keptObservationAssociations) {
    const observationHypotheses = keptHypotheses.filter((hypothesis) =>
      hypothesis.observationId === observation.observationId
    );
    for (const hypothesis of observationHypotheses) {
      if (hypothesis.relationshipStatus !== "candidate-component") continue;
      const candidate = sourceCandidateById.get(hypothesis.sourceCandidateId);
      if (!candidate || candidate.kind !== "local-component") continue;
      const mechanism = mechanismFor(
        observation.engine.name,
        observation.engine.nativeRuleId,
        mechanismCache
      );
      const groupKey = sha(JSON.stringify([hypothesis.sourceCandidateId, mechanism.key]));
      const group = groupMap.get(groupKey) ?? {
        groupId: `technology-candidate-group:${groupKey.slice(0, 24)}`,
        sourceCandidateId: hypothesis.sourceCandidateId,
        componentCandidateId: hypothesis.sourceCandidateId,
        componentLabel: candidate.label,
        technologyId: candidate.technologyId,
        mechanism,
        status: "candidate-group-only",
        ownershipEstablished: false,
        observationIds: [],
        pages: [],
        sites: [],
        stateKeys: [],
        limitations: [
          "A shared component candidate is a lead for evaluation, not proof of upstream ownership or causation.",
          "Observations are linked by ID, never merged; different components with the same rule remain separate groups."
        ]
      };
      if (!group.observationIds.includes(observation.observationId)) group.observationIds.push(observation.observationId);
      if (!group.pages.includes(observation.url)) group.pages.push(observation.url);
      const origin = originOf(observation.url);
      if (origin && !group.sites.includes(origin)) group.sites.push(origin);
      if (!group.stateKeys.includes(observation.stateKey)) group.stateKeys.push(observation.stateKey);
      groupMap.set(groupKey, group);
    }
  }
  const candidateGroups = [...groupMap.values()]
    .map((group) => ({
      ...group,
      observationCount: group.observationIds.length,
      pageCount: group.pages.length,
      siteCount: group.sites.length,
      stateCount: group.stateKeys.length
    }))
    .sort((a, b) => b.siteCount - a.siteCount
      || b.observationCount - a.observationCount
      || a.groupId.localeCompare(b.groupId));

  const highLeveragePatterns = candidateGroups.slice(0, 10).map((group) => ({
    groupId: group.groupId,
    componentLabel: group.componentLabel,
    technologyId: group.technologyId,
    mechanismLabel: group.mechanism.label,
    siteCount: group.siteCount,
    observationCount: group.observationCount,
    observationIds: group.observationIds.slice(0, 5),
    additionalObservationCount: Math.max(0, group.observationIds.length - 5),
    note: "Candidate group for investigation, not a finding merge or ownership claim."
  }));

  const technologiesSummary = [];
  for (const technology of TECHNOLOGY_SIGNATURE_CATALOGUE.technologies) {
    const pages = keptPageExposures.filter((exposure) =>
      exposure.detectedTechnologies.some((entry) => entry.technologyId === technology.id)
    );
    if (pages.length === 0) continue;
    const observationCount = pages.reduce((total, exposure) => total + exposure.observationIds.length, 0);
    technologiesSummary.push({
      technologyId: technology.id,
      name: technology.name,
      kind: technology.kind,
      pages: pages.length,
      observationsOnDetectedPages: observationCount
    });
  }
  technologiesSummary.sort((a, b) => b.pages - a.pages || a.name.localeCompare(b.name));

  const evidenceLimitHit = evidenceLimitReached ? safeEvidence.length >= limits.maxEvidenceEntries : false;
  const truncated = omittedObservationCount > 0
    || omittedPageTechnologies > 0
    || omittedPageSignals > 0
    || evidenceLimitHit;
  const hypothesisStatusCounts = Object.fromEntries(
    SOURCE_HYPOTHESIS_STATUSES.map((status) => [status, 0])
  );
  for (const hypothesis of keptHypotheses) {
    hypothesisStatusCounts[hypothesis.relationshipStatus] = (hypothesisStatusCounts[hypothesis.relationshipStatus] ?? 0) + 1;
  }
  const observationsByEngine = {};
  for (const observation of keptObservationAssociations) {
    observationsByEngine[observation.engine.name] = (observationsByEngine[observation.engine.name] ?? 0) + 1;
  }
  const sourceObservationCountByEngine = {};
  for (const observation of sourceObservations) {
    const engine = observation.engine?.name ?? "unknown";
    sourceObservationCountByEngine[engine] = (sourceObservationCountByEngine[engine] ?? 0) + 1;
  }
  const documentsWithSnapshots = orderedDocuments.filter((document, index) => {
    const exposure = pageExposures[index];
    return exposure?.snapshotAvailable === true;
  }).length;
  const documentsTruncated = pageExposures.filter((exposure) => exposure.snapshotTruncated).length;

  const summaryCounts = {
    pages: keptPageExposures.length,
    pagesDetected: keptPageExposures.filter((exposure) => exposure.status === "detected").length,
    pagesUnknown: keptPageExposures.filter((exposure) => exposure.status === "unknown").length,
    pagesUnobserved: keptPageExposures.filter((exposure) => exposure.status === "unobserved").length,
    observations: keptObservationAssociations.length,
    observationsWithTechnologyObservationRef: keptObservationAssociations.filter((entry) => entry.technologyObservationRef).length,
    observationsUnresolvedTarget: keptObservationAssociations.filter((entry) => entry.targetContext.resolution !== "resolved").length,
    observationsWithTargetContext: keptObservationAssociations.filter((entry) => entry.targetContext.domContext).length,
    componentCandidates: keptComponentCandidates.length,
    sourceCandidates: keptSourceCandidates.length,
    sourceHypotheses: keptHypotheses.length,
    candidateGroups: candidateGroups.length,
    technologies: technologiesSummary
  };

  const artifactStatus = summaryCounts.pages === 0
    ? "empty"
    : (truncated || summaryCounts.pagesUnobserved > 0) ? "partial" : "complete";

  const engineExecution = scan.engineExecution ?? summary.engineExecution ?? null;
  const engineVersions = scan.engineVersions ?? summary.engineVersions ?? {};
  const artifact = {
    schemaVersion: TECHNOLOGY_OBSERVATION_SCHEMA_VERSION,
    status: artifactStatus,
    generatedAt: effectiveGeneratedAt,
    synthetic: synthetic === true,
    detector: {
      id: "open-scans-technology-observation",
      version: TECHNOLOGY_DETECTOR_VERSION,
      signatureCatalogueVersion: TECHNOLOGY_SIGNATURE_CATALOGUE_VERSION,
      signatureCatalogueDigest: TECHNOLOGY_SIGNATURE_CATALOGUE_DIGEST,
      signatureCount: TECHNOLOGY_SIGNATURE_CATALOGUE.technologies.reduce((sum, tech) => sum + (tech.signals?.length ?? 0), 0),
      source: TECHNOLOGY_DETECTOR_SOURCE,
      networkRequests: 0,
      browserLaunches: 0,
      scriptInteraction: false,
      userOrDeviceFingerprinting: false
    },
    source: {
      reportArtifact: "report.json",
      observationsArtifact: "observations.json",
      technologyArtifact: "technology-observations.json",
      observationsSchemaVersion: observations.schemaVersion ?? OBSERVATION_SCHEMA_VERSION,
      observationsGeneratedAt: observations.generatedAt ?? null,
      reportScannedAt: summary.scannedAt ?? scanDate,
      issueNumber,
      scanTitle: summary.scanTitle ?? observations.scanTitle ?? null
    },
    scope: {
      scannedAt: scanDate,
      scanContext: summary.scanContext ?? scan.scanContext ?? null,
      requestedEngines: scan.enginesRequested ?? summary.engines ?? [],
      sites: unique(pageExposures.map((exposure) => originOf(exposure.url)).filter(Boolean)),
      documents: orderedDocuments.map((document, index) => ({
        url: document.url,
        documentHash: document.documentHash ?? null,
        snapshotAvailable: pageExposures[index]?.snapshotAvailable ?? false,
        status: pageExposures[index]?.status ?? "unobserved"
      }))
    },
    pageExposures: keptPageExposures,
    observations: keptObservationAssociations,
    componentCandidates: keptComponentCandidates,
    sourceCandidates: keptSourceCandidates,
    sourceHypotheses: keptHypotheses,
    candidateGroups,
    safeEvidence,
    summary: summaryCounts,
    highLeveragePatterns,
    coverage: {
      sourceObservations: sourceObservations.length,
      includedObservations: keptObservationAssociations.length,
      omittedObservations: omittedObservationCount,
      observationsByEngine,
      sourceObservationCountByEngine,
      documents: {
        total: orderedDocuments.length,
        withCapturedSnapshot: documentsWithSnapshots,
        snapshotUnavailable: orderedDocuments.length - documentsWithSnapshots,
        snapshotTruncated: documentsTruncated,
        snapshotHashMismatches
      },
      engines: {
        requested: scan.enginesRequested ?? summary.engines ?? [],
        versions: engineVersions,
        execution: engineExecution
      },
      statusValues: [...SOURCE_HYPOTHESIS_STATUSES],
      omittedObservationByEngine: countOmittedByEngine(observationAssociations.slice(limits.maxObservations)),
      note: "Only existing rendered HTML was read. No extra network request, script interaction, browser launch or device fingerprinting occurred."
    },
    caps: {
      limits,
      evidenceEntries: {
        max: limits.maxEvidenceEntries,
        used: safeEvidence.length,
        limitReached: evidenceLimitHit
      },
      pageTechnologiesOmitted: omittedPageTechnologies,
      pageSignalsOmitted: omittedPageSignals,
      observations: {
        max: limits.maxObservations,
        candidates: allObservationCount,
        included: keptObservationAssociations.length,
        omitted: omittedObservationCount
      },
      truncated
    },
    reconciliation: {
      everyIncludedObservationHasTechnologyObservationRef: keptObservationAssociations.every((entry) => Boolean(entry.technologyObservationRef)),
      everyIncludedObservationHasSourceHypothesisIds: keptObservationAssociations.every((entry) => entry.sourceHypothesisIds.length > 0),
      everyHypothesisReferencesAKnownSourceCandidate: keptHypotheses.every((hypothesis) => sourceCandidateById.has(hypothesis.sourceCandidateId)),
      everyComponentCandidateIsAKeptSourceCandidate: keptComponentCandidates.every((candidate) => usedCandidateIds.has(candidate.componentCandidateId)),
      observationsAccountedFor: keptObservationAssociations.length + omittedObservationCount === sourceObservations.length,
      noObservationMerge: true,
      note: "Source observations remain separate records. Candidate groups link observation IDs; they never replace or merge them."
    },
    limitations: [
      "Technology detection uses already-captured rendered HTML; it cannot see a framework bundle that never produced page markup, a server-only technology or a blocked page that had no snapshot.",
      "Page-level exposure is not component ownership or causation. Candidate-component statuses are low-confidence hypotheses.",
      "Signatures are original project curation, not a complete Wappalyzer/HTTPArchive corpus; no vendor/fleet list was hardcoded.",
      "Only catalogue signals that are safe to disclose are recorded. Inline script bodies, cookies, auth values and raw HTML are not stored in this artifact.",
      "No adapter emits human-confirmed source statuses here; reproduced/confirmed/rejected require reviewed evidence and are not auto-generated.",
      "Caps bound page technology count, signals per technology, ancestors, class tokens, total observations and safe-evidence entries; see caps.",
      "The same site/state repeated does not increase distinct sites in candidate groups; full fleet statistics belong in Vital Core."
    ]
  };
  return artifact;
}

function technologyName(technologyId) {
  return TECHNOLOGY_BY_ID.get(technologyId)?.name ?? technologyId;
}

function countOmittedByEngine(omitted) {
  const result = {};
  for (const entry of omitted) {
    const engine = entry?.engine?.name ?? "unknown";
    result[engine] = (result[engine] ?? 0) + 1;
  }
  return result;
}

/**
 * Write the optional technology evidence artifact. The report remains the
 * authoritative source; this function fails visibly rather than altering it.
 *
 * @param {string} outputDir
 * @param {object} artifact
 */
export function writeTechnologyObservationArtifact(outputDir, artifact) {
  mkdirSync(outputDir, { recursive: true });
  const path = join(outputDir, "technology-observations.json");
  const text = JSON.stringify(artifact, null, 2) + "\n";
  writeFileSync(path, text, "utf8");
  return { path, bytes: Buffer.byteLength(text, "utf8") };
}
