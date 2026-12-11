import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const profiles = JSON.parse(readFileSync(new URL("../../scanner/data/engine-profiles.json", import.meta.url), "utf8"));
const docs = readFileSync(new URL("../../docs/ENGINE-PROFILES.md", import.meta.url), "utf8");
const packageJson = JSON.parse(readFileSync(new URL("../../package.json", import.meta.url), "utf8"));

function installedVersion(packageName) {
  return JSON.parse(readFileSync(new URL(`../../node_modules/${packageName}/package.json`, import.meta.url), "utf8")).version;
}

test("the operational engine list matches the packages the scanner installs", () => {
  const operational = profiles.engines.filter((engine) => engine.operational);
  assert.deepEqual(operational.map((engine) => engine.id).sort(), ["accesslint", "alfa", "axe", "equalAccess", "sa11y"]);
  for (const engine of operational) {
    assert.equal(engine.package, {
      axe: "axe-core",
      alfa: "@siteimprove/alfa-cli",
      equalAccess: "accessibility-checker",
      accesslint: "@accesslint/core",
      sa11y: "sa11y"
    }[engine.id]);
    if (engine.package === "axe-core") {
      assert.ok(packageJson.dependencies["@axe-core/playwright"]);
    } else {
      assert.ok(packageJson.dependencies[engine.package], engine.package);
    }
    assert.equal(engine.installedVersion, installedVersion(engine.package), `${engine.id} profile version`);
  }
});

test("each profile records scope, ACT provenance, limitations, sources and a verification date", () => {
  for (const engine of profiles.engines) {
    assert.ok(engine.purpose, engine.id);
    assert.ok(engine.intendedAudience, engine.id);
    assert.ok(engine.supportedScope.length > 0, engine.id);
    assert.ok(engine.configuration.length > 0, engine.id);
    assert.ok(engine.actImplementationClaim, engine.id);
    assert.ok(engine.actMappingEvidence, engine.id);
    assert.ok(engine.reportingPhilosophy, engine.id);
    assert.ok(engine.falsePositiveApproach, engine.id);
    assert.ok(engine.knownLimitations.length > 0, engine.id);
    assert.ok(engine.documentation.length > 0, engine.id);
    assert.match(engine.lastVerified, /^\d{4}-\d{2}-\d{2}$/);
  }
});

test("the generated documentation does not introduce a ranking", () => {
  assert.doesNotMatch(docs, /best engine|rank(?:ing)? by (?:finding|error|violation) count/i);
  assert.match(docs, /not a ranking/i);
  assert.match(docs, /narrower intended scope is not inherently a quality deficiency/i);
  assert.match(docs, /documented reporting philosophy/i);
});
