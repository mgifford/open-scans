# Timeout Configuration

This document describes the timeout and page limits in the scanner. They exist so a
GitHub Actions scan cannot run indefinitely, cannot be killed before it writes its report,
and cannot produce a report that GitHub will reject.

## Overview

The scanner has four layers of protection:

1. **Per-URL timeouts** stop one slow page from blocking the scan.
2. **A total scan timeout** stops starting new URLs with enough time left to write and
   publish the report.
3. **A hard URL cap** keeps a single report within GitHub's file and Pages limits.
4. **Workflow job timeouts** are a final backstop below GitHub's six-hour maximum.

## Default limits

| Setting | Default | Description |
| :--- | ---: | :--- |
| `FETCH_TIMEOUT_MS` | 30,000 (30s) | Initial HTTP fetch |
| `PER_URL_TIMEOUT_MS` | 60,000 (1min) | Total time for one URL, including audits |
| `TOTAL_SCAN_TIMEOUT_MS` | 7,200,000 (2h) | Hard scan ceiling |
| `TOTAL_SCAN_TIMEOUT_BUFFER_MS` | 900,000 (15min) | Stop starting new URLs this early; leave time for the last URL, report generation and commit |
| `MAX_URLS_PER_SCAN` | 100 | Hard cap on URLs scanned in one run; 500 URLs may be submitted, but the scan stops at 100 |
| `ALFA_PAGE_TIMEOUT_MS` | 30,000 (30s) | ALFA page load |
| `ALFA_COMMAND_TIMEOUT_MS` | 180,000 (3min) | ALFA command execution |
| `PLAYWRIGHT_NAV_TIMEOUT_MS` | 30,000 (30s) | Playwright navigation |
| `PLAYWRIGHT_LAUNCH_TIMEOUT_MS` | 30,000 (30s) | Browser launch |
| `NETWORK_IDLE_TIMEOUT_MS` | 10,000 (10s) | Best-effort network-idle wait; never blocks the scan |
| `SCANNER_CLEANUP_TIMEOUT_MS` | 30,000 (30s) | Best-effort Equal Access browser-pool close; a stuck close forces process exit |

## Why these defaults

### Two hours, with a 15-minute reserve

GitHub Actions permits jobs up to six hours. Open Scans deliberately caps a scan at two
hours, and `scan-request.yml` sets a **120-minute job timeout** for the single-issue path.
The scanner stops starting new URLs at **1h45** (`TOTAL_SCAN_TIMEOUT_MS` minus the
15-minute buffer), so the last URL, the assisted collector, report generation, the redaction
pass and the commit can finish inside the job.

The two-hour figure is the scan's wall-clock ceiling, not a promise that every scan runs
that long. A scan that reaches 1h45 stops, records the skipped URLs and publishes the
partial report.

### 100 URLs per scan

A six-page report from the reference site is about 13 MB across `report.json`,
`report.html`, observations, context and collector artifacts. That is roughly 2 MB per
page in total and about 0.7 MB per page for `report.json` alone.

GitHub rejects individual files over 100 MB and imposes size limits on Pages and the
repository. A 100-URL cap keeps `report.json` well below the file limit and limits how
much a single scan can add to the repository. The issue form still accepts up to 500
submitted URLs, but the scanner scans only the first 100 and records the rest as skipped
by the cap. Split larger lists into separate issues.

The cap is intentionally configurable. Do not raise it without measuring the resulting
report size.

### Measured examples (2026-11-30)

| Scan | URLs | Scan time | Report directory | `report.json` |
| :--- | ---: | ---: | ---: | ---: |
| gdhf.digital, axe + AccessLint, Chromium | 20 | 9.5 min | 3.5 MB | 2.0 MB |
| openehr.org, Sa11y + axe, WebKit, assisted (cap 25) | 100 | 52.4 min | 56 MB | 25 MB |
| openehr.org, Sa11y + axe, WebKit, assisted (cap 100) | 100 | 46.5 min | 27 MB | 7.3 MB |
| Record a Goose reference, assisted | 6 | 29 s assisted pass | 13 MB | 4.4 MB |

Report size is site-dependent. The 100-page scan stayed well below the 100 MB per-file
limit and finished in 1h10m, under the 2-hour ceiling. New scans default to the compact
profile; the same 100-page report measured **20.6 MB** compact versus 27.8 MB full
(25.9% smaller; see [`docs/REPORT-PROFILES.md`](docs/REPORT-PROFILES.md)). Its 2026-11-30 assisted inventory
was partial at 25 of 100 pages because the collector cap was then 25. The cap is now
**100 pages** with a **12,000-item** total and a **20 MB** artifact target; a full
100-page assisted run is still to be measured. The earlier 25-page assisted capture used
3.3 MB, so the 100-page artifact should be checked before the 20 MB target is confirmed.

## Customizing limits

Set these in the scan workflow's `env` block (or the shell for a local run):

```yaml
env:
  TOTAL_SCAN_TIMEOUT_MS: "7200000"        # 2h scan ceiling
  TOTAL_SCAN_TIMEOUT_BUFFER_MS: "900000"  # stop new URLs at 1h45
  MAX_URLS_PER_SCAN: "100"                # hard URL cap
  FETCH_TIMEOUT_MS: "30000"
  PER_URL_TIMEOUT_MS: "60000"
  ALFA_PAGE_TIMEOUT_MS: "30000"
  ALFA_COMMAND_TIMEOUT_MS: "180000"
  PLAYWRIGHT_NAV_TIMEOUT_MS: "30000"
  PLAYWRIGHT_LAUNCH_TIMEOUT_MS: "30000"
  NETWORK_IDLE_TIMEOUT_MS: "10000"
  SCANNER_CLEANUP_TIMEOUT_MS: "30000"
```

`scan-request.yml`, `scan-issue-queue.yml` and `scheduled-scan-queue.yml` all set the
two-hour scan ceiling, the 15-minute buffer and the 100-URL cap. `scan-issue-queue.yml`
scans multiple issues in one job. `scheduled-scan-queue.yml` runs one matrix job per due
issue, with a 150-minute job timeout and a 130-minute wrapper around the scanner so a
post-scan cleanup hang cannot hold the job until GitHub's six-hour maximum.

## Behaviour

### Total scan cutoff

Before starting each URL, the scanner checks:

```text
elapsed > TOTAL_SCAN_TIMEOUT_MS - TOTAL_SCAN_TIMEOUT_BUFFER_MS
```

If true, it starts no new URL. A URL already in progress is allowed to finish. The scan
records `skippedDueToTimeout`, includes everything scanned so far, and reports:

```text
Approaching total scan timeout limit (120 minutes; 15 minute buffer). Stopping scan.
WARNING: Scan incomplete. N URLs were skipped due to timeout.
```

The Markdown report and issue comment include the skipped count.

### URL cap

After validation, the scanner scans at most `MAX_URLS_PER_SCAN` accepted URLs. If the
accepted list is longer, the remainder is recorded as `skippedDueToPageCap`; the report
and issue comment say the per-scan URL cap was reached. The accepted count stays visible,
so a partial report is not mistaken for a complete one.

### Per-URL timeout

When one URL exceeds `PER_URL_TIMEOUT_MS`:

- that URL is aborted;
- an error is recorded for it;
- the scan continues with the next URL.

### Cleanup timeout

After the report is written, the scanner closes the Equal Access Checker browser pool. That
close is best-effort: it is bounded by `SCANNER_CLEANUP_TIMEOUT_MS` (30s), and if it still
has not returned the process exits about a second later. The report and stdout summary are
already written, so a stuck browser process cannot hold the Actions job.

### Component cascade

1. Fetch timeout aborts the request.
2. ALFA page timeout aborts the page load.
3. ALFA command timeout kills the process.
4. Playwright navigation timeout aborts navigation.
5. Network-idle timeout is best-effort and never blocks the scan.
6. Per-URL timeout aborts the whole URL scan.
7. Total scan timeout stops new URLs.
8. Workflow job timeout is the final backstop.

## Recommendations

- Keep scans at **50–100 URLs**. Split larger lists into separate issues.
- Do not raise `MAX_URLS_PER_SCAN` without measuring the report size on the target site.
- If reports are still too large, lower the cap rather than raising the timeout.
- Use a smaller `PER_URL_TIMEOUT_MS` for very large lists; keep the two-hour ceiling.
- For slow sites, increase the per-URL timeout, not the total cap.

## Monitoring

Useful log lines:

```text
[1/100] Scanned https://example.com in 1234ms
Approaching total scan timeout limit (120 minutes; 15 minute buffer). Stopping scan.
WARNING: Scan incomplete. 25 URLs were skipped due to timeout.
WARNING: URL cap. 40 accepted URLs were not scanned because the scan cap is 100.
Successfully scanned: 100/100 candidates
```

The report includes scan duration, accepted/scanned counts, and both skip reasons. The issue
comment includes the same warning.

## Troubleshooting

**A scan stops at 1h45:** that is the intended cutoff. The last URL plus report/commit needs
the 15-minute buffer. Split the list or accept the partial report.

**More than 100 URLs were accepted but only 100 scanned:** the URL cap. Split the list.

**The report is too large to push:** lower `MAX_URLS_PER_SCAN`; do not raise the timeout.
GitHub rejects individual files over 100 MB and has Pages/repository size limits.

**A single page hangs:** check `PER_URL_TIMEOUT_MS` and the component timeouts. A page that
exceeds the per-URL timeout is recorded and the scan continues.
