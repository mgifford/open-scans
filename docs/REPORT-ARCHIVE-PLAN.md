# Plan for archiving old reports (stage 2)

**Status:** draft for review, 2026-12-26. Nothing has been built, uploaded or deleted.

This is the detail behind stage 2 of [the retention policy](REPORT-RETENTION.md). The policy
decides what to archive. This plan covers how to do it without breaking links, and what it saves.

## What it would do

Measured on `main` on 2026-12-26 with `node scripts/archive-old-reports.mjs --json` and a trial
compression that was not kept.

| Measure | Now | Moved by this plan |
| :--- | ---: | ---: |
| Scan reports | 507 | 135, from 14 issues, dated 21 February to 26 October 2026 |
| Size in the repository | 5.64 GB | 1.48 GB (26%) |
| Size as compressed archives | – | 143 MB, the largest 7.7 MB |
| Published site, before compression | about 1.24 GB | about 0.29 GB, leaving about 0.95 GB |

The published site is the strongest reason to act: GitHub's limit for a Pages site is 1 GB.
Deployments still succeed today, but the site is over that limit.

**What it would not do:**

- The Git download stays about the same size (436 MB according to GitHub), because history keeps
  the old files.
- It does not stop growth. Scans added about 0.9 GB in November and 1.5 GB in December, so one
  month's scans can replace everything this moves. See [Growth](#growth).

## Do first: smaller checkouts, with nothing deleted

`deploy-pages.yml` checks out every report's JSON, then leaves all of it out of the site. That is
about 4.5 GB of the 5.7 GB written to disk, for 46 runs in the last 30 days. Files are compressed
for the download, so that part is smaller: 72 MB instead of 346 MB in a trial. The checkout takes
58 of the job's 107 seconds.

Leaving `reports/**/*.json` and `*.json.gz` out of that checkout would avoid most of this. It
needs no archive and is easy to undo. The scan workflows also check out everything, but they
rebuild `reports.html` from every `report.json`, so they need more care.

## The main risk: broken links

Scan comments on issues link straight to report files. In the oldest 400 comments, 672 links
point to 112 of the 135 reports. Other sites may link to them too. Deleting the folders would break
every one of those links.

**Proposal:** leave two small files at each old address.

- `report.html`: a short page that says the report is archived, names the site or issue and scan
  date, and links to the download, the issue and the latest report.
- `report.md`: the same information, for the links that open on GitHub.

Links to `report.csv` and `report-overlap.md` would still break. The CSV files are 7.6 MB in total,
so they could stay where they are instead.

## Steps

Each step is a separate pull request or a reviewed manual run.

1. **Smaller deploy checkout**, as above.
2. **Build the archive tool.** It creates the archives, uploads them to a GitHub release, downloads
   each one again and compares its SHA-256. It has no delete option.
3. **Trial with three reports.** Upload them, check them, and open the downloads on Windows, macOS
   and Linux. Nothing is removed from `main`.
4. **Archive all 135** and commit `reports/archive-index.json`: issue, scan date, download link,
   size and SHA-256.
5. **Add the archive page and link pages.** Add a page listing archived reports, linked from
   `reports.html`. Teach the code below about archived reports.
6. **Remove the originals** in one pull request that you review and merge. It lists every folder and
   shows that each one passed the checks in step 2.

Later rounds repeat steps 4 to 6. They should stay manual until at least two rounds have gone well.

## Code that must change before step 6

| File | Why |
| :--- | :--- |
| `scanner/generate-reports-html.mjs` | Lists a report only if it finds `report.json`, so archived reports would disappear and log an error. |
| `scanner/report-archive.mjs` | Would select the small link pages for archiving again. |

Trend analysis and issue comments use the newest four or five scans, which always stay. The five
reports used by the unit tests are too recent to be selected, but they would be one day. The tool
should refuse to archive any report listed in `unit-tests.yml`.

## Accessibility of the archive

- The archive page and link pages use the site's normal layout and pass the same checks as other
  pages, including at 320px and without JavaScript.
- Each download link names the site or issue, scan date, format and size, for example "Issue 62, 29
  July 2026 (ZIP, 8 MB)". A page of links that all say "Download" would not do.
- The table has a caption and proper headers.
- Each archive contains the original `report.html`, so it can still be read in a browser.

## Safety checks

A report folder may be removed only when:

1. its archive has been uploaded, downloaded again, and matches its SHA-256;
2. the files inside match the folder on `main`, by name and content;
3. it is in the archive index and its link works;
4. it is not one of the newest five for its issue, and no test uses it;
5. a maintainer has reviewed the list.

**To undo it:** revert the pull request, because Git history keeps the files. The archives are a second
copy. Neither is a backup outside GitHub.

## Growth

Archiving once is not enough. After step 6, look at:

- why recent scans are larger: December's 75 scans average about 20 MB each, against 6 MB for the
  first six months;
- compressing `report.json` in new scans, because these files shrink about tenfold;
- publishing the site without committing each report to `main`, the policy's long-term option.

## Decisions needed

| Question | Recommendation |
| :--- | :--- |
| Where should archives live? | Releases in this repository. A second repository adds upkeep and needs its own access. |
| ZIP or `tar.gz`? | ZIP. It opens without extra software on Windows and macOS. The planning tool makes `tar.gz` today, so this is a small change. |
| Keep the CSV files at their old addresses? | Yes. They cost 7.6 MB and keep those links working. |
| Is 60 days right? | Yes, for the first round. 30 days would move 1.77 GB instead of 1.48 GB. |

## Not included

No rewriting of Git history, no deletion of individual evidence files, no automatic deletion, and no
change to how scans run.
