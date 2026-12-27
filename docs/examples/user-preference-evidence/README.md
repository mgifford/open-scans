# User-preference evidence examples

These files are **synthetic contract examples**, not scans of a real page.

- `sample.json` — `user-preference-evidence/1` document. It contains two
  completed/partial inspection scopes for forced colours, a completed
  no-signal scope for reduced motion, an inline implementation signal, an
  external override candidate, and redacted URLs. It is produced by
  `scripts/render-user-preference-fixture.mjs` and validated by the P0 tests.
- `baseline.json` — current measurement of a committed 50-page report for
  issue 461, produced by `scripts/measure-user-preference-baseline.mjs`. It
  records the pre-collection counts, artifact sizes and JSON parse timing. It
  is not a performance target or an accessibility claim.

Regenerate with:

```sh
npm run render:user-preference-fixture
npm run measure:user-preference-baseline -- --runs=9
```

The sample has no conformance, pass/fail or severity field. `override-candidate`
is a prompt for contextual review. `not-observed` means only that the signal
was absent from the declared completed scope. See
[the P0 guide](../../USER-PREFERENCE-EVIDENCE.md) for the vocabulary, boundaries
and migration plan.
