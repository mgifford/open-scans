# Report retention and archive policy

**Status:** stage 1 (read-only planning) implemented. No report has been deleted or
uploaded yet.

The repository's generated reports are evidence, not build output. They must remain
available, but they do not all need to live in the working tree forever.

## Current footprint (2026-11-30)

| Measure | Value |
| :--- | ---: |
| `reports/` working tree | **4.05 GB** |
| Report directories | **430** |
| Older than 60 days (before 2026-10-01) | **369 directories / 2.92 GB** |
| Git repository size (GitHub API) | about **263 MB** |
| `.git` on disk | about **268 MB** |

`reports/pages/` adds about 30 MB and is not part of this policy.

## The important distinction

Zipping old directories and deleting them from `main` will shrink the working tree, the
Pages publish payload and checkout time. It will **not** shrink the Git clone much: Git
already stores the old blobs compressed, and deleting files does not remove history.
A `.zip` committed to the same repository would make history larger.

To actually remove old data from the repository history you need a separate archive store
plus a history rewrite. That is destructive and is not part of this stage.

## Retention rule

- Archive report directories older than **60 days**.
- Always keep the **newest 5** scans per issue live. `scanner/analyse-trends.mjs` reads the
  five most recent `report.json` files, so keeping five preserves trends.
- Keep `reports/issues/*/trends.json` live; they are small and are not scan directories.
- Keep the archive manifest and an index of archived reports live.

The cutoff and keep-count are arguments; these are the defaults.

## Archive format and location

- Create one compressed archive per report directory:
  `issue-<n>__<timestamp>.tar.gz`.
- Upload the archive to **GitHub Releases** (this repository or a dedicated
  `open-scans-archive` repository). Release assets live outside Git history.
- Write a manifest with the source path, archive name, SHA-256, size and timestamp.
- Add an entry to an archive index so the report can still be found and downloaded.
- Do **not** commit the archives to `main`.
- Do **not** use GitHub Actions artifacts as the archive: they expire.

The stage-1 script uses `tar -czf`. If the project standardises on `.zip`, the pipeline can
switch without changing the selection policy.

## Deletion gate

A live directory may be removed only after:

1. the archive exists in the release store;
2. its SHA-256 matches the manifest;
3. the asset downloads successfully;
4. the archive index has an entry and a link;
5. a reviewer has checked a dry-run plan.

The stage-1 tool has no delete or upload path at all. Those are deliberate stage-2
operations. New scans use the compact report profile by default; see
[`REPORT-PROFILES.md`](REPORT-PROFILES.md). Full evidence is an explicit opt-in and should
be archived rather than committed to `main`.

## Trend and index constraints

- `analyse-trends.mjs` loads the newest five `report.json` files per issue; this is why the
  policy keeps five.
- `generate-reports-html.mjs` indexes all report directories. Archived reports will drop
  out of that index; the archive index must provide the alternative link.
- `generate-trends-html.mjs` uses the latest report per issue; keeping five covers it.
- Do not delete `trends.json` or the issue directory itself.

## Redundancy

Do not selectively delete `observations.json`, `correlation.json`,
`accessibility-context.*`, `patterns.csv`, `report.csv` or collector artifacts just to save
space. They are evidence. Archive the complete directory; a future "light archive" would
need its own review and a documented list of what was dropped.

## Stage 1 command

```bash
# Plan only; nothing is deleted
node scripts/archive-old-reports.mjs --json

# Plan with a different cutoff/keep count
node scripts/archive-old-reports.mjs --older-than-days=60 --keep-latest=5

# Create local archives for a small sample, with SHA-256 manifest
node scripts/archive-old-reports.mjs --zip-out=.tmp/report-archive --limit=3
```

The plan reports the cutoff, the number of directories kept live, the candidates, their
total size, and the largest candidates. The script does not upload, delete or modify the
repository.

## Stage 2 (not implemented)

A detailed draft, with current sizes and the effect on links, is in
[REPORT-ARCHIVE-PLAN.md](REPORT-ARCHIVE-PLAN.md).

1. Upload the archives to a GitHub Release or archive repository.
2. Verify the asset SHA-256.
3. Add `reports/archive-index.json` and a small archive page linking each release asset.
4. Remove the live directories only after 1–3 pass.
5. Regenerate `reports.html` so archived entries are linked rather than silently missing.

## Long-term option

The cleanest fix is to stop committing new reports to `main`: deploy the Pages site from a
GitHub Actions artifact and keep only recent reports in the repository. Old reports would
go straight to the release archive. That avoids growing Git history in the first place and
is a larger migration than the 60-day archive job.

## Non-goals

- No history rewrite or force-push without explicit approval.
- No archive of the latest five scans per issue.
- No selective deletion of evidence.
- No model calls or automatic judgement about whether an old report is useful.
