# Adding an external educational collection

**Status:** adapter boundary implemented and tested. No external collection is
configured or scanned.

The Goose Sighting integration is the first concrete consumer of reference
expectations. The planned collections are W3C Before and After Demonstration,
OpenAssessIt Accessible University, Acme Widgets and Atomic Accessibility.
They may not publish machine-readable expectations, and they must not be forced
to adopt the Goose schema.

## 1. What an adapter must provide

`scanner/reference-collections.mjs` accepts one normalised collection object.
The caller writes the small adapter that reads the publisher's material (HTML,
spreadsheet, annotations, prose) and produces this shape:

```js
{
  collectionId: "example-collection",      // stable kebab-case id
  title: "Example educational collection",
  publisher: "Example publisher",
  sourceUrl: "https://example.com/collection/",
  revision: "2026-12-11",                  // commit, release or capture date
  attribution: "Publisher-owned examples, reused with attribution.",
  machineReadable: false,
  targets: [{ url: "https://example.com/collection/page.html" }],
  executionConstraints: {
    browser: "chromium",
    viewport: { width: 1280, height: 800 },
    interactionSteps: []
  },
  expectations: [
    {
      id: "decorative-image",
      title: "Decorative image",
      targetUrl: "https://example.com/collection/page.html",
      requirement: { type: "wcag", id: "1.1.1" },
      outcome: "passed",                  // passed | failed | inapplicable |
                                          // context-dependent | unresolved | unknown
      locator: { type: "css", value: "#decorative" },
      reviewed: false,
      reviewProvenance: null
    }
  ]
}
```

`normalizeExternalCollection()` produces the same expectation shape used by the
Goose consumer, so matching, classification, the control matrix and the
comparison report are reused. Do not write a second comparison pipeline.

## 2. Rules

1. **Do not invent expectations.** If the publisher does not state an outcome,
   use `unknown`. It stays `unresolved` and cannot become a pass.
2. **Separate publisher claims from independent review.** `reviewed: true`
   requires `reviewedBy` and `reviewedAt`. Do not mark a publisher claim as
   independently reviewed.
3. **Keep attribution.** Every collection names its publisher, source URL and
   revision, and the report keeps that provenance.
4. **Do not adopt a foreign schema by renaming it.** A Goose-shaped file is
   still Goose data; a different collection gets its own adapter.
5. **Keep execution constraints explicit.** Interaction steps, browser,
   viewport and environment belong to the execution layer. They are not
   evidence that the state was reached.
6. **Do not claim external scans.** Configuring a collection is not running it.
   A production run needs maintainer approval.

## 3. What the adapter does not do

- It does not fetch the collection.
- It does not execute a browser or an engine.
- It does not calculate a false-positive rate, specificity or recall.
- It does not create a leaderboard or a composite score.
- It does not merge collection identities into the Goose namespace.

## 4. Adding the next collection

1. Create a small reader that produces the object above. Keep it next to the
   collection's own fixtures, not in the generic comparator.
2. Add a test fixture and a test that asserts `unknown` stays unresolved and a
   reviewed claim carries provenance.
3. Capture a versioned source snapshot (URL, revision, digest, retrieval time)
   using the same provenance discipline as `reference-snapshot.mjs`.
4. Run the existing comparison and matrix functions; do not copy them.
5. Record results as a separate collection report. Never add a second weekly
   workflow for one collection.
6. Ask the maintainer before a production run or any upstream contact.

## 5. Commands

```bash
# The adapter is a module, not a scheduled job.
node --test tests/unit/reference-collections.test.mjs
```

There is intentionally no plugin registry. If two collections genuinely need
different behaviour, extend the normalised shape with an optional field and a
test; do not build a framework in anticipation.
