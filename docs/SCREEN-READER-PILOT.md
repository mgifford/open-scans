# Screen reader pilot

A trial of regular screen reader checks on the Open Scans site, using
[Guidepup](https://www.guidepup.dev/). It checks three key tasks: submitting a
scan, filtering a report and opening a finding.

| Layer | What it is | When it runs |
|---|---|---|
| Virtual Screen Reader | A simulation in Chromium | Pull requests that change the site or report interface |
| VoiceOver with WebKit, NVDA and Orca with Chromium | Real screen readers, driven by a script | Monthly, on demand, and when the pilot changes |

Run the [Screen reader pilot workflow](../.github/workflows/screen-reader-pilot.yml)
by hand before a significant release. Choose `orca` to run Orca alone, without using
Windows or macOS runners. Choose `more-browsers` to run the same tasks with
VoiceOver in Chromium and Firefox, NVDA in Firefox and Edge, and Orca in Firefox.
Playwright's WebKit is close to Safari but is not Safari.

This page is about testing Open Scans itself. To hear what other sites announce, see the
optional [screen reader transcript](SCREEN-READER-TRANSCRIPT.md). For other places
to use Guidepup, see the [handover](GUIDEPUP-HANDOVER.md). To repeat this on another
project, see [gathering evidence with several screen readers](MULTI-SCREEN-READER-EVIDENCE.md).

## What a result means

- A pass means the expected information was spoken in that setup. It is not a
  WCAG conformance result.
- It does not show that a person can complete the task. Testing with screen
  reader users is still needed.
- The simulation does not predict what NVDA, JAWS, VoiceOver or Orca will say. It also
  reads content inside closed `<details>` elements.
- JAWS, Safari itself, TalkBack and VoiceOver on iOS are not covered. Firefox and Edge run
  only when `more-browsers` is chosen.

Each run uploads transcripts of what was spoken. Read them: awkward or
repetitive speech can pass every check.

A failed VoiceOver job is not always a barrier. Hosted macOS runners can be
unavailable, and VoiceOver sometimes fails to start. Read the log before acting:
"VoiceOver cannot be started" is a tool failure, while an `AssertionError` shows
what was spoken instead.

To limit those failures, VoiceOver starts once and stays on for all the tasks.
It restarts only when a task fails and is tried again. NVDA restarts for each task.

## Run it locally

```bash
npm run test:screen-reader
```

The real screen reader tests change operating system settings and take over the
screen reader, so prefer the workflow. To run them on macOS, Windows, or
Linux (Ubuntu 26.04 or Debian 13 with kernel 7):

```bash
npx guidepup setup
```

```bash
npx guidepup install
```

```bash
npm run test:screen-reader:real
```

On Linux, put `xvfb-run dbus-run-session --` in front of the last command.

To use another browser, set `SCREEN_READER_BROWSER` to `chromium`, `firefox`, `webkit` or
`msedge`. Each transcript names the screen reader, the browser and its version.

The tests use local files at the published address and block all other requests.
They submit nothing to GitHub.
