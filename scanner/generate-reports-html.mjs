#!/usr/bin/env node

import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { generateTrendsHtml, loadAllTrends } from './generate-trends-html.mjs';
import { buildScanContext, formatViewportSummary } from '../scan-context.js';

function reportIndexData(data) {
  const keys = [
    'issueNumber', 'issueUrl', 'scanTitle', 'scannedAt', 'acceptedCount', 'scanContext',
    'alfaTotals', 'axeTotals', 'equalAccessTotals', 'qualwebTotals', 'accesslintTotals', 'sa11yTotals'
  ];
  return Object.fromEntries(keys.filter(key => Object.hasOwn(data, key)).map(key => [key, data[key]]));
}

/**
 * Recursively find all report.json files in the reports directory
 * Reads from both reports/issues/ (issue-triggered scans) and
 * reports/pages/ (GitHub Pages automated scans), retaining only index data.
 * @param {string} reportsDir - Path to the reports directory
 * @returns {Array<{path: string, data: object}>} Array of report data with paths
 */
export function findAllReports(reportsDir) {
  const reports = [];
  
  try {
    const issuesDir = join(reportsDir, 'issues');
    const issueDirs = readdirSync(issuesDir);
    
    for (const issueDir of issueDirs) {
      const issuePath = join(issuesDir, issueDir);
      const timestamps = readdirSync(issuePath);
      
      for (const timestamp of timestamps) {
        const reportPath = join(issuePath, timestamp, 'report.json');
        try {
          const data = reportIndexData(JSON.parse(readFileSync(reportPath, 'utf8')));
          reports.push({
            path: `reports/issues/${issueDir}/${timestamp}`,
            data
          });
        } catch (err) {
          console.error(`Failed to read ${reportPath}:`, err.message);
        }
      }
    }
  } catch (err) {
    console.error(`Failed to read reports/issues directory:`, err.message);
  }

  try {
    const pagesDir = join(reportsDir, 'pages');
    const timestamps = readdirSync(pagesDir);

    for (const timestamp of timestamps) {
      const reportPath = join(pagesDir, timestamp, 'report.json');
      try {
        const data = reportIndexData(JSON.parse(readFileSync(reportPath, 'utf8')));
        reports.push({
          path: `reports/pages/${timestamp}`,
          data
        });
      } catch (err) {
        console.error(`Failed to read ${reportPath}:`, err.message);
      }
    }
  } catch (err) {
    if (err.code !== 'ENOENT') {
      console.error(`Failed to read reports/pages directory:`, err.message);
    }
  }
  
  return reports;
}

/**
 * Sort reports by timestamp, most recent first
 * @param {Array<{path: string, data: object}>} reports
 * @returns {Array<{path: string, data: object}>}
 */
export function sortReportsByTime(reports) {
  return reports.sort((a, b) => {
    const timeA = new Date(a.data.scannedAt).getTime();
    const timeB = new Date(b.data.scannedAt).getTime();
    return timeB - timeA; // Most recent first
  });
}

/**
 * Escape HTML special characters
 * @param {string} text
 * @returns {string}
 */
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, char => map[char]);
}

function formatReportScanContext(scanContext) {
  const context = buildScanContext(scanContext);
  return `${formatViewportSummary(context)} · ${context.colorScheme} · ${context.browser}`;
}

/**
 * Get the ISO week string (YYYY-Www) for a given date.
 * @param {Date} date
 * @returns {string}
 */
function getISOWeekKey(date) {
  // `scannedAt` is an ISO instant. Bucket it by its UTC calendar date so the
  // weekly view does not shift with the server's or reader's timezone.
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

/**
 * Compute combined violation count for a report.
 * @param {object} data
 * @returns {number}
 */
function combinedViolations(data) {
  return (data.alfaTotals?.failed ?? 0)
    + (data.axeTotals?.failed ?? 0)
    + (data.equalAccessTotals?.failed ?? 0)
    + (data.qualwebTotals?.failed ?? 0)
    + (data.accesslintTotals?.failed ?? 0)
    + (data.sa11yTotals?.failed ?? 0);
}

/**
 * Aggregate reports into weekly buckets, sorted oldest-first.
 * @param {Array<{path: string, data: object}>} reports
 * @returns {Array<{weekKey: string, label: string, violations: number, urlsScanned: number, reportCount: number}>}
 */
export function computeWeeklyStats(reports) {
  /** @type {Map<string, {violations: number, urlsScanned: number, reportCount: number, firstDate: Date}>} */
  const weeks = new Map();
  for (const { data } of reports) {
    if (!data.scannedAt) continue;
    const date = new Date(data.scannedAt);
    if (isNaN(date.getTime())) continue;
    const key = getISOWeekKey(date);
    const existing = weeks.get(key) || { violations: 0, urlsScanned: 0, reportCount: 0, firstDate: date };
    weeks.set(key, {
      violations: existing.violations + combinedViolations(data),
      urlsScanned: existing.urlsScanned + (data.acceptedCount ?? 0),
      reportCount: existing.reportCount + 1,
      firstDate: date < existing.firstDate ? date : existing.firstDate,
    });
  }
  return [...weeks.entries()]
    .sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)
    .map(([weekKey, stats]) => ({
      weekKey,
      label: stats.firstDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }),
      violations: stats.violations,
      urlsScanned: stats.urlsScanned,
      reportCount: stats.reportCount,
    }));
}

/**
 * Render an SVG bar chart for weekly violations (no JS dependencies).
 * @param {Array<{weekKey: string, label: string, violations: number}>} weeks
 * @returns {string} SVG element string
 */
export function renderWeeklySvg(weeks) {
  if (weeks.length === 0) return '';
  const W = 640, H = 140, padL = 40, padR = 16, padT = 16, padB = 36;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;
  const maxVal = Math.max(...weeks.map(w => w.violations), 1);
  const displayWeeks = weeks.slice(-16); // Last 16 weeks
  const n = displayWeeks.length;
  const barW = Math.max(6, Math.floor((chartW / n) * 0.65));
  const spacing = chartW / n;

  // Y-axis labels (3 ticks)
  const yTicks = [0, Math.round(maxVal / 2), maxVal];
  const yTickHtml = yTicks.map(v => {
    const y = padT + chartH - Math.round((v / maxVal) * chartH);
    return `<text class="chart-label" x="${padL - 4}" y="${y + 4}" text-anchor="end" font-size="10">${v}</text>
    <line class="chart-line" x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke-width="0.5" stroke-dasharray="2"/>`;
  }).join('');

  const bars = displayWeeks.map((w, i) => {
    const bh = Math.max(1, Math.round((w.violations / maxVal) * chartH));
    const x = padL + i * spacing + (spacing - barW) / 2;
    const y = padT + chartH - bh;
    return `<g role="listitem" aria-label="${escapeHtml(w.weekKey)}: ${w.violations} violations, ${w.reportCount} report(s)">
      <rect class="chart-bar" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${bh}" rx="2"/>
      <text class="chart-label" x="${(x + barW / 2).toFixed(1)}" y="${(padT + chartH + 14).toFixed(1)}" text-anchor="middle" font-size="9" transform="rotate(-35,${(x + barW / 2).toFixed(1)},${(padT + chartH + 14).toFixed(1)})">${escapeHtml(w.label)}</text>
    </g>`;
  }).join('');

  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="list"
      aria-label="Weekly violation totals bar chart" style="max-width:100%;display:block" focusable="false">
    ${yTickHtml}
    <line class="chart-line" x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + chartH}" stroke-width="1"/>
    <line class="chart-line" x1="${padL}" y1="${padT + chartH}" x2="${W - padR}" y2="${padT + chartH}" stroke-width="1"/>
    ${bars}
  </svg>`;
}

/**
 * Compute high-level stats for stats.json.
 * @param {Array<{path: string, data: object}>} reports
 * @returns {object}
 */
export function computeStats(reports) {
  const totalScans = reports.length;
  const totalUrlsScanned = reports.reduce((s, { data }) => s + (data.acceptedCount ?? 0), 0);
  const issueNumbers = new Set(reports.map(({ data }) => data.issueNumber).filter(Boolean));
  const mostRecentScan = reports.length > 0
    ? reports.reduce((m, { data }) => (!m || data.scannedAt > m ? data.scannedAt : m), null)
    : null;
  const weeklyData = computeWeeklyStats(reports);
  return {
    totalScans,
    totalUrlsScanned,
    totalIssuesTracked: issueNumbers.size,
    mostRecentScan,
    weeklyData,
    generatedAt: new Date().toISOString(),
  };
}

/**
 * Return the GitHub blob URL for a report's JSON evidence, or null when the
 * report has no GitHub URL.
 *
 * The JSON sidecars are excluded from the Pages artifact (see _config.yml), so
 * the index must link to the repository copy instead of a relative path that
 * would 404 on the published site.
 *
 * @param {string} issueUrl - Report issue or run URL
 * @param {string} reportPath - Report directory relative to the repository root
 * @returns {string|null}
 */
export function resolveReportJsonUrl(issueUrl, reportPath) {
  const match = String(issueUrl ?? '').match(/^(https:\/\/github\.com\/[^/]+\/[^/]+)(?:\/|$)/);
  if (!match) return null;
  return `${match[1]}/blob/main/${reportPath}/report.json`;
}

/**
 * Generate HTML table rows for reports
 * @param {Array<{path: string, data: object}>} reports
 * @returns {string} HTML table rows
 */
export function generateTableRows(reports) {
  return reports.map(({ path, data }) => {
    const scannedDate = new Date(data.scannedAt);
    const scanContextSummary = formatReportScanContext(data.scanContext);
    const jsonHref = resolveReportJsonUrl(data.issueUrl, path);
    const formattedDate = scannedDate.toLocaleString('en-US', {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric'
    });
    
    // Calculate total results from both scanners
    // Handle both old (ALFA-only) and new (ALFA + axe) report formats
    const alfaTotals = data.alfaTotals || { passed: 0, failed: 0, cantTell: 0 };
    const axeTotals = data.axeTotals || { passed: 0, failed: 0, cantTell: 0 };
    const totalPassed = alfaTotals.passed + axeTotals.passed;
    const totalFailed = alfaTotals.failed + axeTotals.failed;
    const totalCantTell = alfaTotals.cantTell + axeTotals.cantTell;
    
    return `
        <tr data-issue="${data.issueNumber}" data-title="${escapeHtml(data.scanTitle)}" data-date="${escapeHtml(data.scannedAt)}" data-urls="${data.acceptedCount}">
          <td data-label="Issue"><a href="${data.issueUrl}">#${data.issueNumber}</a></td>
          <td data-label="Scan Title">${escapeHtml(data.scanTitle)}<div class="scan-context">${escapeHtml(scanContextSummary)}</div></td>
          <td class="date" data-label="Scanned At">${formattedDate}</td>
          <td data-label="URLs">${data.acceptedCount} accepted</td>
          <td data-label="Results">
            <span class="badge badge-success">${totalPassed} passed</span>
            <span class="badge badge-danger">${totalFailed} failed</span>
            <span class="badge badge-warning">${totalCantTell} can't tell</span>
          </td>
          <td class="links" data-label="Reports">
            <a href="${path}/report.html">HTML</a>
            <a href="${path}/report.md">Markdown</a>
            <a href="${path}/report.csv">CSV</a>
            <a href="${path}/report-overlap.md">Overlap</a>
            ${jsonHref ? `<a href="${escapeHtml(jsonHref)}">JSON</a>` : ''}
          </td>
        </tr>`;
  }).join('\n        ');
}

/**
 * Generate the complete reports.html page
 * @param {Array<{path: string, data: object}>} reports
 * @param {object} [statsData] - Optional pre-computed stats (for weekly chart)
 * @returns {string} Complete HTML document
 */
export function generateReportsHtml(reports, statsData = null) {
  const tableRows = generateTableRows(reports);
  const weeklyStats = statsData ? statsData.weeklyData : computeWeeklyStats(reports);
  const weeklySvg = renderWeeklySvg(weeklyStats);
  const lastWeek = weeklyStats.length > 0 ? weeklyStats[weeklyStats.length - 1] : null;
  const prevWeek = weeklyStats.length > 1 ? weeklyStats[weeklyStats.length - 2] : null;
  const weekChange = lastWeek && prevWeek ? lastWeek.violations - prevWeek.violations : null;
  const weekChangeStr = weekChange === null ? '' : weekChange === 0 ? '±0' : weekChange > 0 ? `+${weekChange}` : `${weekChange}`;
  const weekChangeCls = weekChange === null ? '' : weekChange < 0 ? 'badge-success' : weekChange > 0 ? 'badge-danger' : 'badge-warning';

  const totalScans = statsData?.totalScans ?? reports.length;
  const totalUrls = statsData?.totalUrlsScanned ?? reports.reduce((s, { data }) => s + (data.acceptedCount ?? 0), 0);
  const issueCount = statsData?.totalIssuesTracked ?? new Set(reports.map(({ data }) => data.issueNumber).filter(Boolean)).size;

  const summaryPanel = weeklySvg ? `
    <section class="summary-panel" aria-labelledby="summary-heading">
      <h2 id="summary-heading">Weekly Violation Totals</h2>
      <div class="summary-stats" aria-label="Summary statistics">
        <div class="summary-stat">
          <span class="summary-stat-value">${totalScans}</span>
          <span class="summary-stat-label">Total scans</span>
        </div>
        <div class="summary-stat">
          <span class="summary-stat-value">${totalUrls.toLocaleString()}</span>
          <span class="summary-stat-label">URLs scanned</span>
        </div>
        <div class="summary-stat">
          <span class="summary-stat-value">${issueCount}</span>
          <span class="summary-stat-label">Issues tracked</span>
        </div>
        ${lastWeek ? `<div class="summary-stat">
          <span class="summary-stat-value">${lastWeek.violations.toLocaleString()}</span>
          <span class="summary-stat-label">Violations this week
            ${weekChangeStr ? `<span class="badge ${weekChangeCls}" style="font-size:0.75rem">${escapeHtml(weekChangeStr)}</span>` : ''}
          </span>
        </div>` : ''}
      </div>
      <div class="weekly-chart" role="img" aria-label="Bar chart of weekly accessibility violation totals">
        ${weeklySvg}
      </div>
    </section>` : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Scan Reports</title>
  <script src="site-preferences.js"></script>
  <noscript><style>.theme-preference { display: none !important; }</style></noscript>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    :root {
      color-scheme: light dark;
      --bg: #f6f8fa;
      --container-bg: #ffffff;
      --text: #24292f;
      --muted: #57606a;
      --primary: #0969da;
      --primary-hover: #0860ca;
      --on-primary: #ffffff;
      --border: #d0d7de;
      --border-subtle: #eaecef;
      --surface: #f6f8fa;
      --hover: #f3f4f6;
      --shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
      --badge-success-bg: #dafbe1;
      --badge-success-text: #1a7f37;
      --badge-danger-bg: #ffebe9;
      --badge-danger-text: #cf222e;
      --badge-warning-bg: #fff8c5;
      --badge-warning-text: #9a6700;
    }

    @media (prefers-color-scheme: dark) {
      :root {
        --bg: #0d1117;
        --container-bg: #161b22;
        --text: #e6edf3;
        --muted: #8b949e;
        --primary: #58a6ff;
        --primary-hover: #79c0ff;
        --on-primary: #0d1117;
        --border: #30363d;
        --border-subtle: #21262d;
        --surface: #21262d;
        --hover: #21262d;
        --shadow: none;
        --badge-success-bg: rgba(63, 185, 80, 0.15);
        --badge-success-text: #3fb950;
        --badge-danger-bg: rgba(255, 123, 114, 0.15);
        --badge-danger-text: #ff7b72;
        --badge-warning-bg: rgba(210, 153, 34, 0.15);
        --badge-warning-text: #e3b341;
      }
    }

    [data-theme="light"] {
      color-scheme: light;
      --bg: #f6f8fa;
      --container-bg: #ffffff;
      --text: #24292f;
      --muted: #57606a;
      --primary: #0969da;
      --primary-hover: #0860ca;
      --on-primary: #ffffff;
      --border: #d0d7de;
      --border-subtle: #eaecef;
      --surface: #f6f8fa;
      --hover: #f3f4f6;
      --shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
      --badge-success-bg: #dafbe1;
      --badge-success-text: #1a7f37;
      --badge-danger-bg: #ffebe9;
      --badge-danger-text: #cf222e;
      --badge-warning-bg: #fff8c5;
      --badge-warning-text: #9a6700;
    }

    [data-theme="dark"] {
      color-scheme: dark;
      --bg: #0d1117;
      --container-bg: #161b22;
      --text: #e6edf3;
      --muted: #8b949e;
      --primary: #58a6ff;
      --primary-hover: #79c0ff;
      --on-primary: #0d1117;
      --border: #30363d;
      --border-subtle: #21262d;
      --surface: #21262d;
      --hover: #21262d;
      --shadow: none;
      --badge-success-bg: rgba(63, 185, 80, 0.15);
      --badge-success-text: #3fb950;
      --badge-danger-bg: rgba(255, 123, 114, 0.15);
      --badge-danger-text: #ff7b72;
      --badge-warning-bg: rgba(210, 153, 34, 0.15);
      --badge-warning-text: #e3b341;
    }

    @media (prefers-contrast: more) {
      :root,
      [data-theme="light"] { --text: #000000; --muted: #24292f; --primary: #033d8b; --badge-success-text: #044f1e; --badge-danger-text: #8e0f1c; --badge-warning-text: #633c01; --primary-hover: #000000; --border: #57606a; --border-subtle: #57606a; }
      a { text-decoration: underline; }
    }
    @media (prefers-contrast: more) and (prefers-color-scheme: dark) {
      :root:not([data-theme]) { --text: #ffffff; --muted: #e6edf3; --primary: #a5d6ff; --badge-success-text: #7ee787; --badge-danger-text: #ffb3ac; --badge-warning-text: #eac54f; --primary-hover: #ffffff; --border: #b1bac4; --border-subtle: #b1bac4; }
    }
    @media (prefers-contrast: more) {
      [data-theme="dark"] { --text: #ffffff; --muted: #e6edf3; --primary: #a5d6ff; --badge-success-text: #7ee787; --badge-danger-text: #ffb3ac; --badge-warning-text: #eac54f; --primary-hover: #ffffff; --border: #b1bac4; --border-subtle: #b1bac4; }
    }
    /* Less contrast: softer paper and ink. Text still meets WCAG AA. */
    @media (prefers-contrast: less) {
      :root,
      [data-theme="light"] { --bg: #f4efe3; --container-bg: #faf6ec; --text: #3b3a38; --muted: #5c5a55; --primary: #1f5fae; --primary-hover: #1f5fae; --on-primary: #faf6ec; --border: #ddd6c8; --border-subtle: #ddd6c8; --surface: #f4efe3; --hover: #f4efe3; --badge-success-text: #19692f; --badge-danger-text: #b0232d; --badge-warning-text: #7d5300; }
      [data-theme="dark"] { --bg: #1f2226; --container-bg: #272b30; --text: #cfd2d5; --muted: #aeb3b9; --primary: #7ab0e8; --primary-hover: #8ab9ea; --on-primary: #1f2226; --border: #434950; --border-subtle: #434950; --surface: #2e3338; --hover: #2e3338; --badge-success-text: #6fc47c; --badge-danger-text: #f09a93; --badge-warning-text: #d9b45c; }
      .container { box-shadow: none; }
    }
    @media (prefers-contrast: less) and (prefers-color-scheme: dark) {
      :root:not([data-theme]) { --bg: #1f2226; --container-bg: #272b30; --text: #cfd2d5; --muted: #aeb3b9; --primary: #7ab0e8; --primary-hover: #8ab9ea; --on-primary: #1f2226; --border: #434950; --border-subtle: #434950; --surface: #2e3338; --hover: #2e3338; --badge-success-text: #6fc47c; --badge-danger-text: #f09a93; --badge-warning-text: #d9b45c; }
    }
    @media (prefers-contrast: custom) {
      :root,
      [data-theme="light"],
      [data-theme="dark"] {
        --bg: Canvas;
        --container-bg: Canvas;
        --text: CanvasText;
        --muted: CanvasText;
        --primary: LinkText;
        --primary-hover: LinkText;
        --on-primary: Canvas;
        --border: CanvasText;
        --border-subtle: CanvasText;
        --surface: Canvas;
        --hover: Canvas;
        --badge-success-bg: Canvas;
        --badge-success-text: CanvasText;
        --badge-danger-bg: Canvas;
        --badge-danger-text: CanvasText;
        --badge-warning-bg: Canvas;
        --badge-warning-text: CanvasText;
      }
    }
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
      line-height: 1.6;
      color: var(--text);
      background-color: var(--bg);
      padding: 2rem;
    }
    
    .container {
      max-width: 1200px;
      margin: 0 auto;
      background: var(--container-bg);
      padding: 2rem;
      border-radius: 8px;
      box-shadow: var(--shadow);
    }
    
    h1 {
      color: var(--primary);
      margin-bottom: 0.5rem;
      font-size: 2rem;
    }
    
    .subtitle {
      color: var(--muted);
      margin-bottom: 2rem;
    }
    
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 1rem;
    }
    
    th, td {
      padding: 0.75rem;
      text-align: left;
      border-bottom: 1px solid var(--border);
    }
    
    th {
      background-color: var(--surface);
      font-weight: 600;
      color: var(--text);
    }

    .scan-context {
      margin-top: 0.35rem;
      color: var(--muted);
      font-size: 0.875rem;
      min-width: 0;
      overflow-wrap: anywhere;
    }
    
    tr:hover {
      background-color: var(--surface);
    }
    
    a {
      color: var(--primary);
      text-decoration: none;
    }
    
    a:hover {
      text-decoration: underline;
    }
    
    .badge {
      display: inline-block;
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      font-size: 0.875rem;
      font-weight: 500;
    }
    
    .badge-success {
      background-color: var(--badge-success-bg);
      color: var(--badge-success-text);
    }
    
    .badge-danger {
      background-color: var(--badge-danger-bg);
      color: var(--badge-danger-text);
    }
    
    .badge-warning {
      background-color: var(--badge-warning-bg);
      color: var(--badge-warning-text);
    }
    
    .no-reports {
      text-align: center;
      padding: 3rem;
      color: var(--muted);
    }
    
    .date {
      color: var(--muted);
      font-size: 0.875rem;
    }
    
    .links {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }
    
    .table-wrapper {
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
    }
    
    @media (max-width: 599px) {
      body {
        padding: 0.75rem;
      }
      
      .container {
        padding: 1rem;
      }
      
      .table-wrapper {
        overflow-x: initial;
      }
      
      table {
        display: block;
      }
      
      thead {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }
      
      tbody {
        display: block;
        width: 100%;
      }
      
      tr {
        display: block;
        border: 1px solid var(--border);
        border-radius: 8px;
        margin-bottom: 1rem;
        padding: 0.25rem 0.5rem;
      }
      
      tr:hover {
        background-color: initial;
      }
      
      td {
        display: flex;
        align-items: flex-start;
        gap: 0.5rem;
        padding: 0.5rem 0.25rem;
        border-bottom: 1px solid var(--border-subtle);
        font-size: 0.875rem;
        flex-wrap: wrap;
      }

      td > * {
        min-width: 0;
      }
      
      td:last-child {
        border-bottom: none;
      }
      
      td::before {
        content: attr(data-label);
        font-weight: 600;
        min-width: 6rem;
        color: var(--muted);
        flex-shrink: 0;
        font-size: 0.8125rem;
      }
      
      .links {
        gap: 0.5rem;
      }
      
      .badge {
        font-size: 0.8125rem;
      }
    }
    
    .site-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem 1rem;
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--border);
    }

    .nav {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.25rem 0;
    }
    
    .nav a {
      color: var(--primary);
      text-decoration: none;
      margin-right: 1.5rem;
    }
    
    .nav a:hover {
      text-decoration: underline;
    }
    
    footer {
      margin-top: 2rem;
      padding-top: 1.5rem;
      border-top: 1px solid var(--border);
      text-align: center;
      color: var(--muted);
    }
    
    footer a {
      color: var(--primary);
      text-decoration: underline;
      font-weight: 600;
    }
    
    footer a:hover {
      text-decoration: underline;
    }
    
    .skip-link {
      position: absolute;
      top: -3rem;
      left: 0;
      background: var(--primary);
      color: var(--on-primary);
      padding: 0.5rem 1rem;
      text-decoration: none;
      font-weight: 600;
      z-index: 100;
      border-radius: 0 0 4px 4px;
    }

    .skip-link:focus {
      top: 0;
    }

    .summary-panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 1.25rem 1.5rem;
      margin-bottom: 2rem;
    }

    .summary-panel h2 {
      font-size: 1.1rem;
      margin-bottom: 1rem;
      color: var(--text);
    }

    .summary-stats {
      display: flex;
      gap: 1.5rem;
      flex-wrap: wrap;
      margin-bottom: 1.25rem;
    }

    .summary-stat {
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
    }

    .summary-stat-value {
      font-size: 1.6rem;
      font-weight: 700;
      color: var(--primary);
    }

    .summary-stat-label {
      font-size: 0.8rem;
      color: var(--muted);
    }

    .weekly-chart {
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
    }

    .badge {
      display: inline-block;
      padding: 0.15rem 0.4rem;
      border-radius: 4px;
      font-weight: 600;
      vertical-align: middle;
    }

    .badge-success { background: var(--badge-success-bg); color: var(--badge-success-text); }
    .badge-danger  { background: var(--badge-danger-bg); color: var(--badge-danger-text); }
    .badge-warning { background: var(--badge-warning-bg); color: var(--badge-warning-text); }

    .sort-btn {
      background: none;
      border: none;
      font: inherit;
      font-weight: 600;
      color: var(--text);
      cursor: pointer;
      padding: 0;
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      white-space: nowrap;
    }
    
    .sort-btn:hover {
      color: var(--primary);
    }
    
    .sort-btn:focus-visible {
      outline: 2px solid var(--primary);
      outline-offset: 2px;
      border-radius: 2px;
    }
    
    .sort-icon {
      font-size: 0.75rem;
      opacity: 0.5;
    }
    
    .sort-btn:hover .sort-icon {
      opacity: 1;
    }
    
    .table-info {
      color: var(--muted);
      font-size: 0.875rem;
      margin-top: 0.75rem;
    }
    
    .pagination-nav {
      display: flex;
      align-items: center;
      gap: 0.375rem;
      flex-wrap: wrap;
      margin-top: 1.25rem;
    }
    
    .page-info {
      color: var(--muted);
      font-size: 0.875rem;
      margin-right: 0.5rem;
    }
    
    .page-btn {
      padding: 0.375rem 0.75rem;
      border: 1px solid var(--border);
      border-radius: 6px;
      background: var(--container-bg);
      color: var(--primary);
      cursor: pointer;
      font-size: 0.875rem;
      line-height: 1.4;
    }
    
    .page-btn:hover {
      background: var(--hover);
    }
    
    .page-btn:focus-visible {
      outline: 2px solid var(--primary);
      outline-offset: 2px;
    }
    
    .page-btn-active {
      background: var(--primary);
      color: var(--on-primary);
      border-color: var(--primary);
    }
    
    .page-btn-active:hover {
      background: var(--primary-hover);
    }
    
    .page-ellipsis {
      padding: 0 0.25rem;
      color: var(--muted);
    }

    /* ── Theme preference ─────────────────────────────────────────────── */
    .theme-preference {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.4rem 0.5rem;
      margin-left: auto;
      min-width: 0;
    }

    .theme-preference label {
      color: var(--muted);
      font-size: 0.9rem;
    }

    .theme-preference select {
      width: auto;
      min-height: 2.25rem;
      padding: 0.35rem 0.5rem;
      border: 1px solid var(--border);
      border-radius: 6px;
      background-color: var(--container-bg);
      color: var(--text);
      font: inherit;
      font-size: 0.9rem;
      line-height: 1.2;
    }

    .theme-preference select:focus-visible {
      outline: 2px solid var(--primary);
      outline-offset: 2px;
    }

    .theme-status {
      flex-basis: 100%;
      font-size: 0.8rem;
      color: var(--muted);
    }

    .theme-status:empty {
      display: none;
    }

    .visually-hidden {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    .chart-bar { fill: var(--primary); opacity: 0.8; }
    .chart-line { stroke: var(--border); }
    .chart-label { fill: var(--muted); }

    @media (forced-colors: active) {
      .chart-bar { fill: CanvasText; opacity: 1; }
      .chart-line { stroke: CanvasText; }
      .chart-label { fill: CanvasText; }
      .theme-preference select { color: ButtonText; background-color: ButtonFace; border-color: ButtonText; }
    }

    @media print {
      .theme-preference, .skip-link { display: none; }
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <a class="skip-link" href="#main-content">Skip to main content</a>
      <div class="site-bar">
        <nav class="nav" aria-label="Site navigation">
          <a href="index.html">Submit URLs</a>
          <a href="reports.html">View Reports</a>
          <a href="trends.html">Trends</a>
        </nav>
        <div class="theme-preference">
          <label for="theme-select">Theme</label>
          <select id="theme-select" name="theme" aria-describedby="theme-help">
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
          <p class="theme-status" id="theme-status" role="status"></p>
          <p class="visually-hidden" id="theme-help">Saved on this device. System follows your device setting.</p>
        </div>
      </div>
    </header>
    
    <main id="main-content">
    <h1>Scan Reports</h1>
    <p class="subtitle">Accessibility scan reports generated by GitHub Actions</p>

    ${summaryPanel}

    ${reports.length === 0 ? '<div class="no-reports">No reports available yet. Submit URLs to generate your first report.</div>' : `
    <div class="table-wrapper">
    <table>
      <thead>
        <tr>
          <th scope="col"><button class="sort-btn" data-col="issue">Issue <span class="sort-icon" aria-hidden="true">↕</span></button></th>
          <th scope="col"><button class="sort-btn" data-col="title">Scan Title <span class="sort-icon" aria-hidden="true">↕</span></button></th>
          <th scope="col"><button class="sort-btn" data-col="date">Scanned At <span class="sort-icon" aria-hidden="true">↓</span></button></th>
          <th scope="col"><button class="sort-btn" data-col="urls">URLs <span class="sort-icon" aria-hidden="true">↕</span></button></th>
          <th scope="col">Results</th>
          <th scope="col">Reports</th>
        </tr>
      </thead>
      <tbody>
        ${tableRows}
      </tbody>
    </table>
    </div>
    <p class="table-info" id="table-info" aria-live="polite"></p>
    <div id="pagination"></div>`}
    </main>
    
    <footer>
      <a href="https://github.com/mgifford/open-scans">Join our GitHub Community</a>
    </footer>
  </div>
  <script>
  (function () {
    var PAGE_SIZE = 50;
    var currentPage = 1;
    var sortCol = 'date';
    var sortDir = 'desc';

    var tbody = document.querySelector('tbody');
    var tableEl = document.querySelector('table');
    var paginationEl = document.getElementById('pagination');
    var tableInfoEl = document.getElementById('table-info');

    if (!tbody) return;

    function getRows() {
      return Array.from(tbody.querySelectorAll('tr'));
    }

    function compareValues(a, b) {
      var valA, valB;
      if (sortCol === 'issue' || sortCol === 'urls') {
        valA = parseInt(a.dataset[sortCol], 10) || 0;
        valB = parseInt(b.dataset[sortCol], 10) || 0;
      } else if (sortCol === 'date') {
        valA = a.dataset.date || '';
        valB = b.dataset.date || '';
      } else {
        valA = (a.dataset.title || '').toLowerCase();
        valB = (b.dataset.title || '').toLowerCase();
      }
      var cmp = valA < valB ? -1 : valA > valB ? 1 : 0;
      return sortDir === 'asc' ? cmp : -cmp;
    }

    function sortRows() {
      var rows = getRows();
      rows.sort(compareValues);
      rows.forEach(function (row) { tbody.appendChild(row); });
    }

    function renderPage() {
      var rows = getRows();
      var total = rows.length;
      var totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
      if (currentPage > totalPages) currentPage = totalPages;
      var start = (currentPage - 1) * PAGE_SIZE;
      var end = start + PAGE_SIZE;

      rows.forEach(function (row, i) {
        row.style.display = (i >= start && i < end) ? '' : 'none';
      });

      if (tableInfoEl) {
        var showing = Math.min(end, total);
        tableInfoEl.textContent = total > 0
          ? 'Showing ' + (start + 1) + ' to ' + showing + ' of ' + total + ' reports'
          : '';
      }

      renderPagination(totalPages);
    }

    function renderPagination(totalPages) {
      if (!paginationEl) return;
      if (totalPages <= 1) {
        paginationEl.innerHTML = '';
        return;
      }

      var html = '<nav class="pagination-nav" aria-label="Report pages">';
      html += '<span class="page-info">Page ' + currentPage + ' of ' + totalPages + '</span>';

      if (currentPage > 1) {
        html += '<button class="page-btn" data-page="' + (currentPage - 1) + '">Previous</button>';
      }

      var pages = [];
      for (var i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
          pages.push(i);
        }
      }

      var prev = 0;
      pages.forEach(function (page) {
        if (prev && page - prev > 1) {
          html += '<span class="page-ellipsis" aria-hidden="true">\u2026</span>';
        }
        var isActive = page === currentPage;
        html += '<button class="page-btn' + (isActive ? ' page-btn-active' : '') + '" data-page="' + page + '"' +
          (isActive ? ' aria-current="page"' : '') + '>' + page + '</button>';
        prev = page;
      });

      if (currentPage < totalPages) {
        html += '<button class="page-btn" data-page="' + (currentPage + 1) + '">Next</button>';
      }

      html += '</nav>';
      paginationEl.innerHTML = html;

      paginationEl.querySelectorAll('.page-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          currentPage = parseInt(this.dataset.page, 10);
          renderPage();
          if (tableEl) {
            var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            tableEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
          }
        });
      });
    }

    function updateSortIcons() {
      document.querySelectorAll('.sort-btn').forEach(function (btn) {
        var icon = btn.querySelector('.sort-icon');
        var th = btn.closest('th');
        if (btn.dataset.col === sortCol) {
          icon.textContent = sortDir === 'asc' ? '\u2191' : '\u2193';
          if (th) th.setAttribute('aria-sort', sortDir === 'asc' ? 'ascending' : 'descending');
        } else {
          icon.textContent = '\u2195';
          if (th) th.removeAttribute('aria-sort');
        }
      });
    }

    document.querySelectorAll('.sort-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var col = this.dataset.col;
        if (col === sortCol) {
          sortDir = sortDir === 'asc' ? 'desc' : 'asc';
        } else {
          sortCol = col;
          sortDir = col === 'date' ? 'desc' : 'asc';
        }
        currentPage = 1;
        sortRows();
        updateSortIcons();
        renderPage();
      });
    });

    updateSortIcons();
    renderPage();
  }());
  </script>
</body>
</html>`;
}

/**
 * Main function to generate reports.html, stats.json, and trends.html
 */
export function main() {
  const reportsDir = process.argv[2] || 'reports';
  const outputFile = process.argv[3] || 'reports.html';

  console.log(`Scanning for reports in: ${reportsDir}`);

  const reports = findAllReports(reportsDir);
  console.log(`Found ${reports.length} reports`);

  const sortedReports = sortReportsByTime(reports);
  console.log(`Sorted reports by time (most recent first)`);

  const statsData = computeStats(reports);
  const statsPath = outputFile.replace(/reports\.html$/, 'stats.json').replace(/^reports\.html$/, 'stats.json');
  writeFileSync(statsPath, JSON.stringify(statsData, null, 2) + '\n', 'utf8');
  console.log(`Generated ${statsPath}`);

  const html = generateReportsHtml(sortedReports, statsData);
  writeFileSync(outputFile, html, 'utf8');
  console.log(`Generated ${outputFile} with ${sortedReports.length} reports`);

  // Generate trends.html alongside reports.html
  const trendsPath = outputFile.replace(/reports\.html$/, 'trends.html').replace(/^reports\.html$/, 'trends.html');
  const trendItems = loadAllTrends(reportsDir);
  console.log(`Found trends.json for ${trendItems.length} issue(s)`);
  const trendsHtml = generateTrendsHtml(trendItems);
  writeFileSync(trendsPath, trendsHtml, 'utf8');
  console.log(`Generated ${trendsPath}`);
}

// Run main if this script is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
