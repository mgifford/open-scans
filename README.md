# Open Scans

Open-source accessibility evaluation and research infrastructure, with reproducible evidence, W3C ACT investigation and comparisons across multiple testing tools.

[Open Scans](https://mgifford.github.io/open-scans/) makes it easier to investigate website accessibility without installing software or setting up testing infrastructure.

Submit publicly accessible URLs, run multiple accessibility testing engines, compare their findings, and explore results through published reports.

The project helps people understand not only **what accessibility problems tools identify, but also where they agree, disagree, or fail to provide enough evidence**.

## Purpose

Open Scans is an open source accessibility evaluation and research infrastructure project.

It supports reproducible accessibility testing, investigation of W3C ACT rule implementations, comparison of observed testing behaviour and analysis of changes over time.

Its purpose is to improve accessibility through transparency, shared evidence and upstream collaboration, not to rank accessibility tools or vendors.

Reporting more potential accessibility issues does not necessarily improve accessibility. False positives, false assurance, incomplete coverage and misleading remediation can all undermine accessibility outcomes. Automated findings are observations that must be interpreted within their documented scope, execution conditions and limitations. Open Scans supports complementary testing methods and human review where additional evidence is required.

**WCAG 2.2 Level AA remains the primary accessibility target.** AAA improvements are welcome where appropriate, but they are optional improvements, not AA requirements. Open Scans does not establish WCAG conformance.

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance. More reported findings do not necessarily indicate better testing. Some findings require human review, and some may be advisories or incorrect results.

Read the [public methodology](https://mgifford.github.io/open-scans/methodology.html) and [detailed methodology](docs/METHODOLOGY.md) for the evidence model, false-positive costs, public test collection limitations and quantitative-measurement constraints.

Open Scans was inspired by [Oobee](https://github.com/GovTechSG/oobee), an open-source accessibility testing project from [GovTech Singapore](https://www.tech.gov.sg/).

## Try Open Scans

You can use Open Scans directly through GitHub Pages. A GitHub account is needed to submit a scan request, but no local installation is required.

- **[Submit an accessibility scan](https://mgifford.github.io/open-scans/)**: Request a scan of one or more publicly accessible web pages.
- **[Explore published reports](https://mgifford.github.io/open-scans/reports.html)**: Examine accessibility findings and compare results from different testing engines.
- **[Explore historical trends](https://mgifford.github.io/open-scans/trends.html)**: Investigate how reported accessibility problems change over time.
- **[Read the methodology](https://mgifford.github.io/open-scans/methodology.html)**: Understand false positives, false assurance, public fixture limits, ACT alignment and why finding volume is not a ranking.
- **[Review the ACT laboratory](https://mgifford.github.io/open-scans/act-lab/)**: Inspect expected and observed ACT outcomes, mapping provenance and execution evidence.

Scan requests use GitHub Issues, testing runs through GitHub Actions, and reports are published through GitHub Pages.

## Run a scan on a schedule

Create an issue whose **title starts with a cadence prefix**. The prefix controls
when the scan runs; the rest of the title is the report title.

| Prefix | When it runs |
| --- | --- |
| `SCAN:` | Once, as soon as possible |
| `WEEKLY:` | Weekly, on the weekday the issue was created |
| `MONDAY:` … `SUNDAY:` | Weekly, on that weekday |
| `MONTHLY:` | Monthly, on the 1st |
| `QUARTERLY:` | Quarterly, on 1 January, 1 April, 1 July or 1 October |

Examples:

```text
WEEKLY: CivicActions homepage
MONTHLY: LocalGov Drupal
QUARTERLY: GSA.gov
SATURDAY: Report a Goose
```

Occurrences are **local midnight in `America/Toronto`** by default (override
`scheduler.timeZone` / `OPEN_SCANS_TIME_ZONE`). Each audit has a 24-hour target
window from that occurrence. GitHub Actions is not an exact scheduler: a run may
start late, but the occurrence and deadline do not move. A delayed run still
plans the most recent missed occurrence.

Scheduled issues use the same body options as a `SCAN:` issue: URLs, engines,
viewport, browser, colour scheme and the optional assisted inventory. Add the
URLs to the issue body. A timed issue that is closed stops new occurrences; an
audit already in progress is allowed to finish.

[Create a scheduled scan](https://github.com/mgifford/open-scans/issues/new?template=scheduled-scan.yml)
or read the [scheduling architecture](docs/SCHEDULING-ARCHITECTURE.md) for the
planner, deadlines, retries and recovery rules.

## What can you investigate?

### Accessibility across multiple testing engines

Open Scans supports several open-source accessibility testing engines:

- [axe-core](https://github.com/dequelabs/axe-core)
- [Siteimprove ALFA](https://github.com/Siteimprove/alfa)
- [IBM Equal Access](https://github.com/IBMa/equal-access)
- [AccessLint](https://github.com/AccessLint/accesslint)
- [Sa11y](https://sa11y.netlify.app/) — the checking technology shared with [Editoria11y](https://editoria11y.com/)

Sa11y is run as a headless content-focused checker on the same public pages as the
other engines. It does not require Drupal, a CMS, or Editoria11y's reporting layer.

Different engines implement different rules, interpret standards differently, and identify different problems.

Open Scans preserves their individual observations while supporting comparisons across engines.

### False positives, false negatives, and uncertain results

Automated accessibility testing is valuable, but results are not always straightforward.

Open Scans helps investigate:

- **Confirmed failures:** Genuine failures established through reviewed evidence.
- **False positives:** Reported findings that do not hold up when the requirement and context are reviewed.
- **False negatives:** Genuine failures that were not reported or detected.
- **Overlapping findings:** Multiple tools reporting the same underlying problem.
- **Different interpretations:** Tools evaluating related requirements or identifying different problems on the same element.
- **Advisories and uncertain findings:** Best-practice guidance, engine review requests, and cases requiring additional evidence or human judgment.

A missing finding does not establish a pass. Multiple findings do not necessarily represent multiple distinct accessibility barriers. Engine agreement is supporting evidence, not independent proof of a WCAG failure.

### ACT rules and reproducible test cases

Open Scans uses [W3C Accessibility Conformance Testing (ACT) Rules](https://www.w3.org/WAI/standards-guidelines/act/rules/) to help compare testing results where appropriate mappings exist.

It also works with [Record a Goose Sighting](https://github.com/mgifford/record-a-goose-sighting), a deliberately inaccessible training playground containing known defects, conforming controls, test fixtures, and manual review evidence.

The projects have separate responsibilities:

- **Record a Goose Sighting** maintains test cases, expected outcomes, conforming controls, and manual testing evidence.
- **Open Scans** executes testing engines, maps rules, resolves targets, compares findings, and tracks results.

A reported failure against a conforming control is investigated as a potential false positive. It is not treated as confirmed until independent review is bound to the observation, engine version and reference revision. The published control manifest is consumed as a versioned snapshot, never as executable instructions.

This separation supports reproducible research without assuming that any particular testing engine is authoritative.

See the [ACT laboratory documentation](act-lab/README.md).

### Changes over time

Open Scans supports historical comparisons, including identifying findings that are newly observed, repeatedly observed, or no longer observed.

A finding that disappears from a scan is not automatically considered fixed. Changes in page content, testing conditions, tool versions, or coverage can affect results.

Reports preserve supporting evidence and testing context to help explain these differences.

### Performance and sustainability investigations

Open Scans also supports optional performance investigations using existing evidence, Lighthouse, and targeted Sitespeed.io testing.

These investigations can help identify expensive resources, repeated performance problems, and opportunities for further investigation.

Performance and environmental evidence remain distinct from accessibility findings.

Estimated carbon emissions are not measured energy consumption. Open Scans does not produce a combined accessibility, performance, and sustainability score.

See the [performance investigation documentation](docs/performance/performance-execution.md).

## Understanding the results

**Automated accessibility findings are evidence, not proof of WCAG conformance.**

Open Scans aims to make testing results more transparent by preserving:

- Testing engine and version.
- Tested URL, viewport, and other relevant conditions.
- Rule identifiers and WCAG or ACT mappings.
- Element locations and supporting observations.
- Relationships between findings.
- Historical changes and uncertainty.
- Human review evidence, where available.

Findings may represent WCAG failures, best-practice concerns, usability problems, or situations requiring further investigation.

Human evaluation remains essential, particularly for issues involving meaning, context, interaction, and assistive technology behaviour.

See the [multi-engine evidence documentation](docs/multi-engine-evidence.md).

### Accessibility assessment coverage and manual testing

Every report now includes an **Accessibility Assessment Coverage** section and a local
**Manual assessment** workspace. Both are available in automated-only reports.

- Coverage shows, per WCAG success criterion, which automated rules were mapped, which
  produced a result, which reported a violation, and what automation cannot establish.
- A prominent notice says when no manual assessment has been recorded. It is not a
  substitute for manual testing performed elsewhere.
- Guided manual procedures (essential and comprehensive) can be used directly in a
  downloaded report, and professional or lived-experience observations can be recorded.
- Assessment records are stored in your browser or exported as JSON. Nothing is uploaded,
  and the automated evidence is never modified.
- Manual barriers that no scanner found can be recorded and turned into developer issue
  reports (copy or Markdown download).

Automated-only scanning remains the default and costs no additional browser work. The
report still works offline; see
[assessment architecture](docs/ASSESSMENT-ARCHITECTURE.md) and
[manual assessment](docs/MANUAL-ASSESSMENT.md).

## Related projects

Open Scans is part of a broader collection of complementary open-source tools.

- **[Record a Goose Sighting](https://github.com/mgifford/record-a-goose-sighting):** A playground for human and automated accessibility testing, including false positives and false negatives.
- **[Vital Core](https://github.com/mgifford/vital-core):** Continuous monitoring and historical quality reporting for established website inventories.
- **[Firefox Energy Scanner](https://github.com/mgifford/firefox-energy-scanner):** Browser activity, component investigations, and energy measurement.
- **[Top Task Finder](https://github.com/mgifford/top-task-finder):** Identifying important user tasks and helping prioritize testing.

Each project has a distinct purpose. They may exchange evidence without requiring one another to operate.

See the [product direction](docs/PRODUCT-DIRECTION.md) for more information.

## Get involved

**Contributions are welcome from developers, accessibility specialists, researchers, designers, content authors, and anyone interested in more reliable accessibility testing.**

You can help by:

- Submitting websites for testing and examining their results.
- Investigating suspected false positives or false negatives.
- Comparing findings across different accessibility testing engines.
- Providing manual testing evidence.
- Improving ACT mappings and identifying discrepancies between tools.
- Reporting problems with scan results or their presentation.
- Improving the accessibility and usability of the reporting interface.
- Contributing tests, documentation, or code.
- Suggesting improvements to performance and sustainability investigations.

[Report an issue or suggest an improvement](https://github.com/mgifford/open-scans/issues)

[Explore the source code](https://github.com/mgifford/open-scans)

Contributions should preserve original observations, document uncertainty, and avoid making unsupported accessibility or performance claims.

## Getting started locally

**You do not need to install Open Scans to submit scans or explore published results.**

Local development is intended for people who want to modify the application, develop additional testing capabilities, experiment with different configurations, or contribute code.

The project requires Node.js 26 (the current Active LTS) or newer and npm.

```bash
git clone https://github.com/mgifford/open-scans.git
cd open-scans
npm ci
npm test
npm run lint
```

For scanner implementation and command-line guidance, see [scanner/README.md](scanner/README.md).

Additional development instructions are available in [.github/copilot-instructions.md](.github/copilot-instructions.md).

## Project status and limitations

Open Scans is actively developed, with capabilities and reporting formats evolving over time.

The project supports multi-engine accessibility testing, historical comparisons, ACT-based investigations, and optional performance evidence collection.

Important limitations include:

- Automated testing cannot establish complete accessibility conformance.
- Reported findings have not necessarily been independently reviewed; reports state when confirmed false positives and false negatives are unknown.
- Rule coverage varies between engines, and engine silence is not a pass.
- Correlating findings across tools requires sufficient evidence about rules and targets.
- Some findings require manual verification.
- Assessment coverage is not accessibility coverage: a mapped rule has not evaluated a
  criterion, and missing findings are not evidence of conformance.
- Rule-level execution is unknown for engines that only record failing rule identifiers.
- Manual assessment recording is not yet available for keyboard interaction sequences or
  user journeys. Assisted inventory rows can prefill a record; the reviewer still
  chooses the outcome and writes the note.
- Changes in testing conditions can affect historical comparisons.
- Performance estimates and sustainability models have different limitations from direct measurements.

The project prioritizes reproducibility, transparency, and evidence quality over simplified scores or unsupported claims.

## AI use

Generative AI is used to assist with the creation and ongoing maintenance of Open Scans, including code, documentation, testing, and development activities.

Some optional features also use AI to generate explanations and remediation suggestions. Standard accessibility scans do not require generative AI.

AI-generated material may contain errors. Maintainers remain responsible for accepting changes, and AI-generated conclusions are not substitutes for independently verified evidence.

Human review, corrections, and contributions are encouraged.

See the [AI Usage History](docs/AI-USAGE-HISTORY.md) for historical details and [AGENTS.md](AGENTS.md) for AI-assisted development requirements.

## Documentation

Detailed information is maintained separately to keep this README focused.

- [Public methodology](https://mgifford.github.io/open-scans/methodology.html)
- [Detailed methodology](docs/METHODOLOGY.md)
- [Evidence and capability inventory](docs/ACCESSIBILITY-EVIDENCE-INVENTORY.md)
- [Engine profiles](docs/ENGINE-PROFILES.md)
- [Upstream collaboration workflow](docs/UPSTREAM-COLLABORATION.md)
- [Record a Goose Sighting integration](docs/GOOSE-SIGHTING-INTEGRATION.md)
- [Recurring Goose evaluation review](docs/SCHEDULED-GOOSE-EVALUATION.md)
- [Scanner documentation](scanner/README.md)
- [Multi-engine evidence and comparisons](docs/multi-engine-evidence.md)
- [Optional EARL 1.0 JSON-LD export](docs/EARL-EXPORT.md)
- [Technology and component evidence](docs/TECHNOLOGY-OBSERVATION.md)
- [Optional simulated screen reader transcript](docs/SCREEN-READER-TRANSCRIPT.md) and [Guidepup handover](docs/GUIDEPUP-HANDOVER.md)
- [Issue reporting architecture](docs/ISSUE-REPORTING.md)
- [Assessment architecture](docs/ASSESSMENT-ARCHITECTURE.md)
- [Manual assessment](docs/MANUAL-ASSESSMENT.md)
- [Assessment data schema](docs/ASSESSMENT-DATA-SCHEMA.md)
- [Assessment resource budget](docs/ASSESSMENT-RESOURCE-BUDGET.md)
- [Accessibility Insights attribution](docs/ACCESSIBILITY-INSIGHTS-ATTRIBUTION.md)
- [VITAL integration handoff](docs/VITAL-INTEGRATION-HANDOFF.md)
- [ACT laboratory](act-lab/README.md)
- [Pattern and container inventory](docs/pattern-inventory.md)
- [Accessibility evidence for Firefox Energy Scanner](docs/accessibility-context.md)
- [Performance investigations](docs/performance/performance-execution.md)
- [Product direction](docs/PRODUCT-DIRECTION.md)
- [Accessibility policy](ACCESSIBILITY.md)
- [Security policy](SECURITY.md)
- [Sustainability policy](SUSTAINABILITY.md)
- [AI Usage History](docs/AI-USAGE-HISTORY.md)

## License

Open Scans is free and open-source software licensed under the [GNU Affero General Public License v3.0](LICENSE).

Contributions, independent review, and reuse are encouraged.
