import test from "node:test";
import assert from "node:assert/strict";
import { promises as dns } from "node:dns";

const originalDnsLookup = dns.lookup;
dns.lookup = async () => [{ address: "93.184.216.34", family: 4 }];
test.after(() => {
  dns.lookup = originalDnsLookup;
});

import {
  deriveScope,
  explainOutOfScope,
  filterUrlsInScope,
  isUrlInScope,
  normalizePathPrefix
} from "../../scanner/scope.mjs";
import { crawlSiteForUrls } from "../../scanner/crawl-urls.mjs";

const PROJECT_SEED = "https://mgifford.github.io/record-a-goose-sighting/";
const PROJECT_SCOPE = deriveScope(PROJECT_SEED);

test("deriveScope keeps a GitHub Pages project inside its path prefix", () => {
  assert.deepEqual(PROJECT_SCOPE.allowedOrigins, ["https://mgifford.github.io"]);
  assert.deepEqual(PROJECT_SCOPE.allowedPathPrefixes, ["/record-a-goose-sighting/"]);
});

test("deriveScope for an origin-root site covers the whole origin", () => {
  assert.deepEqual(deriveScope("https://example.com/").allowedPathPrefixes, ["/"]);
});

test("deriveScope for a file URL scopes to its directory", () => {
  assert.deepEqual(
    deriveScope("https://example.com/project/report.html").allowedPathPrefixes,
    ["/project/"]
  );
});

test("deriveScope rejects invalid or credential-bearing URLs", () => {
  assert.equal(deriveScope("not a url"), null);
  assert.equal(deriveScope("ftp://example.com/"), null);
  assert.equal(deriveScope("https://user:pass@example.com/"), null);
});

test("normalizePathPrefix produces a boundary-safe prefix", () => {
  assert.equal(normalizePathPrefix("project"), "/project/");
  assert.equal(normalizePathPrefix("/project"), "/project/");
  assert.equal(normalizePathPrefix("//project//sub//"), "/project/sub/");
  assert.equal(normalizePathPrefix(""), "/");
});

test("a project page does not include a sibling project on the same origin", () => {
  assert.equal(isUrlInScope(`${PROJECT_SEED}step-2/`, PROJECT_SCOPE), true);
  assert.equal(isUrlInScope("https://mgifford.github.io/record-a-goose-sighting", PROJECT_SCOPE), true);
  assert.equal(isUrlInScope("https://mgifford.github.io/dot-gov-scans/domains.html", PROJECT_SCOPE), false);
  assert.equal(isUrlInScope("https://mgifford.github.io/", PROJECT_SCOPE), false);
  assert.equal(isUrlInScope("https://mgifford.github.io/record-a-goose-sighting-archive/", PROJECT_SCOPE), false);
});

test("scope rejects other origins, protocols, credentials and malformed URLs", () => {
  assert.equal(isUrlInScope("https://other.example/record-a-goose-sighting/", PROJECT_SCOPE), false);
  assert.equal(isUrlInScope("http://mgifford.github.io/record-a-goose-sighting/", PROJECT_SCOPE), false);
  assert.equal(isUrlInScope("javascript:alert(1)", PROJECT_SCOPE), false);
  assert.equal(isUrlInScope("https://user:pass@mgifford.github.io/record-a-goose-sighting/", PROJECT_SCOPE), false);
  assert.equal(isUrlInScope("::::", PROJECT_SCOPE), false);
});

test("encoded traversal cannot escape the path prefix", () => {
  // WHATWG normalisation resolves %2e%2e before we see the pathname.
  assert.equal(
    isUrlInScope("https://mgifford.github.io/record-a-goose-sighting/%2e%2e/dot-gov-scans/", PROJECT_SCOPE),
    false
  );
  // Encoded separators are rejected rather than decoded.
  assert.equal(
    isUrlInScope("https://mgifford.github.io/record-a-goose-sighting%2f..%2fdot-gov-scans/", PROJECT_SCOPE),
    false
  );
});

test("query strings and fragments stay in scope", () => {
  assert.equal(isUrlInScope(`${PROJECT_SEED}?role=valid&shadow=open`, PROJECT_SCOPE), true);
  assert.equal(isUrlInScope(`${PROJECT_SEED}#main`, PROJECT_SCOPE), true);
});

test("multi-origin scope associates prefixes with their origin", () => {
  const scope = {
    allowedOrigins: ["https://a.example", "https://b.example"],
    origins: [
      { origin: "https://a.example", allowedPathPrefixes: ["/one/"] },
      { origin: "https://b.example", allowedPathPrefixes: ["/two/"] }
    ]
  };
  assert.equal(isUrlInScope("https://a.example/one/page", scope), true);
  assert.equal(isUrlInScope("https://a.example/two/page", scope), false);
  assert.equal(isUrlInScope("https://b.example/two/page", scope), true);
  assert.equal(isUrlInScope("https://b.example/one/page", scope), false);
});

test("filterUrlsInScope preserves order and removes duplicates", () => {
  const urls = [
    `${PROJECT_SEED}`,
    "https://mgifford.github.io/dot-gov-scans/",
    `${PROJECT_SEED}step-2/`,
    `${PROJECT_SEED}`
  ];
  assert.deepEqual(filterUrlsInScope(urls, PROJECT_SCOPE), [
    PROJECT_SEED,
    `${PROJECT_SEED}step-2/`
  ]);
});

test("explainOutOfScope names the reason", () => {
  assert.equal(explainOutOfScope(PROJECT_SEED, PROJECT_SCOPE), null);
  assert.match(explainOutOfScope("https://other.example/", PROJECT_SCOPE), /different origin/);
  assert.match(explainOutOfScope("https://mgifford.github.io/other/", PROJECT_SCOPE), /path prefix/);
  assert.match(explainOutOfScope("nonsense", PROJECT_SCOPE), /invalid URL/);
});

test("crawlSiteForUrls drops sibling projects listed in a shared sitemap", async () => {
  const sitemap = `<?xml version="1.0"?>
<urlset>
  <url><loc>${PROJECT_SEED}</loc></url>
  <url><loc>${PROJECT_SEED}step-2/</loc></url>
  <url><loc>https://mgifford.github.io/dot-gov-scans/</loc></url>
  <url><loc>https://mgifford.github.io/dot-gov-scans/domains.html</loc></url>
</urlset>`;

  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    const href = String(url);
    if (href.endsWith("/sitemap.xml")) {
      return { ok: true, status: 200, text: async () => sitemap };
    }
    return { ok: false, status: 404, text: async () => "" };
  };

  try {
    const urls = await crawlSiteForUrls(PROJECT_SEED, 20, 1000);
    assert.deepEqual(urls, [PROJECT_SEED, `${PROJECT_SEED}step-2/`]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("a breadth-first crawl does not follow a link into a sibling project", async () => {
  // No sitemap anywhere, so the crawler falls back to following anchors.
  const pages = {
    [PROJECT_SEED]: `<a href="${PROJECT_SEED}step-2/">next</a><a href="https://mgifford.github.io/dot-gov-scans/">sibling</a>`,
    [`${PROJECT_SEED}step-2/`]: "done"
  };
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    const href = String(url);
    if (pages[href] !== undefined) {
      return { ok: true, status: 200, text: async () => pages[href] };
    }
    return { ok: false, status: 404, text: async () => "" };
  };

  try {
    const urls = await crawlSiteForUrls(PROJECT_SEED, 20, 1000);
    assert.deepEqual(urls, [PROJECT_SEED, `${PROJECT_SEED}step-2/`]);
    assert.ok(!urls.some((url) => url.includes("dot-gov-scans")));
  } finally {
    globalThis.fetch = originalFetch;
  }
});
