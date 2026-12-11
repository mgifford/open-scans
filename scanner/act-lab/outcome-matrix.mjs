/**
 * ACT outcome matrix.
 *
 * The matrix keeps reference expectation, execution status, observed outcome
 * and mapping provenance separate. A single percentage is deliberately not
 * produced: unsupported, not executed, explicit pass and non-reporting are
 * different evidence states.
 *
 * @module act-lab/outcome-matrix
 */

export const ACT_OUTCOME_MATRIX_VERSION = "act-outcome-matrix/1";

export const MATRIX_STATUSES = Object.freeze([
  "expected-failed-observed-failure",
  "expected-passed-observed-failure",
  "expected-inapplicable-observed-failure",
  "expected-failed-not-reported",
  "explicit-pass",
  "appropriate-non-reporting",
  "unsupported",
  "not-executed",
  "execution-error",
  "target-not-reached",
  "mapping-review-required",
  "unmapped",
  "needs-review",
  "requires-investigation"
]);

export const MATRIX_STATUS_LABELS = Object.freeze({
  "expected-failed-observed-failure": "Expected failure, observed failure",
  "expected-passed-observed-failure": "Expected pass, observed failure",
  "expected-inapplicable-observed-failure": "Expected inapplicable, observed failure",
  "expected-failed-not-reported": "Expected failure, not reported",
  "explicit-pass": "Explicit pass (page-level)",
  "appropriate-non-reporting": "Consistent non-reporting (not a pass)",
  unsupported: "Unsupported",
  "not-executed": "Not executed",
  "execution-error": "Execution error",
  "target-not-reached": "Target not reached",
  "mapping-review-required": "Mapping review required",
  unmapped: "Unmapped",
  "needs-review": "Needs review",
  "requires-investigation": "Requires investigation"
});

const INTERPRETATIONS = Object.freeze({
  "expected-failed-observed-failure": "Consistent with expectation.",
  "expected-passed-observed-failure": "Potential incorrect finding; investigate applicability, mapping and engine behaviour.",
  "expected-inapplicable-observed-failure": "Potential applicability discrepancy; investigate the rule and fixture.",
  "expected-failed-not-reported": "Potential missed failure, subject to engine scope and execution evidence.",
  "explicit-pass": "Explicit pass evidence exists, but it is page-level and is not attributed to the fixture target.",
  "appropriate-non-reporting": "Consistent non-reporting. Silence is not an explicit pass; a human decides whether it is appropriate.",
  unsupported: "Insufficient evidence: the case could not be exposed to the engine.",
  "not-executed": "Insufficient evidence: the engine did not execute.",
  "execution-error": "Insufficient evidence: the engine errored.",
  "target-not-reached": "Insufficient evidence: the fixture target was not reached.",
  "mapping-review-required": "The mapping is candidate-only; it cannot establish ACT implementation.",
  unmapped: "No mapping is recorded. This is a registry gap, not proof that the engine lacks support.",
  "needs-review": "The reference expectation is unreviewed, context-dependent or unresolved."
});

export function classifyActResult(result) {
  const expected = result?.expected ?? null;
  const review = result?.review ?? "unreviewed";
  const execution = result?.execution;
  const mappingEvidence = result?.mappingEvidence?.status ?? "unmapped";

  if (execution === "notRun") return "not-executed";
  if (execution === "error") return "execution-error";
  if (execution === "unsupported") return "unsupported";
  if (result?.status === "target-unresolved" || result?.status === "target-ambiguous") return "target-not-reached";
  if (mappingEvidence === "candidate") return "mapping-review-required";
  if (mappingEvidence === "unmapped" && result?.status !== "unmapped") return "unmapped";

  if (result?.status === "failed") {
    if (expected === "failed") return "expected-failed-observed-failure";
    if (expected === "passed") return "expected-passed-observed-failure";
    if (expected === "inapplicable") return "expected-inapplicable-observed-failure";
    return "needs-review";
  }

  if (result?.status === "pass-not-attributed") return "explicit-pass";
  if (result?.status === "page-level-only") return "requires-investigation";

  if (result?.status === "unmapped") return "unmapped";

  if (result?.status === "notReported") {
    if (expected === "failed") return "expected-failed-not-reported";
    if (expected === "passed" || expected === "inapplicable") return "appropriate-non-reporting";
    return "needs-review";
  }

  if (result?.status === "notRun") return "not-executed";
  if (result?.status === "error") return "execution-error";
  if (result?.status === "unsupported") return "unsupported";
  return review === "reviewed" ? "appropriate-non-reporting" : "needs-review";
}

function statusCounts(statuses) {
  const counts = {};
  for (const status of statuses) counts[status] = (counts[status] ?? 0) + 1;
  return counts;
}

function cellFor(results) {
  if (results.length === 0) {
    return { status: "not-executed", statuses: ["not-executed"], counts: { "not-executed": 1 } };
  }
  const statuses = results.map((result) => classifyActResult(result));
  const counts = statusCounts(statuses);
  const unique = Object.keys(counts);
  return {
    status: unique.length === 1 ? unique[0] : "mixed",
    statuses: unique.sort(),
    counts,
    viewports: results.map((result) => result.viewport).filter(Boolean)
  };
}

export function buildActOutcomeMatrix(summary) {
  const results = summary?.results ?? [];
  const engines = summary?.engines ?? [...new Set(results.map((entry) => entry.engine))];
  const byFixture = new Map();

  for (const result of results) {
    if (!byFixture.has(result.fixtureId)) {
      byFixture.set(result.fixtureId, {
        fixtureId: result.fixtureId,
        url: result.url,
        ruleId: result.ruleId,
        expected: result.expected,
        review: result.review,
        scope: result.scope,
        results: []
      });
    }
    byFixture.get(result.fixtureId).results.push(result);
  }

  const fixtures = [...byFixture.values()]
    .sort((a, b) => a.fixtureId.localeCompare(b.fixtureId))
    .map((fixture) => {
      const cells = {};
      for (const engine of engines) {
        cells[engine] = cellFor(fixture.results.filter((result) => result.engine === engine));
      }
      return {
        fixtureId: fixture.fixtureId,
        url: fixture.url,
        ruleId: fixture.ruleId,
        expected: fixture.expected,
        review: fixture.review,
        scope: fixture.scope,
        cells
      };
    });

  const statusCounts = {};
  const byEngine = {};
  for (const engine of engines) {
    byEngine[engine] = {};
    for (const fixture of fixtures) {
      const cell = fixture.cells[engine];
      for (const [status, count] of Object.entries(cell.counts)) {
        statusCounts[status] = (statusCounts[status] ?? 0) + count;
        byEngine[engine][status] = (byEngine[engine][status] ?? 0) + count;
      }
    }
  }

  return {
    schemaVersion: ACT_OUTCOME_MATRIX_VERSION,
    generatedAt: summary?.generatedAt ?? null,
    status: summary?.status ?? null,
    evidenceStatusReason: summary?.evidenceStatusReason ?? null,
    engines,
    viewports: summary?.viewports ?? [...new Set(results.map((entry) => entry.viewport).filter(Boolean))],
    fixtures,
    statusCounts,
    byEngine,
    interpretations: INTERPRETATIONS,
    caveat:
      "A discrepancy is not automatically an engine defect. It may originate in the rule mapping, applicability, fixture implementation, engine configuration, scanner integration, reporting policy, standards interpretation or the engine implementation."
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

function cellText(cell) {
  if (cell.status !== "mixed") return MATRIX_STATUS_LABELS[cell.status] ?? cell.status;
  return cell.statuses.map((status) => `${MATRIX_STATUS_LABELS[status] ?? status}: ${cell.counts[status]}`).join("; ");
}

export function renderActOutcomeMatrixHtml(summary) {
  const matrix = buildActOutcomeMatrix(summary);
  const statusSummary = Object.entries(matrix.statusCounts)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([status, count]) => `<li>${esc(MATRIX_STATUS_LABELS[status] ?? status)}: ${count}</li>`)
    .join("");

  const header = matrix.engines.map((engine) => `<th scope="col">${esc(engine)}</th>`).join("");
  const rows = matrix.fixtures.map((fixture) => {
    const cells = matrix.engines.map((engine) => {
      const cell = fixture.cells[engine];
      const label = cellText(cell);
      const viewports = cell.viewports.length > 0 ? `<br><span class="data-note">${esc(cell.viewports.join(", "))}</span>` : "";
      return `<td><span class="act-cell act-${esc(cell.status)}">${esc(label)}</span>${viewports}</td>`;
    }).join("");
    return `<tr>
      <th scope="row">
        <a href="${esc(fixture.url)}">${esc(fixture.fixtureId)}</a><br>
        <a href="https://www.w3.org/WAI/standards-guidelines/act/rules/${esc(fixture.ruleId)}/">W3C ACT ${esc(fixture.ruleId)}</a><br>
        <span class="data-note">Expected: ${esc(fixture.expected ?? "none")}; review: ${esc(fixture.review ?? "unreviewed")}; scope: ${esc(fixture.scope ?? "unknown")}</span>
      </th>
      ${cells}
    </tr>`;
  }).join("\n");

  return `<section id="act-outcome-matrix" aria-labelledby="act-outcome-matrix-heading">
    <h2 id="act-outcome-matrix-heading">ACT outcome matrix</h2>
    <p>Each cell reports evidence about a declared fixture target. Unsupported, not executed, execution error and
    target not reached are not passes. Consistent non-reporting is not an explicit pass. A candidate mapping is
    not proof of ACT implementation. ${esc(matrix.caveat)}</p>
    <p><a href="https://www.w3.org/WAI/standards-guidelines/act/rules/">Read the W3C ACT rules</a>.
    Fixture names link to the test case; rule ids link to the authoritative rule.</p>
    <ul aria-label="Outcome status counts">${statusSummary || "<li>No outcome evidence was recorded.</li>"}</ul>
    <div class="table-scroll">
      <table>
        <caption>ACT fixture by engine. Expected outcomes and engine observations are separate evidence dimensions.</caption>
        <thead><tr><th scope="col">Fixture and reference expectation</th>${header}</tr></thead>
        <tbody>${rows || `<tr><td colspan="${matrix.engines.length + 1}">No fixture results were recorded.</td></tr>`}</tbody>
      </table>
    </div>
    <p class="data-note">No single percentage summarises this matrix. The evidence includes expected passes,
    expected failures, expected inapplicable outcomes, silence, unsupported cases and missing execution.</p>
  </section>`;
}

export function renderActOutcomeMatrixMarkdown(summary) {
  const matrix = buildActOutcomeMatrix(summary);
  const lines = [
    "## ACT outcome matrix",
    "",
    "Unsupported, not executed, execution error and target not reached are not passes. Consistent non-reporting is not an explicit pass.",
    "",
    `| Fixture | ACT rule | Expected | Review | ${matrix.engines.join(" | ")} |`,
    `| :--- | :--- | :--- | :--- | ${matrix.engines.map(() => ":---").join(" | ")} |`
  ];
  for (const fixture of matrix.fixtures) {
    const cells = matrix.engines.map((engine) => cellText(fixture.cells[engine])).join(" | ");
    lines.push(`| ${fixture.fixtureId} | ${fixture.ruleId} | ${fixture.expected ?? "none"} | ${fixture.review ?? "unreviewed"} | ${cells} |`);
  }
  lines.push("");
  lines.push("Status counts:");
  lines.push("");
  for (const [status, count] of Object.entries(matrix.statusCounts).sort(([a], [b]) => a.localeCompare(b))) {
    lines.push(`- ${MATRIX_STATUS_LABELS[status] ?? status}: ${count}`);
  }
  lines.push("");
  lines.push(`> ${matrix.caveat}`);
  return lines.join("\n");
}
