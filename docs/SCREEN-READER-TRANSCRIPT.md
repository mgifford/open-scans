# Optional screen reader transcript

A scan can publish what a simulated screen reader announces on the scanned pages,
as a text file for a person to read. It is off by default and runs entirely on
GitHub's servers.

## Turn it on

Any one of these is enough:

| Where | What to do |
|---|---|
| Submit form | Tick "Add a simulated screen reader transcript" |
| Issue form | Tick "Publish a simulated screen reader transcript" |
| Issue title | `SCAN: SCREEN-READER: Homepage` |
| Issue body | `Screen reader transcript: yes` |
| Command line | `--screen-reader-transcript` |
| Environment | `OPEN_SCANS_SCREEN_READER_TRANSCRIPT=1` |

Scheduled issues accept the same title keyword and body line.

## What you get

`screen-reader-transcript.txt` is published beside the report and linked from it.
For each page it lists every announcement from top to bottom, and marks and
counts controls and images with no name, and fields named only by a placeholder.

It adds no findings, counts or scores, and does not change the rest of the report.

## Limits

- It uses Guidepup's Virtual Screen Reader, a simulation. NVDA, JAWS and VoiceOver
  can announce the same page differently. Testing with screen reader users is
  still needed.
- It always uses Chromium, even when the scan uses Firefox or WebKit.
- It reads the page as loaded. It does not open menus, submit forms or follow links.
- It cannot read date, time, month, week, password, file or colour fields. The
  transcript marks where each one is, so check them by hand.
- It can read content inside closed `<details>` elements, which people would not hear.
  It reads only the top document, not content inside frames.
- It covers up to 10 scanned pages, chosen from as many parts of the site as
  possible, with 1,500 announcements a page and about 5 minutes in total. The file
  says what was not read.
- One URL starts a crawl of up to 50 pages. For a better sample, list the pages you
  care about, or add `Pages: 1` under the URL to scan only that page.
- It opens each page once more, so it uses extra time and energy. Leave it off
  when nobody plans to read the result.

If it fails, the ordinary report is still published and says that the transcript
failed.
