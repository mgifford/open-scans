# Scanner trust and target boundaries

This note records the 2026-12-27 hardening of issue-driven scanning. It is a
boundary description, not a security guarantee or a claim about every request a
browser makes.

## Workflow split

`scan-request.yml` and `performance-scan.yml` no longer run page-loading and
publishing in one privileged job.

- The `scan` job has read-only repository permissions plus `models: read` only
  in the scan-request workflow (the explicit REMEDIATE path). It checks out
  without persisted credentials, runs the page-loading engines, and uploads a
  short-lived artifact containing scan output. It has no push, issue, or
  deployment permission. Artifact upload is an Actions runtime operation, not a
  repository write.
- The `publish` job declares `needs: scan`. Only it has `contents: write`,
  `issues: write` and `actions: write`. It downloads the scan artifact, prepares
  and commits reports, dispatches the Pages build, comments on the issue, closes
  it, and regenerates trends (`scan-request.yml`). It does not load submitted
  pages.
- `performance-scan.yml` passes `valid`, `mode` and `exit_code` through job
  outputs. Its publish job runs after a failed or invalid scan only to post the
  existing failure comment and fail the workflow; it commits only when
  `exit_code == '0'` and evidence exists. Browser raw artifacts are uploaded
  separately by the read-only scan job.
- Workflow-level permissions are empty. Job-level permissions grant only the
  listed scopes. The read-only checkout uses `persist-credentials: false`.

The staging artifacts are bounded by retention (`1` day for scan result
payloads; `14` days for raw performance artifacts) and are not a replacement
for the existing report redaction. Artifact content from a submitted page is
still treated as untrusted data by the publish job.

## Target validation

`scanner/validate-targets.mjs` now blocks:

- IPv4 special-use ranges including loopback, RFC 1918, link-local, CGNAT
  `100.64.0.0/10`, documentation, benchmark, multicast and reserved ranges;
- IPv6 special-use ranges including loopback/unspecified, IPv4-mapped and
  IPv4-compatible addresses, NAT64, Teredo/6to4, unique-local, link-local,
  site-local, multicast and documentation ranges;
- trailing-dot forms, `localhost`, `*.localhost`, `*.local`, `*.internal`,
  `*.localdomain`, `*.home.arpa`, IPv6 zone identifiers and single-label
  hostnames.

`validateTargetWithDns()` and `validateTargetsWithDns()` resolve hostnames and
reject if any answer is blocked, if the answers are mixed public/private, or if
resolution fails. The synchronous `validateTarget()` remains available for
already-parsed input checks; it cannot resolve names and is not a substitute for
the DNS-aware gate.

The scan fetch path uses `safe-fetch.mjs`, which handles redirects manually,
validates every `Location` resolution before the next request, limits redirects
and rejects non-http(s) targets. Crawl fetches use the same helper (with
non-page documents allowed for sitemap/robots/JSON resources). Page-level
Playwright navigation routes also check browser-generated navigation requests;
the initial URL for that guard must already have passed the DNS-aware gate.

`performance-source-loader.mjs` uses the same address classification for its
existing DNS-aware preflight and evidence fetches. Performance candidate
preflight already rechecks each redirect before Lighthouse/Sitespeed is
started.

## Browser sandbox

The QualWeb launch no longer passes `--no-sandbox` or
`--disable-setuid-sandbox`; Lighthouse's Chrome flags no longer pass
`--no-sandbox`. Existing headless, GPU-disable and shared-memory flags remain.
The sandbox is the normal browser process sandbox; this change does not
fabricate one when a host platform cannot enable it.

## Residual boundary

This is defence in depth for the noted issue-driven scan defects, not a
network sandbox for arbitrary page content. A resolved address can change
between validation and the operating system's connection (DNS rebinding), and
third-party subresources, service workers, external engine processes (ALFA,
Equal Access, QualWeb) and non-navigation browser requests are not fully
interposed by the Node/inline Playwright guards. The read-only scan job and
artifact boundary are the primary containment for those browser-request paths.
Do not run with a write-capable token merely to make a browser process work.
