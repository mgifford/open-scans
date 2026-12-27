# Lessons learned: screen reader checks with Guidepup

**Date:** 2026-12-27
**Context:** the screen reader pilot (#552), the silent-message fixes (#553) and the
optional scan transcript (#563, #566, #570). Scans #564, #565 and #568 supplied the
evidence.

## 1. A first real scan finds what tests do not

All tests passed before scan #565 of hamilton.ca. That scan then showed two faults:
the transcript said "none found" on a page with an unnamed combobox, and nine of its
ten pages were near-identical alerts. Scan #568 showed a third: the simulator says
nothing for a date field. Run a new feature on a large outside site before relying on it.

## 2. "None found" is a claim

The first count matched only a bare role, such as "link". It missed "combobox, has
popup listbox, not expanded". Ask the simulator for the name instead of reading its
wording, and treat a zero from a new check as unproven until it has caught a known fault.

## 3. A tool's silence needs a note

The simulator skips date, time, month, week, password, file and colour fields. Without
a note, a reader could think the field was missing or fine. The transcript now marks
each one, and a test fails if a future version starts reading them.

## 4. The simulator is a prompt for review, not a verdict

- It reads content inside closed `<details>` elements.
- It read out raw `<iframe>` code from a tag manager on every Hamilton page.
- It does not follow real screen reader wording.

Confirm anything important with a real screen reader and in the page's code. A saved page can also
mislead: `style="display: none"` on a menu looked hidden, but the site's CSS
still showed it. Check the computed style in a browser.

## 5. Real screen readers do run on GitHub, with limits

- **VoiceOver** exposes only its latest phrase, so a usage hint can replace the one that
  matters. Sample often and wait about 8 seconds for polite messages.
- **VoiceOver** sometimes cannot start, and macOS runners are not always available. Read
  the log before calling a failure a barrier.
- **NVDA** says "UR Ls" for "URLs". Match meaning, not exact spelling.
- **Windows** changes line endings on checkout, which broke a hashed file. Turn
  `core.autocrlf` off first.

## 6. One URL is not one page

An issue with a single URL looks for up to 50 pages. Add `Pages: 1` under the URL to
scan one page, or list the pages. Listing ten varied pages gave a far more useful
transcript than letting the crawler choose, with a fifth of the pages scanned.

## 7. Search before saying something is not there

At the start, Guidepup was reported in only two other repositories. A code search at the
end also found it in `accessibility-sandbox`, `drupal-core` and `drupal-core-lab`.
Search all repositories before answering "where do we use this?".

## Preventive actions

- Keep the transcript opt-in and free of scores, findings and conformance claims.
- Give each new check a known fault to catch before trusting its zero.
- When Guidepup is upgraded, run the unit and simulator tests and re-read one transcript.
- See [GUIDEPUP-HANDOVER.md](GUIDEPUP-HANDOVER.md) for where to use this next.
