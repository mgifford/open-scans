/**
 * Render the monthly tracking issue from the JSON written by
 * check-engine-versions.mjs and check-act-rules.mjs.
 *
 * Usage: node scanner/version-check-report.mjs <engines.json> <act.json>
 * stdout: JSON { needsIssue, hasErrors, body }
 */
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

// Upstream names are untrusted text: keep them inert in Markdown. Zero-width
// spaces after "@" and "#" stop mentions and issue references.
function plain(value) {
  return String(value ?? "unknown name")
    .replace(/\s+/g, " ")
    .replace(/[\\`*_[\]<>|~]/g, "\\$&")
    .replace(/[@#]/g, "$&\u200b");
}

const code = (value) => `\`${String(value).replace(/[`|\s]+/g, " ")}\``;

function ruleLink(ruleId) {
  return /^[a-z0-9]+$/i.test(ruleId)
    ? `[${ruleId}](https://www.w3.org/WAI/standards-guidelines/act/rules/${ruleId}/)`
    : code(ruleId);
}

function list(heading, items) {
  return items.length ? [`**${heading}**`, "", ...items.map((item) => `- ${item}`), ""] : [];
}

function versionTable(heading, entries) {
  if (entries.length === 0) return [];
  return [
    `### ${heading}`,
    "",
    "| Package | Installed | Latest |",
    "| :--- | :--- | :--- |",
    ...entries.map((entry) => `| ${code(entry.name)} | ${entry.installed} | ${entry.latest} |`),
    ""
  ];
}

export function renderVersionCheck(engines, act) {
  const errors = [
    ...engines.errors.map((entry) => `${code(entry.name)}: ${plain(entry.error)}`),
    ...act.errors.map((entry) => `${plain(entry.source)}: ${plain(entry.error)}`)
  ];
  const needsIssue = engines.outdated.length > 0 || act.changed;
  const lines = [`Automated check on ${engines.checkedAt.slice(0, 10)}.`, ""];

  if (!needsIssue) {
    lines.push("No differences were found in the sources that could be checked.", "");
  }

  lines.push(
    ...versionTable(
      "Accessibility engines behind npm",
      engines.outdated.filter((entry) => entry.kind === "engine")
    ),
    ...versionTable(
      "Supporting packages behind npm",
      engines.outdated.filter((entry) => entry.kind !== "engine")
    )
  );

  if (engines.outdated.length > 0) {
    lines.push(
      "**Before upgrading:**",
      "",
      "- Check the release notes for rule additions, removals, or renumbering.",
      "- Re-verify the curated rule metadata (`scanner/alfa-rule-metadata.mjs`, " +
        "`scanner/rule-metadata.mjs`, `scanner/equalaccess-rule-metadata.mjs`).",
      "- Upgrade `playwright` and `@playwright/test` together.",
      "- Run `npm test` and `npm run test:playwright` after upgrading.",
      ""
    );
  }

  if (act.changed) {
    const { added = [], removed = [], renamed = [] } = act.rules ?? {};
    lines.push(
      "### ACT rule changes",
      "",
      `Rules are compared with the list last recorded on ${act.baselineRecordedAt}. ` +
        "A new ACT rule does not mean that any engine implements it.",
      "",
      ...list("Rules added by W3C", added.map((rule) => `${ruleLink(rule.ruleId)}: ${plain(rule.name)}`)),
      ...list(
        "Rules no longer in the W3C test cases (check for deprecation)",
        removed.map((rule) => `${ruleLink(rule.ruleId)}: ${plain(rule.name)}`)
      ),
      ...list(
        "Rules renamed",
        renamed.map((rule) => `${ruleLink(rule.ruleId)}: ${plain(rule.from)} → ${plain(rule.to)}`)
      )
    );
    for (const [engine, diff] of Object.entries(act.mappings)) {
      const describe = (key) => {
        const [actRuleId, ruleId] = key.split("|");
        return `${ruleLink(actRuleId)} → ${code(ruleId)}`;
      };
      lines.push(
        ...list(`${engine}: mappings added upstream`, diff.added.map(describe)),
        ...list(`${engine}: mappings removed upstream`, diff.removed.map(describe))
      );
    }
    lines.push(
      "**After reviewing:**",
      "",
      "- Alfa, AccessLint and Equal Access: `npm run build:act-mappings`.",
      "- axe: update `scanner/data/act-mapping.json` from Deque's published report.",
      "- Then run `npm run build:act-registry`.",
      "- Record the W3C rule list as the new baseline: `npm run accept:act-rules`.",
      ""
    );
  }

  if (errors.length > 0) {
    lines.push(...list("Could not be checked (status unknown)", errors));
  }

  lines.push(
    "_Generated monthly by `.github/workflows/engine-version-check.yml`. Closing this is fine: " +
      "a new issue opens next month if anything above is still outstanding._"
  );

  return { needsIssue, hasErrors: errors.length > 0, body: lines.join("\n") };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [engines, act] = process.argv.slice(2, 4).map((path) => JSON.parse(readFileSync(path, "utf8")));
  process.stdout.write(JSON.stringify(renderVersionCheck(engines, act), null, 2) + "\n");
}
