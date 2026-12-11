/**
 * Longitudinal comparison of conforming-control evidence.
 *
 * This module reads two existing reference-comparison artifacts. It does not
 * run a scan, create a second archive or derive a rate. A change is attributed
 * to a confounder (reference revision, expectation, engine version, mapping,
 * browser environment, interaction state) before anything is called resolved.
 *
 * "No longer reported" is not "fixed". A false-positive resolution requires
 * an independently reviewed conclusion and comparable retest evidence.
 *
 * @module control-history
 */

export const CONTROL_HISTORY_VERSION = "control-history/1";

export const CONTROL_CHANGE_STATUSES = Object.freeze([
  "unchanged",
  "status-changed",
  "new-comparison",
  "not-observed-in-current",
  "insufficient-comparability"
]);

export const CONTROL_RESOLUTION_STATUSES = Object.freeze([
  "resolved-false-positive",
  "not-established",
  "reference-changed",
  "engine-changed",
  "environment-changed",
  "mapping-changed",
  "review-required"
]);

function engineName(comparison) {
  return comparison?.observation?.engine?.name ?? "unknown";
}

function keyFor(comparison) {
  return [
    comparison?.expectation?.controlId ?? comparison?.expectation?.sourceId ?? comparison?.expectation?.id ?? "unknown",
    comparison?.expectation?.id ?? "unknown",
    engineName(comparison)
  ].join("|");
}

function comparableContext(comparison) {
  const context = comparison?.observation?.testContext ?? {};
  return JSON.stringify({
    browser: context.browser ?? null,
    viewport: context.viewport ?? null,
    colorScheme: context.colorScheme ?? null
  });
}

/**
 * Compare two `open-scans-reference-comparison/1` artifacts.
 *
 * @param {{previous: object|null, current: object}} input
 */
export function compareControlEvidence({ previous = null, current } = {}) {
  if (!current || typeof current !== "object") {
    throw new Error("A current reference comparison is required");
  }
  if (!previous) {
    return {
      schemaVersion: CONTROL_HISTORY_VERSION,
      generatedAt: new Date().toISOString(),
      baseline: true,
      changes: [],
      counts: {
        comparable: 0,
        changed: 0,
        resolvedFalsePositives: 0,
        unresolved: current.comparisons?.length ?? 0
      },
      caveat:
        "This is the first control comparison. Nothing is resolved; a baseline is not evidence of improvement."
    };
  }

  const previousByKey = new Map((previous.comparisons ?? []).map((entry) => [keyFor(entry), entry]));
  const currentByKey = new Map((current.comparisons ?? []).map((entry) => [keyFor(entry), entry]));
  const changes = [];

  for (const [key, currentEntry] of currentByKey.entries()) {
    const previousEntry = previousByKey.get(key);
    if (!previousEntry) {
      changes.push({
        key,
        controlId: currentEntry.expectation?.controlId ?? null,
        expectationId: currentEntry.expectation?.id ?? null,
        engine: engineName(currentEntry),
        status: "new-comparison",
        previousStatus: null,
        currentStatus: currentEntry.status,
        resolution: "not-established",
        confounders: [],
        note: "No comparable previous comparison. This is not an improvement or a regression."
      });
      continue;
    }

    const confounders = [];
    if (previousEntry.referenceDigest && currentEntry.referenceDigest &&
        previousEntry.referenceDigest !== currentEntry.referenceDigest) {
      confounders.push({ kind: "reference-revision-changed", detail: "reference digest differs" });
    }
    if (previousEntry.expectation?.expected !== currentEntry.expectation?.expected) {
      confounders.push({
        kind: "expectation-changed",
        detail: `${previousEntry.expectation?.expected} -> ${currentEntry.expectation?.expected}`
      });
    }
    if (previousEntry.observation?.engine?.version !== currentEntry.observation?.engine?.version) {
      confounders.push({
        kind: "engine-version-changed",
        detail: `${previousEntry.observation?.engine?.version ?? "unknown"} -> ${currentEntry.observation?.engine?.version ?? "unknown"}`
      });
    }
    if (comparableContext(previousEntry) !== comparableContext(currentEntry)) {
      confounders.push({ kind: "environment-changed", detail: "browser context differs" });
    }
    if (previousEntry.match?.mappingStatus !== currentEntry.match?.mappingStatus) {
      confounders.push({
        kind: "mapping-changed",
        detail: `${previousEntry.match?.mappingStatus} -> ${currentEntry.match?.mappingStatus}`
      });
    }
    if ((previousEntry.observation?.interactionState ?? null) !== (currentEntry.observation?.interactionState ?? null)) {
      confounders.push({ kind: "interaction-state-changed", detail: "interaction state differs or was not recorded" });
    }
    if ((previousEntry.observation?.target?.nativeLocator ?? null) !== (currentEntry.observation?.target?.nativeLocator ?? null)) {
      confounders.push({ kind: "locator-changed", detail: "target locator differs" });
    }

    const status = previousEntry.status === currentEntry.status ? "unchanged" : "status-changed";
    let resolution = "not-established";
    if (confounders.some((item) => item.kind === "reference-revision-changed" || item.kind === "expectation-changed")) {
      resolution = "reference-changed";
    } else if (confounders.some((item) => item.kind === "engine-version-changed")) {
      resolution = "engine-changed";
    } else if (confounders.some((item) => item.kind === "environment-changed" || item.kind === "interaction-state-changed")) {
      resolution = "environment-changed";
    } else if (confounders.some((item) => item.kind === "mapping-changed")) {
      resolution = "mapping-changed";
    }

    if (
      resolution === "not-established" &&
      previousEntry.status === "suspected-false-positive" &&
      ["consistent-non-reporting", "consistent-with-expectation", "consistent-explicit-pass"].includes(currentEntry.status) &&
      currentEntry.reviewStatus === "reviewed" &&
      currentEntry.reviewedConclusion === "confirmed-false-positive"
    ) {
      resolution = "resolved-false-positive";
    } else if (resolution === "not-established" && status === "status-changed") {
      resolution = "review-required";
    }

    changes.push({
      key,
      controlId: currentEntry.expectation?.controlId ?? null,
      expectationId: currentEntry.expectation?.id ?? null,
      engine: engineName(currentEntry),
      status,
      previousStatus: previousEntry.status,
      currentStatus: currentEntry.status,
      resolution,
      confounders,
      note: resolution === "resolved-false-positive"
        ? "A current review is bound to comparable evidence and the previously suspected incorrect finding is not reported."
        : "A change in reporting is not a fix. Establish the reference revision, engine version, environment and review evidence first."
    });
  }

  for (const [key, previousEntry] of previousByKey.entries()) {
    if (currentByKey.has(key)) continue;
    changes.push({
      key,
      controlId: previousEntry.expectation?.controlId ?? null,
      expectationId: previousEntry.expectation?.id ?? null,
      engine: engineName(previousEntry),
      status: "not-observed-in-current",
      previousStatus: previousEntry.status,
      currentStatus: "not-observed",
      resolution: "review-required",
      confounders: previousEntry.referenceDigest && current.reference?.referenceDigest &&
        previousEntry.referenceDigest !== current.reference.referenceDigest
        ? [{ kind: "reference-revision-changed", detail: "reference digest differs" }]
        : [],
      note: "The expectation is no longer observed. This is not a fix; the execution may have been incomplete."
    });
  }

  const byStatus = Object.fromEntries(CONTROL_CHANGE_STATUSES.map((status) => [status, 0]));
  const byResolution = Object.fromEntries(CONTROL_RESOLUTION_STATUSES.map((status) => [status, 0]));
  for (const change of changes) {
    byStatus[change.status] = (byStatus[change.status] ?? 0) + 1;
    byResolution[change.resolution] = (byResolution[change.resolution] ?? 0) + 1;
  }

  return {
    schemaVersion: CONTROL_HISTORY_VERSION,
    generatedAt: new Date().toISOString(),
    baseline: false,
    previousReferenceDigest: previous.reference?.referenceDigest ?? previous.reference?.datasetDigest ?? null,
    currentReferenceDigest: current.reference?.referenceDigest ?? current.reference?.datasetDigest ?? null,
    changes,
    counts: {
      comparable: changes.length,
      changed: changes.filter((change) => change.status !== "unchanged").length,
      resolvedFalsePositives: changes.filter((change) => change.resolution === "resolved-false-positive").length,
      unresolved: changes.filter((change) => change.resolution !== "resolved-false-positive").length,
      byStatus,
      byResolution
    },
    caveat:
      "A resolved false positive requires an independently reviewed conclusion bound to comparable evidence. " +
      "Fewer reported findings alone do not establish resolution or preserved detection."
  };
}

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function renderControlHistoryMarkdown(history) {
  const lines = [
    "## Control evidence over time",
    "",
    history.caveat,
    "",
    `- Comparable controls: ${history.counts.comparable}`,
    `- Changed: ${history.counts.changed}`,
    `- Resolved false positives: ${history.counts.resolvedFalsePositives}`,
    `- Unresolved: ${history.counts.unresolved}`,
    ""
  ];
  if (!history.changes.length) {
    lines.push("No comparable control evidence was recorded. This is not evidence that nothing changed.");
    return lines.join("\n");
  }
  lines.push("| Control | Engine | Previous | Current | Change | Resolution | Confounders |");
  lines.push("| :--- | :--- | :--- | :--- | :--- | :--- | :--- |");
  for (const change of history.changes) {
    lines.push(`| ${change.controlId ?? change.expectationId} | ${change.engine} | ${change.previousStatus ?? "—"} | ${change.currentStatus} | ${change.status} | ${change.resolution} | ${change.confounders.map((item) => item.kind).join(", ") || "none recorded"} |`);
  }
  return lines.join("\n");
}

export function renderControlHistoryHtml(history) {
  const rows = history.changes.map((change) => `<tr>
    <th scope="row">${esc(change.controlId ?? change.expectationId)}</th>
    <td>${esc(change.engine)}</td>
    <td>${esc(change.previousStatus ?? "—")}</td>
    <td>${esc(change.currentStatus)}</td>
    <td>${esc(change.status)}</td>
    <td>${esc(change.resolution)}</td>
    <td>${esc(change.confounders.map((item) => item.kind).join(", ") || "none recorded")}</td>
  </tr>`).join("\n");

  return `<section id="control-history" aria-labelledby="control-history-heading">
    <h2 id="control-history-heading">Control evidence over time</h2>
    <p>${esc(history.caveat)}</p>
    <dl class="scan-summary">
      <div><dt>Comparable controls</dt><dd>${history.counts.comparable}</dd></div>
      <div><dt>Changed</dt><dd>${history.counts.changed}</dd></div>
      <div><dt>Resolved false positives</dt><dd>${history.counts.resolvedFalsePositives}</dd></div>
      <div><dt>Unresolved</dt><dd>${history.counts.unresolved}</dd></div>
    </dl>
    ${history.changes.length === 0
      ? "<p>No comparable control evidence was recorded. This is not evidence that nothing changed.</p>"
      : `<div class="table-scroll"><table>
          <caption>Control evidence compared across two reference-comparison artifacts</caption>
          <thead><tr><th scope="col">Control</th><th scope="col">Engine</th><th scope="col">Previous</th><th scope="col">Current</th><th scope="col">Change</th><th scope="col">Resolution</th><th scope="col">Confounders</th></tr></thead>
          <tbody>${rows}</tbody>
        </table></div>`}
  </section>`;
}
