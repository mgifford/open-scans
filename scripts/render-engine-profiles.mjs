#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";

const data = JSON.parse(readFileSync("scanner/data/engine-profiles.json", "utf8"));

const lines = [
  "# Engine profiles",
  "",
  `**Profiles verified:** ${data.lastVerified}`,
  "",
  data.notes,
  "",
  "A profile describes documented scope and this project's integration. It is not a ranking. Where a reporting philosophy is not documented, it says so instead of inferring one from finding counts.",
  "",
  "## Operational engines",
  "",
  "| Engine | Package | Version | Intended audience | ACT claim |",
  "| :--- | :--- | :--- | :--- | :--- |"
];

for (const engine of data.engines.filter((entry) => entry.operational)) {
  lines.push(`| ${engine.name} | \`${engine.package}\` | ${engine.installedVersion} | ${engine.intendedAudience} | ${engine.actImplementationClaim} |`);
}

lines.push(
  "",
  "QualWeb is intentionally not operational. It remains a legacy engine key for old artifacts and is not selectable.",
  ""
);

for (const engine of data.engines) {
  lines.push(`## ${engine.name}`, "");
  lines.push(`- **Package:** \`${engine.package}\``);
  lines.push(`- **Installed version:** ${engine.installedVersion}`);
  lines.push(`- **Operational:** ${engine.operational ? "yes" : "no"}`);
  lines.push(`- **Purpose:** ${engine.purpose}`);
  lines.push(`- **Intended audience:** ${engine.intendedAudience}`);
  lines.push(`- **WCAG versions and levels:** ${engine.wcagVersions}`);
  lines.push(`- **Levels:** ${engine.levels}`);
  lines.push(`- **Best-practice rules:** ${engine.bestPracticeRules}`);
  lines.push(`- **Manual-review or uncertain-result mechanism:** ${engine.manualReviewMechanism}`);
  lines.push(`- **ACT implementation claim:** ${engine.actImplementationClaim}`);
  lines.push(`- **ACT mapping evidence:** ${engine.actMappingEvidence}`);
  lines.push(`- **Documented reporting philosophy:** ${engine.reportingPhilosophy}`);
  lines.push(`- **Documented approach to false positives:** ${engine.falsePositiveApproach}`);
  lines.push(`- **Last verification:** ${engine.lastVerified}`);
  lines.push("");
  lines.push("### Supported testing scope");
  lines.push("");
  for (const item of engine.supportedScope) lines.push(`- ${item}`);
  lines.push("");
  lines.push("### Open Scans configuration");
  lines.push("");
  for (const item of engine.configuration) lines.push(`- ${item}`);
  lines.push("");
  lines.push("### Known limitations");
  lines.push("");
  for (const item of engine.knownLimitations) lines.push(`- ${item}`);
  lines.push("");
  lines.push("### Official documentation and sources");
  lines.push("");
  for (const item of engine.documentation) lines.push(`- <${item}>`);
  lines.push("");
}

lines.push(
  "## Engine execution profiles are not quality scores",
  "",
  "A narrower intended scope is not inherently a quality deficiency. A content-authoring tool may prioritise findings that an editor can understand and remediate, while a general-purpose testing engine may address broader application concerns. Open Scans does not convert these differences into a leaderboard.",
  "",
  "The profiles are consumed by reviewers and documentation. They do not add a scan or an engine call, and they do not make the scanner depend on network access.",
  ""
);

writeFileSync("docs/ENGINE-PROFILES.md", lines.join("\n"));
console.log(`Wrote docs/ENGINE-PROFILES.md (${lines.length} lines)`);
