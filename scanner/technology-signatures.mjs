/**
 * Versioned technology signal catalogue.
 *
 * The catalogue lives in `scanner/data/technology-signatures.json`. It is
 * original Open Scans curation; no HTTPArchive/Wappalyzer corpus, vendor list
 * or fleet-specific list was copied. The same catalogue feeds the legacy
 * technology-context display summary and the opt-in technology-observation
 * detector, so there is one compatible source of signatures.
 *
 * A signature match is a page-level indicator, not proof that a technology
 * owns a finding. New evidence code must not use a signal marked
 * `excludedFromObservation: true` (for example a generic JS global).
 *
 * @module technology-signatures
 */
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

export const TECHNOLOGY_SIGNATURE_CATALOGUE_SCHEMA_VERSION = "open-scans-technology-signature-catalogue/1";

export const TECHNOLOGY_SIGNATURE_CATALOGUE = Object.freeze(
  JSON.parse(readFileSync(new URL("./data/technology-signatures.json", import.meta.url), "utf8"))
);

export const TECHNOLOGY_SIGNATURE_CATALOGUE_VERSION =
  `${TECHNOLOGY_SIGNATURE_CATALOGUE.schemaVersion}@${TECHNOLOGY_SIGNATURE_CATALOGUE.revision}`;

export const TECHNOLOGY_SIGNATURE_CATALOGUE_DIGEST = createHash("sha256")
  .update(JSON.stringify(TECHNOLOGY_SIGNATURE_CATALOGUE))
  .digest("hex");

export const TECHNOLOGY_SIGNATURE_COUNT = TECHNOLOGY_SIGNATURE_CATALOGUE.technologies
  .reduce((total, technology) => total + (technology.signals?.length ?? 0), 0);

/**
 * Build the older, ordered regex view used by the report's lightweight
 * technology-context display. Keeping this mapping here avoids a second
 * incompatible catalogue.
 *
 * @returns {object[]}
 */
export function legacyTechnologyContextSignals() {
  return TECHNOLOGY_SIGNATURE_CATALOGUE.technologies
    .filter((technology) => technology.legacyContext)
    .slice()
    .sort((a, b) => (a.legacyContext.order ?? 999) - (b.legacyContext.order ?? 999))
    .map((technology) => {
      const byId = new Map((technology.signals ?? []).map((signal) => [signal.id, signal]));
      const identity = [];
      for (const signalId of technology.legacyContext.identitySignalIds ?? []) {
        const signal = byId.get(signalId);
        if (!signal?.legacyRegex) continue;
        identity.push({
          id: signal.id,
          pattern: new RegExp(signal.legacyRegex, "i"),
          description: signal.description
        });
      }
      return {
        technology: technology.name,
        identity,
        versionPatterns: (technology.legacyContext.versionPatterns ?? []).map((pattern) => new RegExp(pattern, "i")),
        retrieval: { framework: technology.legacyContext.retrievalFramework }
      };
    });
}
