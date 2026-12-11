/**
 * Longitudinal view of reviewed incorrect findings and their resolution.
 *
 * This is a view over evidence that already exists; it does not rerun scans or
 * create a second observation schema. A resolved discrepancy is not
 * automatically an engine bug fix: it can be an Open Scans integration,
 * mapping, fixture-expectation or reporting-policy correction.
 *
 * @module false-positive-history
 */

export const FALSE_POSITIVE_HISTORY_VERSION = "false-positive-history/1";

export const RESOLUTION_STATUSES = Object.freeze([
  "resolved-upstream-engine-issue",
  "corrected-open-scans-integration",
  "corrected-mapping",
  "corrected-fixture-expectation",
  "changed-reporting-policy",
  "unresolved-discrepancy"
]);

export const RESOLUTION_LABELS = Object.freeze({
  "resolved-upstream-engine-issue": "Resolved upstream engine issue",
  "corrected-open-scans-integration": "Corrected Open Scans integration",
  "corrected-mapping": "Corrected mapping",
  "corrected-fixture-expectation": "Corrected fixture expectation",
  "changed-reporting-policy": "Changed reporting policy",
  "unresolved-discrepancy": "Unresolved discrepancy"
});

export function validateFalsePositiveRecord(record) {
  const errors = [];
  if (!record || typeof record !== "object") return ["record must be an object"];
  if (!record.id) errors.push("id is required");
  if (!record.referenceExpectation) errors.push("referenceExpectation is required");
  if (!record.review?.conclusion) errors.push("review.conclusion is required");
  if (!record.review?.evidenceRefs?.length) errors.push("review.evidenceRefs must include at least one reference");
  if (!RESOLUTION_STATUSES.includes(record.resolution?.status)) {
    errors.push(`resolution.status must be one of ${RESOLUTION_STATUSES.join(", ")}`);
  }
  if (record.resolution?.status !== "unresolved-discrepancy" &&
      !record.resolution?.firstVerifiedResolvedVersion) {
    errors.push("a resolved record needs firstVerifiedResolvedVersion");
  }
  return errors;
}

function latestVersion(observations = []) {
  return observations
    .map((observation) => observation.engineVersion)
    .filter(Boolean)
    .sort()
    .at(-1) ?? null;
}

/**
 * @param {{records: object[]}} input
 */
export function buildFalsePositiveHistory({ records = [] } = {}) {
  const items = records.map((record) => {
    const errors = validateFalsePositiveRecord(record);
    if (errors.length > 0) {
      throw new Error(`Invalid false-positive history record ${record?.id ?? "(unknown)"}: ${errors.join("; ")}`);
    }
    return {
      id: record.id,
      title: record.title ?? record.id,
      engine: record.engine ?? null,
      ruleId: record.ruleId ?? null,
      url: record.url ?? null,
      locator: record.locator ?? null,
      referenceExpectation: record.referenceExpectation,
      originalObservation: record.originalObservation ?? null,
      firstObservedEngineVersion: record.firstObservedEngineVersion ?? null,
      lastObservedEngineVersion: record.lastObservedEngineVersion ?? latestVersion(record.observations),
      review: {
        conclusion: record.review.conclusion,
        rationale: record.review.rationale ?? null,
        author: record.review.author ?? null,
        date: record.review.date ?? null,
        evidenceRefs: [...record.review.evidenceRefs]
      },
      upstreamIssue: record.upstreamIssue ?? null,
      resolution: {
        status: record.resolution.status,
        firstVerifiedResolvedVersion: record.resolution.firstVerifiedResolvedVersion ?? null,
        retestEvidence: record.resolution.retestEvidence ?? null,
        fixtureOrConfigurationChanges: record.resolution.fixtureOrConfigurationChanges ?? []
      }
    };
  }).sort((a, b) => a.id.localeCompare(b.id));

  const byStatus = Object.fromEntries(RESOLUTION_STATUSES.map((status) => [status, 0]));
  for (const item of items) byStatus[item.resolution.status] += 1;

  return {
    schemaVersion: FALSE_POSITIVE_HISTORY_VERSION,
    generatedAt: new Date().toISOString(),
    counts: {
      total: items.length,
      resolved: items.filter((item) => item.resolution.status !== "unresolved-discrepancy").length,
      unresolved: items.filter((item) => item.resolution.status === "unresolved-discrepancy").length,
      byStatus
    },
    caveat:
      "A resolved discrepancy is not automatically an engine bug fix. The resolution category records where the correction was made.",
    items
  };
}

function escapeMarkdown(value) {
  return String(value ?? "").replaceAll("|", "\\|").replaceAll("\n", " ");
}

export function renderFalsePositiveHistoryMarkdown(history) {
  if (!history) return "";
  const lines = [
    "## Reviewed incorrect findings and resolution history",
    "",
    history.caveat,
    "",
    `- Reviewed records: ${history.counts.total}`,
    `- Resolved: ${history.counts.resolved}`,
    `- Unresolved: ${history.counts.unresolved}`,
    ""
  ];
  if (history.items.length === 0) {
    lines.push("No reviewed incorrect finding is recorded. This is not evidence that no false positive exists.");
    return lines.join("\n");
  }
  lines.push("| Finding | Engine / rule | First observed | Last observed | Resolution | Resolved in |");
  lines.push("| :--- | :--- | :--- | :--- | :--- | :--- |");
  for (const item of history.items) {
    lines.push(
      `| ${escapeMarkdown(item.title)} | ${escapeMarkdown(item.engine ?? "unknown")} / ${escapeMarkdown(item.ruleId ?? "unknown")} | ` +
      `${escapeMarkdown(item.firstObservedEngineVersion ?? "unknown")} | ${escapeMarkdown(item.lastObservedEngineVersion ?? "unknown")} | ` +
      `${escapeMarkdown(RESOLUTION_LABELS[item.resolution.status])} | ${escapeMarkdown(item.resolution.firstVerifiedResolvedVersion ?? "—")} |`
    );
  }
  return lines.join("\n");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function renderFalsePositiveHistoryHtml(history) {
  if (!history) return "";
  const rows = history.items.map((item) => `<tr>
    <th scope="row">${escapeHtml(item.title)}</th>
    <td>${escapeHtml(item.engine ?? "unknown")} <span class="data-note">${escapeHtml(item.ruleId ?? "unknown")}</span></td>
    <td>${escapeHtml(item.firstObservedEngineVersion ?? "unknown")}</td>
    <td>${escapeHtml(item.lastObservedEngineVersion ?? "unknown")}</td>
    <td>${escapeHtml(RESOLUTION_LABELS[item.resolution.status])}</td>
    <td>${escapeHtml(item.resolution.firstVerifiedResolvedVersion ?? "—")}</td>
  </tr>`).join("\n");

  return `<section id="false-positive-history" aria-labelledby="false-positive-history-heading">
    <h2 id="false-positive-history-heading">Reviewed incorrect findings and resolution history</h2>
    <p>${escapeHtml(history.caveat)}</p>
    <p>Reviewed records: ${history.counts.total}; resolved: ${history.counts.resolved}; unresolved: ${history.counts.unresolved}.</p>
    ${history.items.length === 0
      ? "<p>No reviewed incorrect finding is recorded. This is not evidence that no false positive exists.</p>"
      : `<div class="table-scroll"><table>
          <caption>Reviewed incorrect findings by first and last observed engine version</caption>
          <thead><tr><th scope="col">Finding</th><th scope="col">Engine / rule</th><th scope="col">First observed</th><th scope="col">Last observed</th><th scope="col">Resolution</th><th scope="col">Resolved in</th></tr></thead>
          <tbody>${rows}</tbody>
        </table></div>`}
  </section>`;
}
