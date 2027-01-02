# Gathering evidence with several screen readers

How to record what several screen readers say during the same user journey, and
compare the results. It uses the [Open Scans pilot](SCREEN-READER-PILOT.md) as a
worked example, but suits any site, including checking a patch before and after.

## Why more than one

Screen readers and browsers do not behave alike. In January 2027 the same Open Scans
page gave these results:

| What happened | Where |
|---|---|
| A form error in `role="alert"` was never spoken (6 tries of 6) | Orca with Firefox. It was spoken by Orca with Chromium, and by NVDA and VoiceOver |
| An empty required field was announced as invalid before anyone typed | Firefox with all three screen readers, and VoiceOver with WebKit. Not in Chromium or Edge |
| The finding's name was not spoken before its "Open evidence" control | NVDA. Orca and VoiceOver spoke it |

One pairing would have missed the first problem. It would also have blamed
the second on a screen reader, when the browser made the difference.

## 1. Write the journey

Choose a few tasks that matter, such as submitting a form or hearing an error. For
each, write down:

- the starting page and state
- the keys pressed or the control focused
- the information a person needs to hear, not an exact phrase

Use the same steps for every pairing. Wording differs: NVDA says "UR Ls" for "URLs".

## 2. Choose the pairings

| Screen reader | GitHub runner | Browsers used here |
|---|---|---|
| NVDA | Windows | Chromium, Firefox, Edge |
| VoiceOver | macOS | WebKit, Chromium, Firefox |
| Orca | Ubuntu 26.04 | Chromium, Firefox |

Start with one browser for each screen reader. Add others when a change affects
forms, live regions, focus or custom widgets, and before a release. Each run uses
energy and runner time, so run more pairings on demand, not on every commit.

Playwright's WebKit is not Safari. JAWS, TalkBack and VoiceOver on iOS need a person.

## 3. Record

These files can be copied and adapted:

| File | What it does |
|---|---|
| [`playwright.screen-reader.config.mjs`](../playwright.screen-reader.config.mjs) | Chooses the screen reader and browser |
| [`tests/screen-reader/real.spec.mjs`](../tests/screen-reader/real.spec.mjs) | The tasks, and `listen()`, which records speech |
| [`tests/screen-reader/voiceover.mjs`](../tests/screen-reader/voiceover.mjs) | Starts VoiceOver once for all tasks |
| [`screen-reader-pilot.yml`](../.github/workflows/screen-reader-pilot.yml) | Runs it on GitHub |

What we learned:

- **Wait for silence before acting.** Otherwise one step's speech lands in the next.
- **Keep listening after the action.** Polite announcements can take seconds.
- **Orca needs a real key press** after moving into the page, or it ignores the next
  focus change. See `enterPage()`.
- **Record versions.** Note the screen reader, browser, operating system, commit and date.
- **Use test content only.** Transcripts can contain anything on the page, and logs of
  public repositories are public.

## 4. Compare

Put the transcripts for one task side by side and ask:

1. Did each pairing speak the information the person needs?
2. Is anything silent, repeated, run together or out of order?
3. Does a difference follow the screen reader, the browser or only one pairing?
4. Does it happen again? Run a surprising result at least three times.

To check a patch, run the same journey before and after it, with the same versions.
Report what was lost as well as what improved. A fix for one pairing can harm
another, so rerun them all. Adding `aria-live` to the silent alert made Orca speak it in
Firefox, but NVDA then said it twice there. Using `aria-live="assertive"` without the alert
role worked in all eight pairings.

## 5. Report

Keep what was heard apart from what you conclude. For each finding, record:

- the task and the pairing, with versions
- the exact speech, before and after if relevant
- how many runs showed it
- whether the cause is the page, the browser, the screen reader or unknown
- the commit and a link to the run

Do not describe a screen reader difference as a WCAG failure by itself. Check the
page's code against the success criterion first.

## Limits

A script does not explore, recover from confusion or judge effort. Transcripts show
what was spoken, not whether a person could complete the task. Use them to find
problems and to prepare sessions with screen reader users, not to replace them.
