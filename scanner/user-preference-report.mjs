/**
 * Derive and render the additive, page-counted user-preference evidence report
 * summary. Counts describe distinct pages in the optional passive scope. They
 * are not a score, conformance result, failure count or support claim.
 *
 * @module user-preference-report
 */
import { USER_PREFERENCE_REGISTRY } from "./user-preference-evidence.mjs";
import { validateUserPreferenceEvidenceCollection } from "./user-preference-passive.mjs";

export const USER_PREFERENCE_EVIDENCE_REPORT_SCHEMA_VERSION =
  "user-preference-evidence-report/1";
export const USER_PREFERENCE_EVIDENCE_REPORT_ARTIFACT = "user-preference-evidence.json";

const OUTCOMES = Object.freeze([
  "observed",
  "not-observed",
  "partial",
  "not-run",
  "unsupported",
  "error",
  "not-applicable"
]);

const INCOMPLETE_OUTCOMES = new Set(["partial", "not-run", "unsupported", "error"]);
const SIGNAL_KINDS = Object.freeze(
  USER_PREFERENCE_REGISTRY.vocabulary.signalKinds.map((entry) => entry.id)
);
const DISPLAY_SIGNAL_KINDS = new Set(["implementation", "override-candidate", "weak-signal"]);

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function escapeMarkdown(value) {
  return String(value ?? "")
    .replace(/\\/g, "\\\\")
    .replace(/([`*_{}[\]()<>#|])/g, "\\$1")
    .replace(/\r?\n/g, " ");
}

function countObject(keys) {
  return Object.fromEntries(keys.map((key) => [key, 0]));
}

function addSetCount(target, key, value) {
  if (!target.has(key)) target.set(key, new Set());
  target.get(key).add(value);
}

function countsFromSets(keys, sets) {
  return Object.fromEntries(keys.map((key) => [key, sets.get(key)?.size ?? 0]));
}

/**
 * Build the report summary from the already-validated standalone collection.
 * The function is pure and only counts distinct pages; it never creates a
 * percentage, score or per-page verdict.
 */
export function buildUserPreferenceEvidenceReportSummary(collection, { artifactBytes = null } = {}) {
  const checked = validateUserPreferenceEvidenceCollection(collection);
  if (!checked.ok) throw new Error(checked.errors.join("; "));

  const pages = collection.pages ?? [];
  const notCollected = collection.notCollected ?? [];
  const inspectionsByOutcome = countObject(OUTCOMES);
  const observationsBySignalKind = countObject(SIGNAL_KINDS);
  const byPreference = new Map(
    USER_PREFERENCE_REGISTRY.preferences.map((entry) => [
      entry.id,
      {
        label: entry.label,
        pageIndexes: new Set(),
        observations: 0,
        outcomes: new Map(),
        signalKinds: new Map()
      }
    ])
  );
  let inspectionCount = 0;
  let observationCount = 0;
  let pagesWithIncompleteInspection = 0;

  for (const [pageIndex, page] of pages.entries()) {
    let pageIncomplete = false;
    for (const inspection of page.inspections) {
      inspectionCount += 1;
      inspectionsByOutcome[inspection.outcome] += 1;
      if (INCOMPLETE_OUTCOMES.has(inspection.outcome)) pageIncomplete = true;
      const preference = byPreference.get(inspection.preferenceId);
      if (!preference) continue;
      preference.pageIndexes.add(pageIndex);
      addSetCount(preference.outcomes, inspection.outcome, pageIndex);
    }
    if (pageIncomplete) pagesWithIncompleteInspection += 1;
    for (const observation of page.observations) {
      observationCount += 1;
      observationsBySignalKind[observation.signalKind] += 1;
      const preference = byPreference.get(observation.preferenceId);
      if (!preference) continue;
      preference.pageIndexes.add(pageIndex);
      preference.observations += 1;
      addSetCount(preference.signalKinds, observation.signalKind, pageIndex);
    }
  }

  const preferences = [];
  for (const [id, preference] of byPreference) {
    if (preference.pageIndexes.size === 0) continue;
    const otherSignalPages = new Set();
    for (const [kind, pageIndexes] of preference.signalKinds) {
      if (!DISPLAY_SIGNAL_KINDS.has(kind)) {
        for (const pageIndex of pageIndexes) otherSignalPages.add(pageIndex);
      }
    }
    const incompletePages = new Set();
    for (const outcome of INCOMPLETE_OUTCOMES) {
      for (const pageIndex of preference.outcomes.get(outcome) ?? []) incompletePages.add(pageIndex);
    }
    preferences.push({
      id,
      label: preference.label,
      pagesInspected: preference.pageIndexes.size,
      observations: preference.observations,
      pagesByOutcome: countsFromSets(OUTCOMES, preference.outcomes),
      pagesWithSignalKind: countsFromSets(SIGNAL_KINDS, preference.signalKinds),
      pagesWithOtherSignal: otherSignalPages.size,
      pagesWithIncompleteInspection: incompletePages.size
    });
  }

  return {
    requested: true,
    generated: true,
    schemaVersion: USER_PREFERENCE_EVIDENCE_REPORT_SCHEMA_VERSION,
    artifact: USER_PREFERENCE_EVIDENCE_REPORT_ARTIFACT,
    artifactBytes: Number.isInteger(artifactBytes) ? artifactBytes : null,
    artifactSchemaVersion: collection.schemaVersion,
    registryVersion: collection.registryVersion,
    registryDigest: collection.registryDigest,
    collector: {
      id: collection.collector.id,
      version: collection.collector.version
    },
    coverage: {
      pagesRequested: pages.length + notCollected.length,
      pagesWithEvidence: pages.length,
      pagesNotCollected: notCollected.length,
      pagesWithIncompleteInspection,
      inspectionCount,
      inspectionsByOutcome,
      observationCount,
      observationsBySignalKind
    },
    preferences,
    limitations: [
      "Counts cover distinct result pages in the optional passive inspection scope. A page can appear in more than one signal-kind column; counts are not declaration occurrences.",
      "No signal observed means no matching signal was found in the declared inspected scope. It is not a failure, a support result, or proof of absence outside that scope.",
      "Pages in notCollected remain unknown for every preference. The full artifact carries source, coverage reasons and limits.",
      ...collection.limitations
    ]
  };
}

function outcomeSummary(coverage) {
  return OUTCOMES
    .map((outcome) => `${coverage.inspectionsByOutcome[outcome]} ${outcome.replace("-", " ")}`)
    .join("; ");
}

function signalCount(preference, kind) {
  return preference.pagesWithSignalKind?.[kind] ?? 0;
}

function reportRows(preferences) {
  return preferences.map((preference) => ({
    label: preference.label,
    id: preference.id,
    pagesInspected: preference.pagesInspected,
    implementation: signalCount(preference, "implementation"),
    overrideCandidate: signalCount(preference, "override-candidate"),
    weakSignal: signalCount(preference, "weak-signal"),
    otherSignal: preference.pagesWithOtherSignal,
    noSignal: preference.pagesByOutcome?.["not-observed"] ?? 0,
    incomplete: preference.pagesWithIncompleteInspection
  }));
}

function failureMessage(status) {
  if (status?.status !== "failed") return "";
  return `The optional passive preference evidence file was not generated; the ordinary report and findings are unchanged. This is not a clean result. ${status.error ?? "See the scan log for details."}`;
}

/**
 * Support-section markup. The caller inserts it inside the supporting
 * evidence section after action-oriented report content.
 */
export function renderUserPreferenceEvidenceHtml(status) {
  if (!status) return "";
  if (status.generated !== true) {
    if (status.status !== "failed") return "";
    return `<p class="reliability-note" role="note"><strong>User-preference evidence failed.</strong> ${escapeHtml(failureMessage(status))}</p>`;
  }

  const coverage = status.coverage;
  const rows = reportRows(status.preferences ?? []);
  return `<section id="user-preference-evidence" aria-labelledby="user-preference-evidence-heading">
        <div class="section-heading section-heading-minor">
          <h3 id="user-preference-evidence-heading" tabindex="-1">User-preference implementation evidence</h3>
          <a href="#user-preference-evidence" class="anchor-link" aria-label="Link to User-preference implementation evidence section"><span aria-hidden="true">#</span></a>
        </div>
        <p class="section-intro">
          Optional source evidence about preference-related implementation signals in the existing page inspection.
          It is research evidence, not a conformance assessment or a statement that people can use a preference successfully.
          <a href="${escapeHtml(status.artifact)}">Download user-preference-evidence.json</a> for source, coverage reasons and limits.
        </p>
        <p><strong>Pages represented:</strong> ${coverage.pagesRequested}; with evidence: ${coverage.pagesWithEvidence}; not collected: ${coverage.pagesNotCollected}; with partial or incomplete inspection: ${coverage.pagesWithIncompleteInspection}. <strong>Inspections:</strong> ${coverage.inspectionCount} (${escapeHtml(outcomeSummary(coverage))}).</p>
        <div class="table-wrapper" role="region" aria-label="User-preference evidence by preference" tabindex="0">
          <table class="common-issues-table">
            <caption>Distinct pages by preference-related signal and inspection outcome</caption>
            <thead>
              <tr>
                <th scope="col">Preference</th>
                <th scope="col">Pages inspected</th>
                <th scope="col">Implementation</th>
                <th scope="col">Override candidate</th>
                <th scope="col">Weak signal</th>
                <th scope="col">Other signals</th>
                <th scope="col">No signal</th>
                <th scope="col">Partial or incomplete</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map((row) => `<tr>
                <th scope="row">${escapeHtml(row.label)}</th>
                <td>${row.pagesInspected}</td>
                <td>${row.implementation}</td>
                <td>${row.overrideCandidate}</td>
                <td>${row.weakSignal}</td>
                <td>${row.otherSignal}</td>
                <td>${row.noSignal}</td>
                <td>${row.incomplete}</td>
              </tr>`).join("\n              ")}
            </tbody>
          </table>
        </div>
        <p class="data-note">Page counts are not declaration counts. A page can appear in more than one signal column. “No signal” covers only the declared inspected scope; it is not a failure or an absence claim. The JSON artifact is the full evidence.</p>
      </section>`;
}

/**
 * Markdown counterpart of the optional supporting-evidence section.
 */
export function renderUserPreferenceEvidenceMarkdown(status) {
  if (!status) return "";
  if (status.generated !== true) {
    if (status.status !== "failed") return "";
    return `\n\n**User-preference evidence failed:** ${escapeMarkdown(failureMessage(status))}\n`;
  }
  const coverage = status.coverage;
  const rows = reportRows(status.preferences ?? []);
  const lines = [
    "## User-preference implementation evidence",
    "",
    `Optional source evidence: [${status.artifact}](${status.artifact}). This is research evidence, not a conformance assessment or a statement that people can use a preference successfully.`,
    "",
    `Pages represented: ${coverage.pagesRequested}; with evidence: ${coverage.pagesWithEvidence}; not collected: ${coverage.pagesNotCollected}; with partial or incomplete inspection: ${coverage.pagesWithIncompleteInspection}. Inspections: ${coverage.inspectionCount} (${outcomeSummary(coverage)}).`,
    "",
    "| Preference | Pages inspected | Implementation | Override candidate | Weak signal | Other signals | No signal | Partial or incomplete |",
    "|---|---:|---:|---:|---:|---:|---:|---:|",
    ...rows.map((row) =>
      `| ${escapeMarkdown(row.label)} | ${row.pagesInspected} | ${row.implementation} | ${row.overrideCandidate} | ${row.weakSignal} | ${row.otherSignal} | ${row.noSignal} | ${row.incomplete} |`
    ),
    "",
    "Page counts are distinct, not declaration counts; a page can appear in more than one signal column. “No signal” covers only the declared inspected scope and is not a failure or an absence claim. See the JSON artifact for source, coverage reasons and limits.",
    ""
  ];
  return `\n\n${lines.join("\n")}`;
}
