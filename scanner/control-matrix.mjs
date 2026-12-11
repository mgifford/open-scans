/**
 * Conforming-control outcome matrix.
 *
 * The matrix is a view over existing comparison evidence. It does not run a
 * scan, rerun a rule or collapse the four evidence dimensions into a score.
 * Each cell reports what one engine's evidence says about one requirement of
 * one curated control, and every cell links to the supporting comparison.
 *
 * "Not reported" is not "passed". "Unsupported" is not "failed". "Not
 * executed" is not "conforming". A potential false positive is not a
 * confirmed false positive. When an engine has several observations against a
 * control, every status is preserved and the cell is marked mixed.
 *
 * @module control-matrix
 */

export const CONTROL_MATRIX_VERSION = "control-outcome-matrix/1";

export const CONTROL_CELL_STATUSES = Object.freeze([
  "consistent-with-expectation",
  "consistent-explicit-pass",
  "suspected-false-positive",
  "confirmed-false-positive",
  "potential-missed-failure",
  "consistent-non-reporting",
  "advisory",
  "needs-review",
  "mapping-review-required",
  "reference-review-required",
  "insufficient-execution-evidence",
  "unsupported",
  "not-executed",
  "execution-error",
  "target-not-reached",
  "requires-investigation",
  "not-reported",
  "interaction-not-completed",
  "no-execution-evidence",
  "mixed"
]);

export const CONTROL_CELL_LABELS = Object.freeze({
  "consistent-with-expectation": "Consistent with expectation",
  "consistent-explicit-pass": "Explicit pass",
  "suspected-false-positive": "Potential false positive",
  "confirmed-false-positive": "Confirmed false positive",
  "potential-missed-failure": "Potential missed failure",
  "consistent-non-reporting": "Not reported (consistent; not a pass)",
  "advisory": "Advisory",
  "needs-review": "Needs review",
  "mapping-review-required": "Mapping review required",
  "reference-review-required": "Reference review required",
  "insufficient-execution-evidence": "Insufficient execution evidence",
  "unsupported": "Unsupported",
  "not-executed": "Not executed",
  "execution-error": "Execution error",
  "target-not-reached": "Target not reached",
  "requires-investigation": "Requires investigation",
  "not-reported": "Not reported (not a pass)",
  "interaction-not-completed": "Required interaction not completed",
  "no-execution-evidence": "No execution evidence",
  "mixed": "Mixed observations"
});

function engineName(entry) {
  return entry?.observation?.engine?.name ?? entry?.engine?.name ?? entry?.engine ?? null;
}

function controlUrlMatches(left, right) {
  if (!left || !right) return false;
  try {
    const a = new URL(left);
    const b = new URL(right);
    a.hash = "";
    b.hash = "";
    return a.href === b.href;
  } catch {
    return false;
  }
}

function executionTarget(execution) {
  if (execution?.target?.value || execution?.target?.nativeLocator) {
    return {
      type: execution.target.type ?? execution.target.locatorType ?? "css",
      value: execution.target.value ?? execution.target.nativeLocator
    };
  }
  if (execution?.locator) return { type: execution.locatorType ?? "css", value: execution.locator };
  return null;
}

function executionMatchesControl(execution, control) {
  const status = String(execution?.status ?? "executed").toLowerCase();
  if (["unsupported", "error", "failed", "execution-error", "not-executed", "not-run"].includes(status) &&
      execution?.targetReached !== true) {
    // A non-executed engine did not evaluate any control on the page. It is
    // relevant to every control there, even without a resolved target.
    return true;
  }
  const target = executionTarget(execution);
  if (!target) return false;
  return (control.locators ?? []).some((locator) => {
    if (locator.type === "document-scope") return target.value === "document";
    if (locator.type === "id") {
      return target.value === locator.value || target.value === `#${locator.value}`;
    }
    if (locator.type === "css" || locator.type === "xpath") {
      return target.value === locator.value;
    }
    return false;
  });
}

function executionCell(executions) {
  const statuses = executions.map((execution) => {
    const status = String(execution.status ?? "executed").toLowerCase();
    if (["error", "failed", "execution-error"].includes(status)) return "execution-error";
    if (status === "unsupported") return "unsupported";
    if (status === "not-executed" || status === "not-run") return "not-executed";
    if (execution.targetReached !== true) return "target-not-reached";
    if (execution.requiredStateEstablished === false) return "interaction-not-completed";
    return "not-reported";
  });
  const unique = [...new Set(statuses)].sort();
  return {
    targetReached: executions.some((execution) => execution.targetReached === true),
    evaluated: executions.some((execution) => String(execution.status).toLowerCase() === "executed" && execution.targetReached === true),
    status: executions.length === 1 ? unique[0] : "mixed",
    statuses: unique,
    counts: Object.fromEntries(unique.map((status) => [status, statuses.filter((value) => value === status).length])),
    comparisonIds: [],
    entries: [],
    executionCount: executions.length
  };
}

function comparisonCell(comparisons) {
  const statuses = comparisons.map((entry) => entry.status);
  const unique = [...new Set(statuses)].sort();
  return {
    targetReached: comparisons.some((entry) => entry.execution?.targetReached === true),
    evaluated: comparisons.some((entry) => entry.execution?.status === "executed" && entry.execution?.targetReached === true),
    status: comparisons.length === 1 ? unique[0] : "mixed",
    statuses: unique,
    counts: Object.fromEntries(unique.map((status) => [status, statuses.filter((value) => value === status).length])),
    comparisonIds: comparisons.map((entry) => entry.id),
    entries: comparisons.map((entry) => ({
      criterion: entry.expectation?.requirement?.wcagCriteria?.join(", ") ||
        entry.expectation?.requirement?.actRuleIds?.join(", ") ||
        null,
      status: entry.status,
      comparisonId: entry.id
    })),
    executionCount: comparisons.length
  };
}

/**
 * @param {object} input
 * @param {object} input.reference - reference data from `loadReferenceData`
 * @param {object[]} input.expectations
 * @param {object} input.comparison - a `buildReferenceComparison` result
 */
export function buildConformingControlMatrix({ reference, expectations = [], comparison = {} }) {
  const controls = reference?.controls ?? [];
  const comparisons = comparison.comparisons ?? [];
  const executions = comparison.executions ?? [];
  const engines = [...new Set([
    ...(comparison.engines ?? []),
    ...comparisons.map((entry) => engineName(entry)),
    ...executions.map((entry) => entry.engine)
  ].filter(Boolean))].sort((a, b) => a.localeCompare(b));

  const rows = controls.map((control) => {
    const cells = {};
    for (const engine of engines) {
      const matching = comparisons.filter((entry) =>
        entry.expectation.controlId === control.id && engineName(entry) === engine
      );
      if (matching.length > 0) {
        cells[engine] = comparisonCell(matching);
        continue;
      }
      const executionRecords = executions.filter((execution) =>
        execution.engine === engine &&
        controlUrlMatches(execution.url, control.url) &&
        executionMatchesControl(execution, control)
      );
      cells[engine] = executionRecords.length > 0
        ? executionCell(executionRecords)
        : {
            status: "no-execution-evidence",
            statuses: ["no-execution-evidence"],
            counts: { "no-execution-evidence": 1 },
            comparisonIds: [],
            entries: [],
            executionCount: 0,
            targetReached: false,
            evaluated: false
          };
    }
    return {
      controlId: control.id,
      title: control.title,
      component: control.component,
      service: control.service,
      kind: control.kind,
      url: control.url,
      locatorSummary: (control.locators ?? []).map((locator) => `${locator.type}:${locator.value ?? locator.role ?? ""}`).join(", "),
      reviewStatus: control.reviewStatus,
      referenceReviewStatus: control.referenceReviewStatus,
      expectations: (control.expectations ?? []).map((expectation) => ({
        criterion: expectation.criterion,
        outcome: expectation.outcome,
        rationale: expectation.rationale
      })),
      interactionRequired: (control.interactionSteps ?? []).length > 0,
      environment: control.environment ?? null,
      cells,
      reachable: Object.values(cells).some((cell) => cell.targetReached === true),
      evaluated: Object.values(cells).some((cell) => cell.evaluated === true)
    };
  });

  const statusCounts = {};
  const byEngine = Object.fromEntries(engines.map((engine) => [engine, {}]));
  for (const row of rows) {
    for (const engine of engines) {
      const cell = row.cells[engine];
      for (const [status, count] of Object.entries(cell.counts)) {
        statusCounts[status] = (statusCounts[status] ?? 0) + count;
        byEngine[engine][status] = (byEngine[engine][status] ?? 0) + count;
      }
    }
  }

  const controlExpectationCount = expectations.filter((expectation) => expectation.kind === "control").length;
  const reviewedControlExpectations = expectations.filter((expectation) =>
    expectation.kind === "control" && expectation.reviewStatus === "reviewed"
  ).length;
  const notIndependentlyReviewed = comparisons.length === 0 ||
    comparisons.every((entry) => entry.reviewStatus === "not-independently-reviewed");
  const confirmedFalsePositives = comparisons.filter((entry) => entry.status === "confirmed-false-positive").length;

  return {
    schemaVersion: CONTROL_MATRIX_VERSION,
    generatedAt: comparison.generatedAt ?? null,
    engines,
    rows,
    statusCounts,
    byEngine,
    counts: {
      curatedControlsAvailable: controls.length,
      curatedControlsReached: rows.filter((row) => row.reachable).length,
      curatedControlsEvaluated: rows.filter((row) => row.evaluated).length,
      curatedExpectations: controlExpectationCount,
      reviewedControlExpectations,
      unreviewedControlExpectations: controlExpectationCount - reviewedControlExpectations,
      suspectedFalsePositives: comparisons.filter((entry) => entry.status === "suspected-false-positive").length,
      confirmedFalsePositives,
      notIndependentlyReviewed,
      advisories: comparisons.filter((entry) => entry.status === "advisory").length,
      needsReview: comparisons.filter((entry) => entry.status === "needs-review").length,
      explicitPasses: comparisons.filter((entry) => entry.status === "consistent-explicit-pass").length,
      consistentNonReporting: comparisons.filter((entry) => entry.status === "consistent-non-reporting").length,
      unsupported: rows.flatMap((row) => Object.values(row.cells))
        .filter((cell) => cell.statuses.includes("unsupported")).length,
      incompleteExecution: rows.flatMap((row) => Object.values(row.cells))
        .filter((cell) => cell.statuses.some((status) =>
          ["insufficient-execution-evidence", "not-executed", "execution-error", "target-not-reached", "interaction-not-completed", "no-execution-evidence"].includes(status)
        )).length
    },
    caveat:
      "A discrepancy is not automatically an engine defect. It may originate in the rule mapping, applicability, " +
      "fixture implementation, engine configuration, Open Scans integration, reporting policy, standards interpretation " +
      "or the engine implementation. Reporting more errors does not mean an engine is better.",
    noConclusion: notIndependentlyReviewed
      ? "No false-positive conclusion has been independently established for this evaluation."
      : confirmedFalsePositives === 0
        ? "No confirmed false positive is recorded for this evaluation. This describes only the reviewed evidence."
        : "Confirmed conclusions are bound to reviewed observations and do not establish an engine-wide false-positive rate."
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

export function controlCellText(cell) {
  if (cell.entries?.length > 0) {
    return cell.entries
      .map((entry) => {
        const label = CONTROL_CELL_LABELS[entry.status] ?? entry.status;
        return entry.criterion ? `${entry.criterion}: ${label}` : label;
      })
      .join("; ");
  }
  if (cell.status !== "mixed") return CONTROL_CELL_LABELS[cell.status] ?? cell.status;
  return cell.statuses
    .map((status) => `${CONTROL_CELL_LABELS[status] ?? status} (${cell.counts[status]})`)
    .join("; ");
}

function anchorId(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function renderControlMatrixHtml(matrix) {
  const header = matrix.engines.map((engine) => `<th scope="col">${esc(engine)}</th>`).join("");
  const rows = matrix.rows.map((row) => {
    const cells = matrix.engines.map((engine) => {
      const cell = row.cells[engine];
      const label = controlCellText(cell);
      const content = cell.entries?.length > 0
        ? cell.entries.map((entry) => {
            const statusLabel = CONTROL_CELL_LABELS[entry.status] ?? entry.status;
            return `<a href="#${anchorId(entry.comparisonId)}">${esc(entry.criterion ? `${entry.criterion}: ` : "")}${esc(statusLabel)}</a>`;
          }).join("<br>")
        : esc(label);
      const extra = cell.comparisonIds.length > 1
        ? `<br><span class="data-note">${cell.comparisonIds.length} observations</span>`
        : "";
      return `<td><span class="control-cell control-${esc(cell.status)}">${content}</span>${extra}</td>`;
    }).join("");
    const expectations = row.expectations
      .map((expectation) => `WCAG ${esc(expectation.criterion)} expected ${esc(expectation.outcome)}`)
      .join("; ");
    return `<tr id="control-${esc(row.controlId)}">
      <th scope="row">
        <a href="${esc(row.url)}">${esc(row.title)}</a><br>
        <span class="data-note"><code>${esc(row.controlId)}</code>; ${esc(row.component)}; ${esc(row.kind)}</span><br>
        <span class="data-note">${esc(expectations)}</span><br>
        <span class="data-note">Review: ${esc(row.reviewStatus)}${row.interactionRequired ? "; interaction state required" : ""}${row.environment ? `; environment: ${esc(row.environment)}` : ""}</span>
      </th>
      ${cells}
    </tr>`;
  }).join("\n");

  const counts = matrix.counts;
  return `<section id="conforming-controls" aria-labelledby="conforming-controls-heading">
    <h2 id="conforming-controls-heading">Conforming controls and potential false positives</h2>
    <p>This matrix reports evidence, not verdicts. A conforming control is an upstream expectation, not a
    confirmed false positive. A reported failure against a conforming control is a <strong>potential</strong>
    false positive until independent review binds a conclusion to the observation, engine version and
    reference revision.</p>
    <p><strong>Not reported</strong> does not mean passed. <strong>Unsupported</strong> does not mean failed.
    <strong>Not executed</strong> does not mean conforming. An <strong>advisory</strong> is not necessarily
    incorrect. A cell marked <strong>mixed</strong> preserves every observation instead of forcing one status.</p>
    <dl class="scan-summary control-counts">
      <div><dt>Curated controls available</dt><dd>${counts.curatedControlsAvailable}</dd></div>
      <div><dt>Curated controls reached</dt><dd>${counts.curatedControlsReached}</dd></div>
      <div><dt>Curated controls evaluated</dt><dd>${counts.curatedControlsEvaluated}</dd></div>
      <div><dt>Curated expectations reviewed</dt><dd>${counts.reviewedControlExpectations} of ${counts.curatedExpectations}</dd></div>
      <div><dt>Potential false positives</dt><dd>${counts.suspectedFalsePositives}</dd></div>
      <div><dt>Confirmed false positives</dt><dd>${counts.notIndependentlyReviewed ? "None established" : counts.confirmedFalsePositives}</dd></div>
      <div><dt>Advisories</dt><dd>${counts.advisories}</dd></div>
      <div><dt>Needs review</dt><dd>${counts.needsReview}</dd></div>
      <div><dt>Unsupported cases</dt><dd>${counts.unsupported}</dd></div>
      <div><dt>Incomplete execution</dt><dd>${counts.incompleteExecution}</dd></div>
    </dl>
    <p class="data-note">${esc(matrix.noConclusion)}${counts.notIndependentlyReviewed ? " An absence of independently established conclusions is not proof that no engine produces incorrect findings." : " Confirmed counts describe reviewed evidence only; they are not an engine-wide false-positive rate."}</p>
    <div class="table-scroll">
      <table>
        <caption>Curated conforming controls by engine. Engines are listed alphabetically; the order does not rank them.</caption>
        <thead><tr><th scope="col">Control and expectation</th>${header}</tr></thead>
        <tbody>${rows || `<tr><td colspan="${matrix.engines.length + 1}">No curated control was available in this reference dataset.</td></tr>`}</tbody>
      </table>
    </div>
    <p class="data-note">${esc(matrix.caveat)}</p>
    <ul aria-label="Control outcome status counts">
      ${Object.entries(matrix.statusCounts)
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([status, count]) => `<li>${esc(CONTROL_CELL_LABELS[status] ?? status)}: ${count}</li>`)
        .join("")}
    </ul>
  </section>`;
}

export function renderControlMatrixMarkdown(matrix) {
  const lines = [
    "## Conforming controls and potential false positives",
    "",
    "A conforming control is not a confirmed false positive. A potential false positive requires independent review.",
    "Not reported is not passed; unsupported is not failed; not executed is not conforming; an advisory is not necessarily incorrect.",
    "",
    `- Curated controls available: ${matrix.counts.curatedControlsAvailable}`,
    `- Curated controls reached: ${matrix.counts.curatedControlsReached}`,
    `- Curated controls evaluated: ${matrix.counts.curatedControlsEvaluated}`,
    `- Curated expectations reviewed: ${matrix.counts.reviewedControlExpectations} of ${matrix.counts.curatedExpectations}`,
    `- Potential false positives: ${matrix.counts.suspectedFalsePositives}`,
    `- Confirmed false positives: ${matrix.counts.notIndependentlyReviewed ? "None established (no independent review)" : matrix.counts.confirmedFalsePositives}`,
    `- Advisories: ${matrix.counts.advisories}`,
    `- Needs review: ${matrix.counts.needsReview}`,
    `- Unsupported cases: ${matrix.counts.unsupported}`,
    `- Incomplete execution: ${matrix.counts.incompleteExecution}`,
    "",
    matrix.noConclusion,
    "",
    `| Control | ${matrix.engines.join(" | ")} |`,
    `| :--- | ${matrix.engines.map(() => ":---").join(" | ")} |`
  ];
  for (const row of matrix.rows) {
    const cells = matrix.engines.map((engine) => controlCellText(row.cells[engine])).join(" | ");
    lines.push(`| ${row.title} (${row.controlId}) | ${cells} |`);
  }
  lines.push("");
  lines.push(`> ${matrix.caveat}`);
  return lines.join("\n");
}
