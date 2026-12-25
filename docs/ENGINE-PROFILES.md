# Engine profiles

**Profiles verified:** 2026-12-25

Profiles describe documented scope and Open Scans' integration. They are not rankings. A narrower intended scope is not inherently a quality deficiency. Where a reporting philosophy is not documented, it is marked unknown rather than inferred from finding counts.

A profile describes documented scope and this project's integration. It is not a ranking. Where a reporting philosophy is not documented, it says so instead of inferring one from finding counts.

## Operational engines

| Engine | Package | Version | Intended audience | ACT claim |
| :--- | :--- | :--- | :--- | :--- |
| axe-core | `axe-core` | 4.14.1 | Developers, QA engineers and accessibility specialists integrating automated checks into development workflows. | No W3C ACT implementation report is claimed here. Mappings are recorded from the published Deque ACT reports and may cover a different engine version. |
| Siteimprove ALFA | `@siteimprove/alfa-cli` | 0.84.5 | Accessibility specialists, researchers and developers investigating standards conformance and ACT rule behaviour. | The W3C Alfa ACT implementation report covers version 0.118.0; Open Scans runs 0.84.5 with @siteimprove/alfa-rules 0.121.0. Mapping evidence is therefore not version-aligned. |
| IBM Equal Access Accessibility Checker | `accessibility-checker` | 4.0.36 | Development teams and accessibility reviewers integrating checks into CI and test suites. | The W3C Equal Access implementation report covers 3.1.42-rc.0; Open Scans runs 4.0.36 and does not claim version-aligned equivalence. |
| AccessLint | `@accesslint/core` | 0.21.0 | Development teams running accessibility checks in test suites, CI and pull-request workflows. | The W3C @accesslint/core implementation report covers 0.21.0; Open Scans runs 0.21.0. Stored mapping metadata still records the earlier 0.17.0 scan version and versionAligned=false until it is re-verified. |
| Sa11y | `sa11y` | 5.2.2 | Content authors and editors, and teams that want content-level checks alongside code checks. | No W3C ACT implementation report is claimed. Mappings come from Sa11y's published conformance mapping file and are versionAligned=false. |

QualWeb is intentionally not operational. It remains a legacy engine key for old artifacts and is not selectable.

## axe-core

- **Package:** `axe-core`
- **Installed version:** 4.14.1
- **Operational:** yes
- **Purpose:** General-purpose automated accessibility rule engine used through Playwright.
- **Intended audience:** Developers, QA engineers and accessibility specialists integrating automated checks into development workflows.
- **WCAG versions and levels:** WCAG 2.0, 2.1 and 2.2 Level A and AA tags; AAA only through specific rules where available, not as a complete AAA run.
- **Levels:** A, AA, best practice; some individual rules describe AAA or advisory concerns.
- **Best-practice rules:** Included in the run tags and kept separate from AA failures in report prioritisation.
- **Manual-review or uncertain-result mechanism:** Axe has an incomplete (cantTell) result category. Open Scans currently records its count, not a target-level manual-review observation in a11y-observation/1.
- **ACT implementation claim:** No W3C ACT implementation report is claimed here. Mappings are recorded from the published Deque ACT reports and may cover a different engine version.
- **ACT mapping evidence:** scanner/data/act-registry.json; verified mappings from the Deque ACT mapping source, versionAligned=false for the published report version.
- **Documented reporting philosophy:** Deque publicly describes a verification-first product and a zero-false-positive goal. Open Scans does not independently verify that goal and does not use it as a ranking claim.
- **Documented approach to false positives:** Reports violations separately from incomplete results; Open Scans keeps best-practice findings out of AA failure counts.
- **Last verification:** 2026-12-25

### Supported testing scope

- DOM-based automated rules in a browser page
- WCAG 2.0, 2.1 and 2.2 A/AA tags plus best-practice rules
- Light and dark colour-scheme execution where the page supports it
- Frame targets are retained as frame-scoped evidence; the top-level static resolver cannot reach inside the frame

### Open Scans configuration

- Run tags: wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22a, wcag22aa, best-practice
- Viewport and colour scheme come from the frozen scan context
- Axe incomplete results are counted as cantTell, not converted to failures

### Known limitations

- Only rules selected by the configured tags run.
- Frame targets cannot be resolved by the top-level static target index.
- Target-level incomplete results are not retained as observations.
- A rule's absence is not a pass.

### Official documentation and sources

- <https://github.com/dequelabs/axe-core>
- <https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md>
- <https://www.deque.com/blog/why-false-claims-and-false-positives-ruin-digital-accessibility-programs/>

## Siteimprove ALFA

- **Package:** `@siteimprove/alfa-cli`
- **Installed version:** 0.84.5
- **Operational:** yes
- **Purpose:** Standards-oriented automated rule engine with ACT-linked rules and EARL output.
- **Intended audience:** Accessibility specialists, researchers and developers investigating standards conformance and ACT rule behaviour.
- **WCAG versions and levels:** The upstream ACT implementation report covers WCAG 2.2 Level A, AA and AAA; Open Scans does not run a complete AAA assessment.
- **Levels:** A, AA, AAA, and rules with no WCAG counterpart.
- **Best-practice rules:** ALFA has rules with no WCAG counterpart; mapping to best practice is preserved and not converted into an AA failure.
- **Manual-review or uncertain-result mechanism:** ALFA can return cantTell; Open Scans counts it but does not treat it as a failure or a pass.
- **ACT implementation claim:** The W3C Alfa ACT implementation report covers version 0.118.0; Open Scans runs 0.84.5 with @siteimprove/alfa-rules 0.121.0. Mapping evidence is therefore not version-aligned.
- **ACT mapping evidence:** W3C Alfa implementation report plus the generated axe/ALFA mapping; versionAligned=false.
- **Documented reporting philosophy:** The upstream W3C report documents ACT consistency for specific procedures. Other reporting philosophy is not inferred here.
- **Documented approach to false positives:** Separates failed from cantTell and inapplicable; Open Scans does not promote cantTell to a failure.
- **Last verification:** 2026-12-25

### Supported testing scope

- Automated browser audit through the ALFA CLI
- EARL output with absolute XPath pointers, including text-node parents
- Passed, failed, cantTell and inapplicable outcomes
- Light and dark colour-scheme execution where the page supports it

### Open Scans configuration

- Runs the ALFA CLI audit with the EARL formatter
- Page timeout is separate from the command timeout
- No per-rule enable/disable list is configured by Open Scans

### Known limitations

- EARL output does not carry the HTML snippet, so HTML evidence is null for ALFA.
- Text-node pointers resolve to their containing element with medium confidence.
- Only a subset of ACT rules is covered.
- The installed version differs from the public implementation report.

### Official documentation and sources

- <https://alfa.siteimprove.com/>
- <https://www.w3.org/WAI/standards-guidelines/act/implementations/alfa/>

## IBM Equal Access Accessibility Checker

- **Package:** `accessibility-checker`
- **Installed version:** 4.0.36
- **Operational:** yes
- **Purpose:** Automated accessibility checking integrated into CI and test frameworks, with policy levels for violations and review items.
- **Intended audience:** Development teams and accessibility reviewers integrating checks into CI and test suites.
- **WCAG versions and levels:** The W3C ACT implementation report covers WCAG 2.1 Level A and AA; Open Scans does not claim WCAG 2.2 coverage from this engine alone.
- **Levels:** A and AA in the public ACT report; policy values also include recommendations and manual review.
- **Best-practice rules:** The engine exposes recommendation and manual policy values; Open Scans does not convert those into AA failures.
- **Manual-review or uncertain-result mechanism:** Manual policy outcomes are counted as cantTell. Each potential violation and manual item is kept in report.json under equalAccess.reviewItems; they are not finding observations.
- **ACT implementation claim:** The W3C Equal Access implementation report covers 3.1.42-rc.0; Open Scans runs 4.0.36 and does not claim version-aligned equivalence.
- **ACT mapping evidence:** W3C Equal Access implementation report; registry mappings are versionAligned=false.
- **Documented reporting philosophy:** The checker exposes configurable fail levels and policy severities. Open Scans' filter is documented above; it is not the engine's only possible policy.
- **Documented approach to false positives:** Policy levels separate violation from potential violation and manual review; Open Scans keeps potential and manual outcomes as separate review items.
- **Last verification:** 2026-12-25

### Supported testing scope

- URL and DOM scanning through accessibility-checker
- Policy values including violation, potential violation, recommendation and manual
- WCAG 2.1-oriented ACT implementation report

### Open Scans configuration

- Open Scans counts a row as a failure when its policy is VIOLATION or its confidence is FAIL, unless the engine marks it as a potential violation or manual check
- Potential violations and manual items are counted as cantTell and kept as review items, not as failures
- No custom rule archive is selected by Open Scans

### Known limitations

- Scans from before 2026-12-25 counted potential violations and manual items as failures; comparisons across that change leave Equal Access out.
- The public ACT report covers a different engine version.
- WCAG 2.2-specific coverage is not established by the 2.1 report.

### Official documentation and sources

- <https://github.com/IBMa/equal-access>
- <https://www.ibm.com/able/toolkit/verify/overview>
- <https://www.w3.org/WAI/standards-guidelines/act/implementations/equal-access/>

## AccessLint

- **Package:** `@accesslint/core`
- **Installed version:** 0.21.0
- **Operational:** yes
- **Purpose:** Pure accessibility rule engine that can run in a browser, test environment or CI.
- **Intended audience:** Development teams running accessibility checks in test suites, CI and pull-request workflows.
- **WCAG versions and levels:** The package documentation states WCAG 2.2 Level A and AA with best-practice rules included.
- **Levels:** A, AA and best practice.
- **Best-practice rules:** Included by the engine; Open Scans attempts to keep best-practice mapping separate, but rule metadata may come from local axe metadata for some rules.
- **Manual-review or uncertain-result mechanism:** The current integration receives violations; no explicit target-level manual-review outcome is retained.
- **ACT implementation claim:** The W3C @accesslint/core implementation report covers 0.21.0; Open Scans runs 0.21.0. Stored mapping metadata still records the earlier 0.17.0 scan version and versionAligned=false until it is re-verified.
- **ACT mapping evidence:** W3C @accesslint/core implementation report; registry mappings are versionAligned=false.
- **Documented reporting philosophy:** Documented as a rule engine covering WCAG 2.2 A/AA with best-practice rules. Its commercial CI product is not evaluated here.
- **Documented approach to false positives:** Not documented as a separate reporting policy in the package README. Open Scans does not infer one from finding counts.
- **Last verification:** 2026-12-25

### Supported testing scope

- Synchronous DOM audit through runAudit(document)
- WCAG 2.2 Level A and AA rules plus best-practice rules
- Browser injection in a Playwright page

### Open Scans configuration

- Injects the pinned IIFE bundle and calls runAudit(document)
- No rule filters are configured by Open Scans
- Light and dark colour-scheme execution where the page supports it

### Known limitations

- The adapter records violations; it does not retain explicit target-level passes.
- Local WCAG metadata for some rules may be inherited from axe metadata.
- The public ACT report covers a different engine version.

### Official documentation and sources

- <https://github.com/AccessLint/accesslint>
- <https://www.w3.org/WAI/standards-guidelines/act/implementations/accesslint-core/>

## Sa11y

- **Package:** `sa11y`
- **Installed version:** 5.2.2
- **Operational:** yes
- **Purpose:** Content-focused in-page accessibility quality-assurance assistant.
- **Intended audience:** Content authors and editors, and teams that want content-level checks alongside code checks.
- **WCAG versions and levels:** Rule-level WCAG mappings vary. The upstream project does not publish a complete WCAG 2.2 AA conformance profile in the package README.
- **Levels:** Mixed; native errors and warnings are not converted into a WCAG level by the adapter.
- **Best-practice rules:** Warnings and content-quality checks are retained as native warnings, not WCAG failures.
- **Manual-review or uncertain-result mechanism:** Warnings and native messages are retained. The adapter does not claim that a warning is a normative failure.
- **ACT implementation claim:** No W3C ACT implementation report is claimed. Mappings come from Sa11y's published conformance mapping file and are versionAligned=false.
- **ACT mapping evidence:** Sa11y conformance/mapping/act-rule-mapping.js; entries marked todo by upstream are not imported; plugin-dependent mappings are omitted.
- **Documented reporting philosophy:** The upstream README states Sa11y is content-oriented and is not a comprehensive code analysis tool.
- **Documented approach to false positives:** Uses errors and warnings and emphasises content-author remediation. Warnings are not treated as WCAG failures by Open Scans.
- **Last verification:** 2026-12-25

### Supported testing scope

- Content checks in the page DOM
- Errors and warnings
- Headless execution through the published UMD bundle
- Shadow DOM and web-component content where the upstream check supports it

### Open Scans configuration

- developerChecksOnByDefault: true
- formLabelsPlugin is not enabled
- readabilityPlugin: false
- checkRoot: body

### Known limitations

- Not a comprehensive code analysis tool.
- Disabled plugins remove some checks and corresponding mappings.
- No W3C ACT implementation report is available.
- Warnings are not included in a11y-observation/1 as separate observations.

### Official documentation and sources

- <https://sa11y.netlify.app/>
- <https://sa11y.netlify.app/developers/>
- <https://github.com/ryersondmp/sa11y>

## Engine execution profiles are not quality scores

A narrower intended scope is not inherently a quality deficiency. A content-authoring tool may prioritise findings that an editor can understand and remediate, while a general-purpose testing engine may address broader application concerns. Open Scans does not convert these differences into a leaderboard.

The profiles are consumed by reviewers and documentation. They do not add a scan or an engine call, and they do not make the scanner depend on network access.
