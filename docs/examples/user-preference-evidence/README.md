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
- `passive-sample.json` — a `user-preference-evidence-collection/1` example
  produced by the real P1a–P1c collector in Chromium against the committed local
  fixture. The `example.invalid` URL is fulfilled by Playwright routing. It
  contains observed, no-signal, candidate-override, focus-weak-signal,
  `light-dark()` and system-colour cases.
- `passive-measurement.json` — five-run local fixture measurement made by
  `scripts/measure-user-preference-passive.mjs`: capture timing, zero network
  requests during capture and collection size. It is not a full-scan cost.
- `report-summary-sample.json` — the P3a `user-preference-evidence-report/1`
  summary derived from `passive-sample.json`, produced by
  `scripts/render-user-preference-report-summary-fixture.mjs`. It shows the
  bounded page counts that may appear in a report; it adds no new evidence.

Regenerate with:

```sh
npm run render:user-preference-fixture
npm run measure:user-preference-baseline -- --runs=9
npm run render:user-preference-passive-fixture
npm run measure:user-preference-passive -- --runs=5
npm run render:user-preference-report-summary
```

The sample has no conformance, pass/fail or severity field. `override-candidate`
is a prompt for contextual review. `not-observed` means only that the signal
was absent from the declared completed scope. See
[the P0 guide](../../USER-PREFERENCE-EVIDENCE.md) for the vocabulary and
migration plan, and [the passive collector guide](../../USER-PREFERENCE-PASSIVE.md) for the
passive collector's exact scope, caps and opt-in. The report summary contract
and accessible section are in [the P3a guide](../../USER-PREFERENCE-REPORT.md).
