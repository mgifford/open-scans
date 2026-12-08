import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

function readRepoFile(relative) {
  return readFileSync(new URL(`../../${relative}`, import.meta.url), "utf8");
}

test("the branch-based Pages build excludes large report JSON", () => {
  const config = readRepoFile("_config.yml");
  assert.match(config, /^exclude:/m, "Pages build needs an exclude list");
  assert.match(config, /reports\/\*\*\/\*\.json$/m, "report.json sidecars must not be published");
  assert.match(config, /reports\/\*\*\/\*\.json\.gz$/m, "gzipped evidence must not be published");
});

test("the custom Pages deploy stages a JSON-free artifact", () => {
  const workflow = readRepoFile(".github/workflows/deploy-pages.yml");
  assert.match(workflow, /mkdir -p \.pages-site/, "deploy must create a staging directory");
  assert.match(workflow, /rsync/, "deploy must stage with rsync");
  assert.match(workflow, /--exclude='reports\/\*\*\/\*\.json'/, "deploy must exclude report JSON");
  assert.match(workflow, /--exclude='reports\/\*\*\/\*\.json\.gz'/, "deploy must exclude gzipped evidence");
  assert.match(workflow, /path: '\.pages-site'/, "deploy must upload the staged directory");
  assert.doesNotMatch(workflow, /path: '\.'/, "deploy must not upload the whole repository");
});
