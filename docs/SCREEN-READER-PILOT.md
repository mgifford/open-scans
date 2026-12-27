# Screen reader pilot

A trial of regular screen reader checks on the Open Scans site, using
[Guidepup](https://www.guidepup.dev/). It checks three key tasks: submitting a
scan, filtering a report and opening a finding.

| Layer | What it is | When it runs |
|---|---|---|
| Virtual Screen Reader | A simulation in Chromium | Pull requests that change the site or report interface |
| VoiceOver with WebKit, NVDA with Chromium | Real screen readers, driven by a script | Monthly, on demand, and when the pilot changes |

Run the [Screen reader pilot workflow](../.github/workflows/screen-reader-pilot.yml)
by hand before a significant release.

This page is about testing Open Scans itself. To hear what other sites announce, see the
optional [screen reader transcript](SCREEN-READER-TRANSCRIPT.md).

## What a result means

- A pass means the expected information was spoken in that setup. It is not a
  WCAG conformance result.
- It does not show that a person can complete the task. Testing with screen
  reader users is still needed.
- The simulation does not predict what NVDA, JAWS or VoiceOver will say. It also
  reads content inside closed `<details>` elements.
- JAWS, Firefox, TalkBack and VoiceOver on iOS are not covered.

Each run uploads transcripts of what was spoken. Read them: awkward or
repetitive speech can pass every check.

A failed VoiceOver job is not always a barrier. Hosted macOS runners can be
unavailable, and VoiceOver sometimes fails to start. Read the log before acting:
"VoiceOver cannot be started" is a tool failure, while an `AssertionError` shows
what was spoken instead.

## Known barriers

Barriers found but not yet fixed are listed in
[`known-barriers.mjs`](../tests/screen-reader/known-barriers.mjs). Each run
reports them without failing. When one is fixed, the test fails until its entry
is removed, so the list stays accurate. Do not add an entry to get a new
regression through review.

## Run it locally

```bash
npm run test:screen-reader
```

The real screen reader tests change operating system settings and take over the
screen reader, so prefer the workflow. To run them on macOS or Windows:

```bash
npx guidepup setup
```

```bash
npx guidepup install
```

```bash
npm run test:screen-reader:real
```

The tests use local files at the published address and block all other requests.
They submit nothing to GitHub.
