import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { mkdtempSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { 
  findAllReports, 
  sortReportsByTime, 
  generateTableRows,
  generateReportsHtml,
  computeWeeklyStats,
  renderWeeklySvg,
  computeStats,
  resolveReportJsonUrl,
} from '../../scanner/generate-reports-html.mjs';

describe('generate-reports-html', () => {
  describe('findAllReports', () => {
    it('should find all reports in the reports directory', () => {
      const reports = findAllReports('reports');
      assert.ok(reports.length > 0, 'Should find at least one report');
      
      // Check that each report has the expected structure
      for (const report of reports) {
        assert.ok(report.path, 'Report should have a path');
        assert.ok(report.data, 'Report should have data');
        assert.ok(report.data.issueNumber, 'Report data should have issueNumber');
        assert.ok(report.data.scannedAt, 'Report data should have scannedAt');
      }
    });

    it('should not throw when reports/pages directory does not exist', () => {
      const tmp = mkdtempSync(join(tmpdir(), 'reports-test-'));
      try {
        mkdirSync(join(tmp, 'issues'));
        assert.doesNotThrow(() => {
          const reports = findAllReports(tmp);
          assert.equal(reports.length, 0);
        });
      } finally {
        rmSync(tmp, { recursive: true });
      }
    });

    it('should include reports from reports/pages directory', () => {
      const tmp = mkdtempSync(join(tmpdir(), 'reports-test-'));
      try {
        const stamp = '2026-03-16T14-37-54-000Z';
        const pagesDir = join(tmp, 'pages', stamp);
        mkdirSync(join(tmp, 'issues'));
        mkdirSync(pagesDir, { recursive: true });
        const reportData = {
          issueNumber: 6,
          issueUrl: 'https://github.com/mgifford/open-scans/actions/runs/23149256539',
          scanTitle: 'SCAN: AXE GitHub Pages accessibility check',
          scannedAt: '2026-03-16T14:37:54.000Z',
          acceptedCount: 1,
          alfaTotals: { passed: 0, failed: 0, cantTell: 0 },
          axeTotals: { passed: 10, failed: 2, cantTell: 1 }
        };
        writeFileSync(join(pagesDir, 'report.json'), JSON.stringify(reportData));

        const reports = findAllReports(tmp);
        assert.equal(reports.length, 1, 'Should find the pages report');
        assert.equal(reports[0].path, `reports/pages/${stamp}`);
        assert.equal(reports[0].data.issueNumber, 6);
        assert.equal(reports[0].data.scanTitle, 'SCAN: AXE GitHub Pages accessibility check');
      } finally {
        rmSync(tmp, { recursive: true });
      }
    });

    it('should include both issue reports and pages reports', () => {
      const tmp = mkdtempSync(join(tmpdir(), 'reports-test-'));
      try {
        const issueStamp = '2026-03-01T10-00-00-000Z';
        const issueDir = join(tmp, 'issues', 'issue-5', issueStamp);
        mkdirSync(issueDir, { recursive: true });
        writeFileSync(join(issueDir, 'report.json'), JSON.stringify({
          issueNumber: 5, issueUrl: 'https://github.com/mgifford/open-scans/issues/5',
          scanTitle: 'Issue scan', scannedAt: '2026-03-01T10:00:00.000Z',
          acceptedCount: 2, alfaTotals: { passed: 5, failed: 0, cantTell: 0 },
          axeTotals: { passed: 3, failed: 0, cantTell: 0 }
        }));

        const pagesStamp = '2026-03-16T14-37-54-000Z';
        const pagesDir = join(tmp, 'pages', pagesStamp);
        mkdirSync(pagesDir, { recursive: true });
        writeFileSync(join(pagesDir, 'report.json'), JSON.stringify({
          issueNumber: 6, issueUrl: 'https://github.com/mgifford/open-scans/actions/runs/100',
          scanTitle: 'Pages scan', scannedAt: '2026-03-16T14:37:54.000Z',
          acceptedCount: 1, alfaTotals: { passed: 0, failed: 0, cantTell: 0 },
          axeTotals: { passed: 10, failed: 2, cantTell: 1 }
        }));

        const reports = findAllReports(tmp);
        assert.equal(reports.length, 2, 'Should find both issue and pages reports');
        const titles = reports.map(r => r.data.scanTitle).sort();
        assert.deepEqual(titles, ['Issue scan', 'Pages scan']);
      } finally {
        rmSync(tmp, { recursive: true });
      }
    });

    it('retains only index fields without changing rows or statistics', () => {
      const tmp = mkdtempSync(join(tmpdir(), 'reports-test-'));
      try {
        const data = {
          issueNumber: 5, issueUrl: 'https://github.com/mgifford/open-scans/issues/5',
          scanTitle: 'Issue scan', scannedAt: '2026-03-01T10:00:00.000Z',
          acceptedCount: 2, scanContext: { browser: 'firefox' },
          alfaTotals: { passed: 5, failed: 1, cantTell: 0 },
          axeTotals: { passed: 3, failed: 2, cantTell: 1 },
          equalAccessTotals: { failed: 3 }, qualwebTotals: { failed: 4 },
          accesslintTotals: { failed: 5 }, sa11yTotals: { failed: 6 },
          results: [{ findings: ['large scan evidence'] }]
        };
        for (const dir of [join(tmp, 'issues', 'issue-5', 'stamp'), join(tmp, 'pages', 'stamp')]) {
          mkdirSync(dir, { recursive: true });
          writeFileSync(join(dir, 'report.json'), JSON.stringify(data));
        }

        const reports = findAllReports(tmp);
        assert.equal(reports.length, 2);
        for (const report of reports) {
          assert.equal(Object.hasOwn(report.data, 'results'), false);
          const fullReport = { path: report.path, data };
          assert.equal(generateTableRows([report]), generateTableRows([fullReport]));
          assert.deepEqual(computeWeeklyStats([report]), computeWeeklyStats([fullReport]));
          assert.equal(computeWeeklyStats([report])[0].violations, 21);
          const { generatedAt: actualTime, ...actualStats } = computeStats([report]);
          const { generatedAt: expectedTime, ...expectedStats } = computeStats([fullReport]);
          assert.ok(actualTime && expectedTime);
          assert.deepEqual(actualStats, expectedStats);
        }
      } finally {
        rmSync(tmp, { recursive: true });
      }
    });
  });

  describe('sortReportsByTime', () => {
    it('should sort reports by timestamp, most recent first', () => {
      const reports = [
        {
          path: 'reports/issues/issue-1/2026-02-21T12-48-19-132Z',
          data: { scannedAt: '2026-02-21T12:48:19.091Z' }
        },
        {
          path: 'reports/issues/issue-1/2026-02-21T16-37-55-764Z',
          data: { scannedAt: '2026-02-21T16:37:55.764Z' }
        },
        {
          path: 'reports/issues/issue-18/2026-02-21T20-55-47-400Z',
          data: { scannedAt: '2026-02-21T20:55:47.400Z' }
        }
      ];
      
      const sorted = sortReportsByTime(reports);
      
      // Most recent should be first
      assert.equal(sorted[0].data.scannedAt, '2026-02-21T20:55:47.400Z');
      assert.equal(sorted[1].data.scannedAt, '2026-02-21T16:37:55.764Z');
      assert.equal(sorted[2].data.scannedAt, '2026-02-21T12:48:19.091Z');
    });
  });

  describe('generateTableRows', () => {
    it('should generate HTML table rows for reports', () => {
      const reports = [
        {
          path: 'reports/issues/issue-1/2026-02-21T16-37-55-764Z',
          data: {
            issueNumber: 1,
            issueUrl: 'https://github.com/mgifford/open-scans/issues/1',
            scanTitle: 'GSA.gov',
            scannedAt: '2026-02-21T16:37:55.764Z',
            acceptedCount: 13,
            scanContext: {
              viewport: { width: 390, height: 844 },
              viewportPreset: 'mobile-portrait',
              colorScheme: 'dark',
              browser: 'firefox'
            },
            alfaTotals: { passed: 23694, failed: 1698, cantTell: 125 },
            axeTotals: { passed: 0, failed: 0, cantTell: 0 }
          }
        }
      ];
      
      const html = generateTableRows(reports);
      
      assert.ok(html.includes('#1'), 'Should include issue number');
      assert.ok(html.includes('GSA.gov'), 'Should include scan title');
      assert.ok(html.includes('13 accepted'), 'Should include accepted count');
      assert.ok(html.includes('23694 passed'), 'Should include passed count');
      assert.ok(html.includes('1698 failed'), 'Should include failed count');
      assert.ok(html.includes('125 can\'t tell'), 'Should include can\'t tell count');
      assert.ok(html.includes('Mobile Portrait (390×844) · dark · firefox'), 'Should include the scan context summary');
      assert.ok(html.includes('/report.md'), 'Should include markdown link');
      assert.ok(html.includes('/report.csv'), 'Should include CSV link');
      assert.ok(html.includes('/report-overlap.md'), 'Should include overlap report link');
      assert.ok(html.includes('/report.json'), 'Should include JSON link');
      assert.ok(
        html.includes('https://github.com/mgifford/open-scans/blob/main/reports/issues/issue-1/2026-02-21T16-37-55-764Z/report.json'),
        'JSON link must point at the repository copy because report JSON is not published'
      );
      assert.ok(
        !html.includes('href="reports/issues/issue-1/2026-02-21T16-37-55-764Z/report.json"'),
        'JSON link must not be a relative Pages link'
      );
    });

    it('should omit the JSON link when the report has no GitHub URL', () => {
      const reports = [
        {
          path: 'reports/issues/issue-1/2026-02-21T16-37-55-764Z',
          data: {
            issueNumber: 1,
            scanTitle: 'Local report',
            scannedAt: '2026-02-21T16:37:55.764Z',
            acceptedCount: 1,
            alfaTotals: { passed: 0, failed: 0, cantTell: 0 },
            axeTotals: { passed: 0, failed: 0, cantTell: 0 }
          }
        }
      ];

      const html = generateTableRows(reports);
      assert.ok(!html.includes('/report.json'), 'No GitHub URL means no JSON link');
    });

    it('resolveReportJsonUrl builds a repository blob link', () => {
      assert.equal(
        resolveReportJsonUrl(
          'https://github.com/mgifford/open-scans/issues/1',
          'reports/issues/issue-1/2026-02-21T16-37-55-764Z'
        ),
        'https://github.com/mgifford/open-scans/blob/main/reports/issues/issue-1/2026-02-21T16-37-55-764Z/report.json'
      );
      assert.equal(resolveReportJsonUrl('', 'reports/issues/issue-1/2026-02-21T16-37-55-764Z'), null);
      assert.equal(resolveReportJsonUrl('https://example.com/report', 'reports/issues/issue-1/x'), null);
    });

    it('should handle reports without axeTotals (old format)', () => {
      const reports = [
        {
          path: 'reports/issues/issue-1/2026-02-21T12-48-19-132Z',
          data: {
            issueNumber: 1,
            issueUrl: 'https://github.com/mgifford/open-scans/issues/1',
            scanTitle: 'GSA.gov',
            scannedAt: '2026-02-21T12:48:19.132Z',
            acceptedCount: 13,
            alfaTotals: { passed: 23776, failed: 1698, cantTell: 125 }
            // No axeTotals
          }
        }
      ];
      
      const html = generateTableRows(reports);
      
      assert.ok(html.includes('23776 passed'), 'Should include ALFA passed count');
      assert.ok(html.includes('1698 failed'), 'Should include ALFA failed count');
      assert.ok(html.includes('125 can\'t tell'), 'Should include ALFA can\'t tell count');
    });

    it('should combine ALFA and axe totals for new format', () => {
      const reports = [
        {
          path: 'reports/issues/issue-18/2026-02-21T20-55-47-400Z',
          data: {
            issueNumber: 18,
            issueUrl: 'https://github.com/mgifford/open-scans/issues/18',
            scanTitle: 'Government of Canada',
            scannedAt: '2026-02-21T20:55:47.400Z',
            acceptedCount: 46,
            alfaTotals: { passed: 41833, failed: 2201, cantTell: 2088 },
            axeTotals: { passed: 33281, failed: 76, cantTell: 1034 }
          }
        }
      ];
      
      const html = generateTableRows(reports);
      
      // Should combine: 41833 + 33281 = 75114
      assert.ok(html.includes('75114 passed'), 'Should combine ALFA and axe passed counts');
      // Should combine: 2201 + 76 = 2277
      assert.ok(html.includes('2277 failed'), 'Should combine ALFA and axe failed counts');
      // Should combine: 2088 + 1034 = 3122
      assert.ok(html.includes('3122 can\'t tell'), 'Should combine ALFA and axe can\'t tell counts');
    });
  });

  describe('generateReportsHtml', () => {
    it('should generate a complete HTML document', () => {
      const reports = [
        {
          path: 'reports/issues/issue-1/2026-02-21T16-37-55-764Z',
          data: {
            issueNumber: 1,
            issueUrl: 'https://github.com/mgifford/open-scans/issues/1',
            scanTitle: 'GSA.gov',
            scannedAt: '2026-02-21T16:37:55.764Z',
            acceptedCount: 13,
            alfaTotals: { passed: 23694, failed: 1698, cantTell: 125 },
            axeTotals: { passed: 0, failed: 0, cantTell: 0 }
          }
        }
      ];
      
      const html = generateReportsHtml(reports);
      
      assert.ok(html.includes('<!DOCTYPE html>'), 'Should include DOCTYPE');
      assert.ok(html.includes('<html lang="en">'), 'Should include html tag');
      assert.ok(html.includes('Scan Reports'), 'Should include title');
      assert.ok(html.includes('GSA.gov'), 'Should include report data');
      assert.ok(html.includes('Join our GitHub Community'), 'Should include footer');
    });

    it('should include a main landmark for accessibility (landmark-one-main)', () => {
      const reports = [
        {
          path: 'reports/issues/issue-1/2026-02-21T16-37-55-764Z',
          data: {
            issueNumber: 1,
            issueUrl: 'https://github.com/mgifford/open-scans/issues/1',
            scanTitle: 'GSA.gov',
            scannedAt: '2026-02-21T16:37:55.764Z',
            acceptedCount: 13,
            alfaTotals: { passed: 23694, failed: 1698, cantTell: 125 },
            axeTotals: { passed: 0, failed: 0, cantTell: 0 }
          }
        }
      ];

      const html = generateReportsHtml(reports);

      assert.ok(html.includes('<main'), 'Should include a main element');
      assert.ok(html.includes('id="main-content"'), 'main element should have id="main-content"');
      assert.ok(html.includes('href="#main-content"'), 'Should include skip link pointing to main-content');
    });

    it('should include a main landmark even when no reports available', () => {
      const html = generateReportsHtml([]);

      assert.ok(html.includes('<main'), 'Should include a main element even with no reports');
      assert.ok(html.includes('id="main-content"'), 'main element should have id="main-content"');
    });

    it('should show message when no reports available', () => {
      const html = generateReportsHtml([]);
      
      assert.ok(html.includes('No reports available yet'), 'Should show no reports message');
      assert.ok(!html.includes('<table>'), 'Should not include table when no reports');
    });

    it('should include Trends nav link', () => {
      const html = generateReportsHtml([]);
      assert.ok(html.includes('trends.html'), 'Should link to trends.html');
    });
  });

  describe('computeWeeklyStats', () => {
    it('should group reports by ISO week', () => {
      const reports = [
        { path: 'p1', data: { scannedAt: '2026-01-05T00:00:00.000Z', acceptedCount: 10, alfaTotals: { failed: 20 }, axeTotals: { failed: 5 } } },
        { path: 'p2', data: { scannedAt: '2026-01-06T00:00:00.000Z', acceptedCount: 8, alfaTotals: { failed: 10 }, axeTotals: { failed: 2 } } },
        { path: 'p3', data: { scannedAt: '2026-01-12T00:00:00.000Z', acceptedCount: 5, alfaTotals: { failed: 8 }, axeTotals: { failed: 1 } } },
      ];
      const weekly = computeWeeklyStats(reports);
      // First two are same week, third is next week
      assert.ok(weekly.length === 2, 'Should produce 2 week buckets');
      assert.equal(weekly[0].violations, 37, 'First week should sum 20+5+10+2=37 violations');
      assert.equal(weekly[0].reportCount, 2, 'First week should have 2 reports');
      assert.equal(weekly[1].violations, 9, 'Second week: 8+1=9');
    });

    it('should group by UTC ISO week regardless of the process timezone', () => {
      // Regression: the week key used local calendar fields for a UTC instant,
      // so a report at 2026-01-05T00:00Z landed in the previous week anywhere
      // west of UTC. Spawn two child processes with different TZ values and
      // require identical output.
      const scannerUrl = pathToFileURL(
        fileURLToPath(new URL('../../scanner/generate-reports-html.mjs', import.meta.url))
      ).href;
      const script = `
        import { computeWeeklyStats } from ${JSON.stringify(scannerUrl)};
        const reports = [
          { path: 'p1', data: { scannedAt: '2026-01-05T00:00:00.000Z', acceptedCount: 10, alfaTotals: { failed: 20 }, axeTotals: { failed: 5 } } },
          { path: 'p2', data: { scannedAt: '2026-01-06T00:00:00.000Z', acceptedCount: 8, alfaTotals: { failed: 10 }, axeTotals: { failed: 2 } } },
          { path: 'p3', data: { scannedAt: '2026-01-12T00:00:00.000Z', acceptedCount: 5, alfaTotals: { failed: 8 }, axeTotals: { failed: 1 } } },
        ];
        console.log(JSON.stringify(computeWeeklyStats(reports)));
      `;
      const runWithTimezone = (timezone) => JSON.parse(
        execFileSync(process.execPath, ['--input-type=module', '-e', script], {
          encoding: 'utf8',
          env: { ...process.env, TZ: timezone },
        })
      );

      const utc = runWithTimezone('UTC');
      const toronto = runWithTimezone('America/Toronto');
      assert.deepEqual(toronto, utc, 'weekly buckets must not depend on the host timezone');
      assert.deepEqual(utc.map((week) => week.weekKey), ['2026-W02', '2026-W03']);
      assert.equal(utc[0].violations, 37);
      assert.equal(utc[0].label, 'Jan 5');
    });

    it('should return empty array for no reports', () => {
      assert.deepEqual(computeWeeklyStats([]), []);
    });

    it('should skip reports without scannedAt', () => {
      const reports = [
        { path: 'p1', data: { acceptedCount: 5, alfaTotals: { failed: 10 } } },
      ];
      assert.deepEqual(computeWeeklyStats(reports), []);
    });
  });

  describe('renderWeeklySvg', () => {
    it('should return empty string for no data', () => {
      assert.equal(renderWeeklySvg([]), '');
    });

    it('should produce an SVG element', () => {
      const weeks = [
        { weekKey: '2026-W01', label: 'Jan 5', violations: 100, urlsScanned: 10, reportCount: 1 },
        { weekKey: '2026-W02', label: 'Jan 12', violations: 80, urlsScanned: 8, reportCount: 1 },
      ];
      const svg = renderWeeklySvg(weeks);
      assert.ok(svg.includes('<svg'), 'Should produce SVG');
      assert.ok(svg.includes('rect'), 'Should include bars');
      assert.ok(svg.includes('Jan 5'), 'Should include week labels');
    });
  });

  describe('computeStats', () => {
    it('should compute totals correctly', () => {
      const reports = [
        { path: 'p1', data: { issueNumber: 1, scannedAt: '2026-01-05T00:00:00.000Z', acceptedCount: 10, alfaTotals: { failed: 5 }, axeTotals: { failed: 2 } } },
        { path: 'p2', data: { issueNumber: 1, scannedAt: '2026-01-12T00:00:00.000Z', acceptedCount: 8, alfaTotals: { failed: 3 }, axeTotals: { failed: 1 } } },
        { path: 'p3', data: { issueNumber: 2, scannedAt: '2026-01-05T00:00:00.000Z', acceptedCount: 5, alfaTotals: { failed: 10 }, axeTotals: { failed: 0 } } },
      ];
      const stats = computeStats(reports);
      assert.equal(stats.totalScans, 3);
      assert.equal(stats.totalUrlsScanned, 23);
      assert.equal(stats.totalIssuesTracked, 2);
      assert.ok(stats.mostRecentScan === '2026-01-12T00:00:00.000Z');
      assert.ok(Array.isArray(stats.weeklyData));
      assert.ok(typeof stats.generatedAt === 'string');
    });
  });
});
