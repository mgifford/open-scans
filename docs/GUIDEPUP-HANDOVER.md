# Guidepup handover: where to use it next

**Date:** 2026-12-27. Start here to continue the screen reader work in a new session.

[Guidepup](https://www.guidepup.dev/) drives screen readers from a script. It checks
what is announced. It does not show that a person can complete a task, so it adds to
testing with screen reader users and does not replace it.

## What Open Scans has now

| Use | Where | When it runs |
|---|---|---|
| Check the Open Scans interface with the simulator | [Pilot](SCREEN-READER-PILOT.md) | Pull requests that change the interface |
| The same tasks with VoiceOver and NVDA | [Pilot](SCREEN-READER-PILOT.md) | Monthly and on demand |
| Transcript of any scanned site, simulator only | [Transcript](SCREEN-READER-TRANSCRIPT.md) | Only when a scan asks for it |

## Which tool to choose

| Tool | Runs on | Good for | Status here |
|---|---|---|---|
| Virtual Screen Reader | Any runner with a browser | Every pull request; names, order and live messages | In use |
| NVDA | Windows runner | Key tasks, monthly or before a release | In use |
| VoiceOver | macOS runner | Key tasks, monthly or before a release | In use; sometimes fails to start |
| Orca | Linux, in Guidepup's container | A real screen reader without Windows or macOS | **Not tried** |

**Try Orca first.** It is open source, and a Linux container could make real screen
reader checks practical more often. The
[support matrix](https://www.guidepup.dev/docs/reference/support-matrix) asks for Linux
kernel 7 with Ubuntu 26.04 or Debian 13. A container uses its host's kernel, so
first check whether GitHub's Linux runner meets that. The
[Orca container](https://www.guidepup.dev/docs/guides/orca-docker) has no browser; install
one. Its tag must match the installed `@guidepup/guidepup` version, and commands need
`xvfb-run dbus-run-session --` in front.

## Where else it might help

Guidepup already appears in these repositories. Check each before adding anything:

| Repository | What was found |
|---|---|
| `design-system-lab` | A VoiceOver workflow. The best existing model for component comparisons |
| `blocknote-diff-lab` | Simulator tests of BlockNote previews |
| `drupal-core-lab`, `drupal-core` | Scripts for Drupal issue 3619387, sidebar errors |
| `accessibility-sandbox` | VoiceOver and NVDA experiments in `hidden/` and `disabled/` |

The suggestions below come from each repository's public description, not from its code.
Confirm the interface and its existing tests first.

| Priority | Repository | What to check |
|---|---|---|
| 1 | `drupal-core-lab` | Turn the one-off scripts into repeatable checks of admin tasks: form errors, dialogs, status messages. Results could support Drupal core issues |
| 1 | `a11y-svg`, `a11y-mermaid-studio` | Whether exported SVGs are announced with a useful name and description. This is their main promise |
| 1 | `alt-text-scan` | Hearing alt text in its place on the page shows whether it helps or repeats nearby text |
| 2 | `markdown-slides-editor`, `whisper-slides` | Slide changes, notes and captions: announced once, in order |
| 2 | `EchoLocate`, `AirScript` | Live captions: polite, complete and not overwhelming |
| 2 | `a11y-maps` | Map controls and the text alternative |
| 2 | `contrast-plus`, `top-task-finder`, `inclusive-emergency-readiness` | Results and errors that appear without a page load |
| 3 | `vital-core`, `daily-dap`, `daily-cap`, `edu-scans`, `dot-gov-scans` | Their own report tables and filters. Do not add transcripts to large fleet scans |
| 3 | `ACCESSIBILITY.md`, `accessibility-skills` | Guidance on when to use a simulator and when to use a real screen reader |

For a static page that only needs reading through, request an Open Scans transcript
instead of adding tests to that repository.

## Copying the approach

1. Pick two or three tasks people come to do. Do not test every page.
2. Start with the simulator in Chromium: `tests/screen-reader/virtual.test.mjs` and
   `pages.mjs`. They serve local files and block other requests.
3. Break something on purpose, such as removing a label, and confirm the test fails.
4. Add NVDA or VoiceOver only for tasks that matter, monthly or before a release:
   `real.spec.mjs` and `screen-reader-pilot.yml`.
5. Read the transcripts. Awkward speech can pass every check.
6. Run only when the interface changes, to limit runner time and energy.

Read [the lessons learned](LESSONS-LEARNED-2026-12-27.md) first; they cover the timing,
line-ending and start-up problems.

## Still open in Open Scans

- Try the transcript option on a scheduled scan.
- Run the skipped-field notes in a GitHub Actions scan. They were tested locally and on
  one live form.
- Check the new checkbox and report link with a real screen reader.
- Read the first monthly VoiceOver and NVDA transcripts, due 3 January 2027.
- The submit page opens GitHub after 2 seconds, which can cut off the success message.
  A "Continue to GitHub" link would let people move on when ready.
- Confirm the unnamed menus on hamilton.ca with a real screen reader before reporting
  them to the city. Evidence is in
  [#568](https://github.com/mgifford/open-scans/issues/568).

## Prompt for the next session

> Read `docs/GUIDEPUP-HANDOVER.md` in mgifford/open-scans. Find out whether Orca runs
> through Guidepup's container on a GitHub Linux runner, using the existing pilot tasks.
> Keep it on demand only, and report what works before changing any schedule.
