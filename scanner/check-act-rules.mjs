/**
 * ACT rule and mapping drift check.
 *
 * Compares three things without changing any stored mapping:
 * - the ACT rules in the W3C test-case data against the last recorded list in
 *   scanner/data/act-rules-baseline.json (added, removed and renamed rules);
 * - the Alfa, AccessLint and Equal Access mappings in the W3C implementation
 *   reports against scanner/data/act-registry-overlays.json;
 * - the axe mappings in Deque's ACT report against scanner/data/act-mapping.json.
 *
 * A difference is a prompt for human review, not a correction. An added ACT
 * rule does not mean any engine implements it.
 *
 * stdout: JSON only. stderr: progress and diagnostics.
 *
 * Usage:
 *   node scanner/check-act-rules.mjs            report drift as JSON
 *   node scanner/check-act-rules.mjs --accept   record the current W3C rule
 *                                               list as the baseline
 */
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

import { ACT_TESTCASES_URL } from "./act-lab/lib.mjs";
import {
  buildUpdatedOverlays,
  diffVerifiedMappings,
  fetchReport,
  loadReportData
} from "./build-act-mappings-from-reports.mjs";

export const BASELINE_SCHEMA_VERSION = "act-rules-baseline/1";

const BASELINE_PATH = new URL("./data/act-rules-baseline.json", import.meta.url);
const MAPPING_PATH = new URL("./data/act-mapping.json", import.meta.url);
const OVERLAY_PATH = new URL("./data/act-registry-overlays.json", import.meta.url);

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));

/**
 * Collect { ruleId: ruleName } from the W3C test-case data, sorted by id.
 * Throws when nothing is recognised, so a format change is reported as an
 * error and not as the removal of every rule.
 */
export function extractActRules(testcases) {
  const names = new Map();
  for (const entry of testcases?.testcases ?? []) {
    if (entry?.ruleId) names.set(entry.ruleId, entry.ruleName ?? null);
  }
  if (names.size === 0) {
    throw new Error("no ACT rules were found in the W3C test-case data; its format may have changed");
  }
  return Object.fromEntries([...names].sort(([left], [right]) => (left < right ? -1 : 1)));
}

/** Compare the recorded rule list with the current one. */
export function diffActRules(before, after) {
  const pick = (rules, id) => ({ ruleId: id, name: rules[id] });
  return {
    added: Object.keys(after).filter((id) => !Object.hasOwn(before, id)).map((id) => pick(after, id)),
    removed: Object.keys(before).filter((id) => !Object.hasOwn(after, id)).map((id) => pick(before, id)),
    renamed: Object.keys(after)
      .filter((id) => Object.hasOwn(before, id) && before[id] !== after[id])
      .map((id) => ({ ruleId: id, from: before[id], to: after[id] }))
  };
}

/** Compare Deque's published ACT mapping with the stored axe mapping. */
export function diffAxeMappings(report, mapping) {
  if (!Array.isArray(report?.actRuleMapping) || report.actRuleMapping.length === 0) {
    throw new Error("no ACT mappings were found in the axe report; its format may have changed");
  }
  const before = new Set(
    Object.entries(mapping.byActRuleId ?? {}).flatMap(([id, engines]) =>
      (engines.axe ?? []).map((rule) => `${id}|${rule}`)
    )
  );
  const after = new Set(
    report.actRuleMapping.flatMap((entry) =>
      (entry.procedureNames ?? []).map((rule) => `${entry.ruleId}|${rule}`)
    )
  );
  if (after.size === 0) {
    throw new Error("the axe report names no procedures; its format may have changed");
  }
  return {
    added: [...after].filter((key) => !before.has(key)).sort(),
    removed: [...before].filter((key) => !after.has(key)).sort(),
    unchanged: [...after].filter((key) => before.has(key)).length
  };
}

async function fetchActRules(options) {
  return extractActRules(JSON.parse(await fetchReport(ACT_TESTCASES_URL, options)));
}

/**
 * Run every comparison. Each source fails independently: a source that could
 * not be checked is listed in `errors` and its result stays null (unknown).
 */
export async function checkActRules({ baseline, mapping, overlays, fetchImpl = globalThis.fetch } = {}) {
  const errors = [];
  const attempt = async (source, run) => {
    process.stderr.write(`Checking ${source}...\n`);
    try {
      return await run();
    } catch (error) {
      errors.push({ source, error: error?.message ?? String(error) });
      return null;
    }
  };

  const [rules, reportMappings, axe] = await Promise.all([
    attempt("W3C ACT rules", async () => {
      const current = await fetchActRules({ fetchImpl });
      return { total: Object.keys(current).length, ...diffActRules(baseline.rules, current) };
    }),
    attempt("W3C implementation reports", async () => {
      const reports = await loadReportData({
        fetchImpl,
        onWarning: (message) => process.stderr.write(`${message}\n`)
      });
      const updated = buildUpdatedOverlays({ overlays, mapping, reports, verifiedAt: null });
      return diffVerifiedMappings(overlays.verifiedMappings, updated.verifiedMappings);
    }),
    attempt("axe ACT report", async () =>
      diffAxeMappings(JSON.parse(await fetchReport(mapping.sourceUrls.axe, { fetchImpl })), mapping)
    )
  ]);

  const mappings = { ...(axe && { axe }), ...reportMappings };
  const changed =
    Boolean(rules && (rules.added.length || rules.removed.length || rules.renamed.length)) ||
    Object.values(mappings).some((diff) => diff.added.length || diff.removed.length);

  return {
    checkedAt: new Date().toISOString(),
    baselineRecordedAt: baseline.recordedAt,
    changed,
    rules,
    mappings,
    errors
  };
}

async function main(argv = process.argv.slice(2)) {
  const unknown = argv.filter((argument) => argument !== "--accept");
  if (unknown.length > 0) throw new Error(`unknown argument: ${unknown.join(" ")}`);

  if (argv.includes("--accept")) {
    const rules = await fetchActRules();
    const baseline = {
      schemaVersion: BASELINE_SCHEMA_VERSION,
      source: ACT_TESTCASES_URL,
      recordedAt: new Date().toISOString().slice(0, 10),
      rules
    };
    writeFileSync(BASELINE_PATH, JSON.stringify(baseline, null, 2) + "\n", "utf8");
    process.stderr.write(`Recorded ${Object.keys(rules).length} ACT rules as the baseline.\n`);
    return;
  }

  const result = await checkActRules({
    baseline: readJson(BASELINE_PATH),
    mapping: readJson(MAPPING_PATH),
    overlays: readJson(OVERLAY_PATH)
  });
  process.stdout.write(JSON.stringify(result, null, 2) + "\n");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    process.stderr.write(`ERROR: ${error?.message ?? String(error)}\n`);
    process.exitCode = 1;
  });
}
