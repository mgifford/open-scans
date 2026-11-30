# Assessment resource budget and measured overhead

**Status:** Phase 1 measurements taken 2026-11-26 on one machine. These are engineering
measurements, not guarantees, and they do not cover Phases 2–7.

---

## 1. The budget

Automated-only scanning must stay cheap. Phase 1 added:

- no extra browser launch;
- no extra navigation or interaction;
- no extra screenshots;
- no extra LLM calls;
- no extra network request during scan or report use;
- one extra JSON artifact and two extra report sections.

Target: **under 2% additional scan and report-generation time** for the automated-only
profile. Measured: **≈0.013% of total scan time** on the reference scan.

---

## 2. Method

- Reference summary: `reports/issues/issue-398/2026-11-23T21-03-45-397Z/report.json`
  (6 scanned pages, 1,484 observations, 5 engines).
- `generateInteractiveHtml(summary)` called 3 times to warm up, then 10 times; median
  reported.
- Before/after measured with the same fixture on the same machine.
- Component timings measured separately with the same warm-up.
- Compression measured with `zlib.gzipSync` at default level.

**Caveats**

- Local Node is v22.20.0; `package.json` requires ≥24. Absolute times will differ in CI.
- One fixture, one machine. The 6-page fixture is smaller than a typical 49-page scan,
  so the fixed assessment cost is a larger share here than it would be in production.
- `node --test` parallel load affects wall-clock timings; medians are used to reduce it.

---

## 3. Report generation time

| Measurement | Before | After | Delta |
| :--- | ---: | ---: | ---: |
| `generateInteractiveHtml` median | 23.88 ms | 29.79 ms | +5.91 ms |
| `generateInteractiveHtml` min | 17.17 ms | 22.02 ms | +4.85 ms |

Breakdown of the added work:

| Step | Median |
| :--- | ---: |
| Load and hash-check the catalogue (cold, once per process) | < 1 ms |
| `buildAssessmentCoverage()` | 2.40 ms |
| Render coverage section | 1.58 ms |
| Render workspace | 0.83 ms |
| Build inline runtime bundle (cached after first call) | ~0 ms |
| **Total added per report** | **≈5 ms** |

Against the reference scan's 233,572 ms total elapsed time, 5 ms is **0.002%**. Even if
report generation were repeated ten times per scan it would remain far below the 2%
target.

---

## 4. Report size

| Measurement | Bytes | Gzip |
| :--- | ---: | ---: |
| Report HTML before | 805,911 | — |
| Report HTML after | 1,064,498 | — |
| Added coverage section | 97,896 | 9,089 |
| Added workspace (20 procedures + forms) | 73,651 | 15,011 |
| Added CSS | 8,317 | 1,785 |
| Added inline runtime | 80,738 | 19,478 |
| **Assessment additions** | **260,602** | **45,363** |
| Already-published `report.html` (reference) | 842,413 | 51,662 |

So the fixed assessment cost is about **+260 KB raw, +45 KB gzip** per report. The
uncompressed growth is large because the guidance must be readable offline; the
compressed growth is about 45 KB, which is smaller than the existing report's own
compressed payload.

### Decisions taken to keep it bounded

- The runtime reads criteria and procedure text from the rendered HTML instead of a
  duplicated JSON catalogue.
- The embedded JSON is identity only (report, catalogue version, hash, pages).
- One shared procedure form instead of one form per procedure (saved ≈66 KB).
- Scan-level engine limitations are stated once, not repeated in every criterion row.
- Coverage rows are rendered for the declared conformance target (A/AA); AAA criteria
  are counted and listed in a collapsed block rather than rendered as rows.
- No images, screenshots or fonts are added.

### Known size risk

A clean, one-page scan has a small report, so a fixed +260 KB is proportionally large.
If this becomes a problem, the next step is to gate procedure guidance behind a
collapsed `<details>` per procedure (no byte saving) or to ship the guidance as an
optional companion file (breaks single-file offline use). Neither has been done.

---

## 5. Scan cost

`scanner/run-scan.mjs` adds one call after the existing artifacts are built:

```js
summary.assessmentCoverage = buildAssessmentCoverage({ summary, catalogue, actCoverage, generatedAt });
```

- Reads from memory only.
- Writes one extra JSON file (`assessment-coverage.json`), 60–90 KB for the reference
  scan, uncompressed.
- Appends a short coverage summary to `report.md`; the added Markdown is under 2 KB.
- No browser, network or filesystem work beyond that write.

Observed side effects on the reference run: none. The scan's engine configuration,
rule selection and output artifacts are unchanged.

---

## 6. Memory

- Catalogue: 86 criteria plus ACT implementation index, loaded once per process
  (~1–2 MB parsed).
- Coverage model: one object per criterion, a few hundred bytes each.
- Runtime bundle: ~80 KB string, cached after first generation.

Peak memory was not profiled. This is an outstanding measurement.

---

## 7. Browser runtime cost

- One inline script, executed after the report's existing script.
- No network access, no timers except a 2-second object-URL revoke after download, and
  a 15-second disarm timer for the reset confirmation.
- DOM work is bounded by the number of procedure cards (20) and records (validated to a
  maximum of 2,000).
- Saving serialises only the assessment document (records), not the scan evidence.

Not measured: runtime performance on low-end devices, and behaviour with 2,000 records.
Both are outstanding.

---

## 8. Budgets to enforce in later phases

| Phase | Budget | Enforcement |
| :--- | :--- | :--- |
| 3 — collectors | per-page instance cap, byte cap, wall-clock cap; one DOM traversal per collector group | must be configurable and reported when truncated |
| 5 — keyboard | max Tab presses, max focus events, max wall-clock; stop on repeated focus sequence | hard stop, never an unbounded loop |
| 6 — journeys | manual only; no automatic transaction, no submission of real data | documented per journey |
| 7 — VITAL | assessment documents remain portable; no continuous monitoring here | contract-level |

Any future AI assistance must be explicitly enabled, separately budgeted, and labelled
unverified. Nothing in this phase uses a model at runtime.

---

## 9. Phase 3b assisted inventory (measured 2026-11-26, re-measured 2026-11-27)

Method: `runAssistedCapture` against the six pages of the reference scan, same browser,
viewport, colour scheme and 2-second settle delay the design requires. This is the
standalone collector pass (no engines), so it measures the **added** wall-clock, not the
total scan time.

The 2026-11-27 re-measurement ran after the name-graph fix (see below). The figures in
the table are from that run; the 13,544 ms figure in the first row is the original
pre-fix run and is kept for history.

| Measure | Target | Measured | Result |
| :--- | :--- | :--- | :--- |
| Added wall-clock, 6 pages | **5 s per captured page** (30 s for six pages; the 5% target is historical) | Fixture: 13,544 ms = 5.8% pre-fix, 14.5–16.7 s = 6.2–7.2% post-fix (2.25–2.78 s/page). Production: **29,025 ms = 12.4%** (4.84 s/page) | **Accepted** as **5 s per captured page** on 2026-11-30; the 13.5 s fixture (2.25 s/page) is retained |
| `assessment-collectors.json` | ≤ 20 MB at 100 pages / 12,000 items | 1.95 MB at 6 pages / 1,253 items / 349 signals; 3.3 MB at 25 captured pages | Met for these fixtures; 100 pages unmeasured |
| Added report HTML | ≤ 2 MB raw | 1,528,111 bytes (1,081,055 → 2,609,166) | Met |
| Browser processes | 1 at a time | 1 | Met |

Per-page item counts ranged from 12 to 421 (headings, images and links combined).
**One cap was hit:** `activity.html` reached the 300-link per-kind cap, so its link
table is truncated. The report and the artifact both say so. An earlier version of this
section said nothing was truncated; that was wrong and is corrected here.

**Correction, 2026-11-27.** The original 1.85 MB artifact contained 742 signals, of
which 393 were `link-name-empty` signals caused by a 200-node name-graph cap: every item
after the 200th on a page had no graph node, so its name was reported as empty. The cap
now applies only to nodes discovered through `aria-labelledby`; every collected item
always gets its own node. After the fix the artifact is 1.95 MB (the names are populated)
and carries 349 signals. The false empty-name signals are gone; the remaining signals
are the image-alt, generic-link, new-window and aria-label cases.

### Production run (2026-11-30)

The first real assisted `SCAN:` issue (#446) ran the six reference pages through the
actual workflow on Chromium. The collector pass reported:

| Measure | Value |
| :--- | ---: |
| Capture status | complete, 6/6 pages |
| `capture.durationMs` | **29,025 ms total (4,838 ms/page)** |
| Items | 1,249 |
| Signals | 349 |
| Artifact | 1,946,309 bytes |
| Report HTML | 2,352,332 bytes |
| Empty accessible names / `link-name-empty` signals | 0 / 0 |

The 29 s is **not** the 13.5 s fixture number. The engines used adaptive page-load delays
of 3.7–6.3 s per page, and the collector honours them so the captured DOM matches what
the engines saw. Against the 233,572 ms reference scan, 29,025 ms is **12.4%**, not 5.8%.
On 2026-11-30 the maintainer updated the accepted nominal budget to **5 s per captured
page** (30 s for the six-page reference), with 4,838 ms/page the first production
measurement. The 13.5 s six-page fixture is 2.25 s/page and is retained as history, not a
production ceiling. The 100-page assisted target remains unmeasured.

### Full 100-page assisted run (2026-11-30)

After the collector cap was raised to 100 pages, issue #451 was rerun on the same 100
URLs (Sa11y + axe, WebKit):

| Measure | Value |
| :--- | ---: |
| Scan | 100/100 URLs, 2,789,386 ms (46.5 min) |
| Assisted capture | 98/100 pages (2 duplicate final URLs), 1,011,044 ms (16.9 min) |
| Items / signals | 4,000 / 335 |
| Artifact | 5,317,784 bytes (5.1 MB) |
| Report directory | 27.8 MB full / **20.6 MB compact**; `report.json` 7.3 MB full |
| Assisted share of scan | **36.3%** |

The 20 MB artifact target is met. The 25% wall-clock target is **missed** at 36.3%; the
total job still fits the 2-hour limit. Accept 36% at 100 pages or lower the collector cap
to 50. A 100/100 collection needs the duplicate final URLs removed from the issue.

### Decision (2026-11-27, updated 2026-11-30)

On 2026-11-27 the maintainer accepted **13.5 seconds for the six-page fixture** based on a
fixed 2-second settle. That was a whole-scan figure, not a per-page budget: 2.25 s/page.
The first production assisted run on 2026-11-30 took **29,025 ms for six pages**, or
**4,838 ms/page**, because the engines' adaptive page-load delays (3.7–6.3 s) are honoured.
On that date the accepted nominal budget was updated to **5 seconds per captured page**
(30 s for the six-page reference). The 13.5 s figure is retained only as fixture history.
The 5% target remains historical.

The production figure is one run, not a distribution. Quote 5 s/page (about 30 s for six
pages) when asking a human to opt in. The 100-page assisted target remains unmeasured and
needs its own measurement before the 20 MB / 25% targets can be claimed; do not
extrapolate 5 s/page into a 100-page claim.

### Settle-delay remeasurement (2026-11-27)

Same six pages, same browser and viewport, two runs per setting. `runAssistedCapture`
launches a fresh browser per run, so these figures include launch cost.

| Settle delay | Runs (ms) | Worst (ms) | Items | Signals | Artifact bytes |
| :--- | :--- | ---: | ---: | ---: | ---: |
| 2,000 ms (default) | 16,724 / 14,511 | 16,724 | 1,253 | 349 | 1,950,578 |
| 1,000 ms | 15,200 / 14,886 | 15,200 | 1,253 | 349 | 1,950,578 |
| 500 ms | 14,546 / 15,593 | 15,593 | 1,253 | 349 | 1,950,578 |

Two runs do not give a meaningful arithmetic median, so the table shows the worst run at
each setting. The earlier table called the worst value a "median"; that label was wrong.

The inventory was **identical at every setting**: same item count, same signal count,
same bytes. On these static pages the settle delay changes only how long the pass waits.

Shortening it is not recommended now:

- it saves about 1–3 s, not the 9 s a simple delay subtraction would suggest;
- navigation is the floor at roughly 14.5 s for these six pages, so the original 5% target
  is unreachable even at a 500 ms settle;
- the design deliberately uses the engine's settle delay so the captured DOM is the DOM
  the engines saw. Giving that up for a small gain needs evidence from JS-heavy pages
  first.

Re-measure on a JS-heavy fixture before changing the default. The 2-second delay stays.

### Why the 5% target was missed

The fixture cost is dominated by one navigation plus the 2-second settle per page:
roughly 12 of every 14.5–16.7 seconds, or about 2.25 s/page. Production adds the engines'
adaptive waits, which is why the real pass averaged 4.84 s/page (29 s for six pages). The
design deliberately uses the same settle delay as the engines so the
captured DOM is the DOM the engines saw. Shortening it would change what the inventory is,
not just how long it takes.

The design's prescribed action for a missed target is to reduce the default page cap. That
does not help a 6-page run where every page is already inside the cap.

### Options not taken

1. **Shorten the assisted settle delay.** Measured: no inventory change on this fixture,
   about 1–3 s saved. Not taken; re-measure on JS-heavy pages first.
2. **Capture an explicit subset of pages.** No guidance was given and no subset selection
   is implemented. It remains an option for 100-page runs, not a current behaviour.

### What this does not measure

- A 100-page assisted run, where the 20 MB artifact target and the 25% wall-clock target
  apply.
- JS-heavy pages where the settle delay matters more (or less).
- Peak memory, and Chromium or Firefox.
- The second report render: `report.html` is rewritten after collection so the inventory
  is included. The render itself is about 30 ms at this size and is not in the 29 s
  production or 13.5 s fixture figures.

---

## 10. What was not measured

- Peak memory during scan and report generation.
- Cold-start report generation in CI (Node 24, GitHub runner).
- `file://` report behaviour across Chromium, Firefox and WebKit.
- Runtime performance with large record counts.
- Collector cost (Phase 3a capture exists; not measured yet — it is the Phase 3b gate,
  REQ-03 in [ASSESSMENT-ARCHITECTURE.md](ASSESSMENT-ARCHITECTURE.md) §11).

These are listed again in the Phase 1 handoff.
