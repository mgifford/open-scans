# Scan Report: GitHub Pages accessibility check

- Issue: https://github.com/mgifford/open-scans/actions/runs/46713808630
- Submitted by: github-actions[bot]
- Scanned at: 2026-12-01T18:22:56.896Z
- Engines requested: axe
- Engines executed: none
- Scan duration: 0.0 minutes
- Total URLs submitted: 6
- Accepted public URLs: 6
- **URLs scanned: 0**
- ⚠️ **6 URLs skipped due to timeout**
- Rejected URLs: 0
- ALFA outcomes: 0 passed, 0 failed, 0 cantTell, 0 inapplicable
- axe outcomes: 0 passed, 0 failed, 0 cantTell, 0 inapplicable
- Equal Access outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- AccessLint outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 warnings, 0 cantTell, 0 inapplicable
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 0 failed, 0 potential, 0 passed, 0 cantTell, 0 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 0 errors, 0 warnings, 0 suggestions, 0 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 0
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 0 (0 ACT-verified, 0 inferred)
- Single-engine findings: 0; target disagreements: 0
- Related but distinct: 0; not comparable: 0

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

✅ No pages with accessibility errors detected!

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

✅ No horizontal overflow detected at 320px width on any scanned page!

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

✅ No semantic HTML/ARIA errors or warnings detected on any scanned page!

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

✅ No ALFA failed rules detected!

## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

✅ No axe failed rules detected!

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

✅ No recurring HTML patterns found across multiple pages. Each issue appears to be page-specific.

## 🧭 Pattern and Container Inventory

**0 unique patterns** across 0 page(s) and 0 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 0 pattern(s) with selectors, 0 mixed, 0 HTML-only, 0 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|

## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|

## Detailed Failure Information (ALFA)

## Detailed Failure Information (axe)


## Accessibility assessment coverage

**Automated accessibility findings are evidence, not proof of conformance.** Automated rules evaluate specific conditions and do not establish that a WCAG success criterion is met.

- Catalogue: `wcag-spine-2.2-2026-11-26`
- Conformance target: WCAG 2.2, Level AA
- Criteria with a mapped automated rule: 48 of 86
- Criteria where a rule produced a result: 0 of 86
- Criteria with no mapped automated rule: 38 of 86
- Criteria with a manual procedure: 39 of 86
- Criteria with a recorded human assessment: 0 in this report

No human assessment records are stored in the scan artifacts. The downloadable HTML report contains guided manual procedures and an assessment workspace that stores records in your browser or in a JSON file you export. Manual testing may also have been performed elsewhere and is not recorded here.

Limitations of this scan's automation:

- axe was not requested for this scan.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.
- Some requested pages were not scanned. Their criteria have no evidence in this report.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 0
- Correlated issues (2+ engines, same resolved target): 0
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 0
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 0
- Related but distinct findings: 0
- Target disagreements: 0
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 0

### Correlated findings

No two engines reported the same failure mechanism on the same resolved target in this scan.

### Single-engine findings

No finding was reported by only one engine.

### Target disagreements

No engine reported the same failure mechanism on different targets.

### Related but distinct

No target had two different failure mechanisms reported.


## 🕓 Changes since the previous comparable run

- Previous correlated issues: 44
- Current correlated issues: 0
- Persisting: 0
- Changed evidence (same page element, document changed): 0
- Newly observed: 0
- Not observed in this run: 44 (this is not the same as fixed)

### Not observed in this run

These findings were correlated previously and are absent now. Absence can come from a page change, an engine change, a mapping change or an execution-condition change; it does not by itself mean the problem was fixed.

- act:afw4f7 — https://laois.ie/ (`dom:v1:8f665ff779458f0bc23caf1a960c9a2d62434a556d7e542d6d283aad78a30dbb:/html[1]/body[1]/div[4]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`)
- act:afw4f7 — https://laois.ie/ (`dom:v1:8f665ff779458f0bc23caf1a960c9a2d62434a556d7e542d6d283aad78a30dbb:/html[1]/body[1]/div[4]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[7]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/p[1]/a[1]`)
- act:2779a5 — https://www.brighton-hove.gov.uk/ (`dom:v1:75527f909e1c0a6864fd7a4fabb6fa46e441923613c6e413fce6d1f6777866c6:/html[1]`)
- act:b5c3f8 — https://www.brighton-hove.gov.uk/ (`dom:v1:75527f909e1c0a6864fd7a4fabb6fa46e441923613c6e413fce6d1f6777866c6:/html[1]`)
- act:afw4f7 — https://www.clarecoco.ie/ (`dom:v1:16215ef8efeaecd16f4ec30193cd7c3415c613e6afbbd8262849cd251b8e0658:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]`)
- act:afw4f7 — https://www.clarecoco.ie/ (`dom:v1:16215ef8efeaecd16f4ec30193cd7c3415c613e6afbbd8262849cd251b8e0658:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/h2[1]`)
- act:afw4f7 — https://www.clarecoco.ie/ (`dom:v1:16215ef8efeaecd16f4ec30193cd7c3415c613e6afbbd8262849cd251b8e0658:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[2]/h2[1]`)
- act:afw4f7 — https://www.clarecoco.ie/ (`dom:v1:16215ef8efeaecd16f4ec30193cd7c3415c613e6afbbd8262849cd251b8e0658:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[3]/h2[1]`)
- act:afw4f7 — https://www.clarecoco.ie/ (`dom:v1:16215ef8efeaecd16f4ec30193cd7c3415c613e6afbbd8262849cd251b8e0658:/html[1]/body[1]/div[3]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]`)
- act:afw4f7 — https://www.clarecoco.ie/ (`dom:v1:16215ef8efeaecd16f4ec30193cd7c3415c613e6afbbd8262849cd251b8e0658:/html[1]/body[1]/div[3]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/h2[1]`)
- act:afw4f7 — https://www.clarecoco.ie/ (`dom:v1:16215ef8efeaecd16f4ec30193cd7c3415c613e6afbbd8262849cd251b8e0658:/html[1]/body[1]/div[3]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/h2[1]`)
- act:2ee8b8 — https://www.croydon.gov.uk/ (`dom:v1:f816147fc94caadf384c34a5abdcc5bfeb470954f39f803ef1dae34c9d4233d6:/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/button[1]`)
- act:2ee8b8 — https://www.croydon.gov.uk/ (`dom:v1:f816147fc94caadf384c34a5abdcc5bfeb470954f39f803ef1dae34c9d4233d6:/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/button[1]`)
- act:bc659a — https://www.dumfriesandgalloway.gov.uk/ (`dom:v1:cc59efad57fb07a3948b6c057b6912ff887d01d1ab4ae566d8f5b3c3dd2091ea:/html[1]/head[1]/meta[6]`)
- act:b5c3f8 — https://www.eastcambs.gov.uk/ (`dom:v1:82d3edd2b884067e419a2caab78b38d42a8785821b77aa10064a0044d23d3f0a:/html[1]`)
- act:2ee8b8 — https://www.galway.ie/en (`dom:v1:80ebe8ae6aff1205020ff1891614a6478acb05ce0988b57e4f197f60bfd07f30:/html[1]/body[1]/div[1]/header[1]/div[1]/div[2]/button[1]`)
- act:2ee8b8 — https://www.gedling.gov.uk/ (`dom:v1:11baca4288fd71597225a038b0881fb750a4603fe39f89c31856a4adfd1df4b0:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/button[1]`)
- act:afw4f7 — https://www.havant.gov.uk/ (`dom:v1:fc3f877e1ed09283e0578c8b0db7a8069ff9aae3e446d0c8902f6ade622b45e7:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/a[1]`)
- act:afw4f7 — https://www.havant.gov.uk/ (`dom:v1:fc3f877e1ed09283e0578c8b0db7a8069ff9aae3e446d0c8902f6ade622b45e7:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[10]/div[1]/button[1]`)
- act:2ee8b8 — https://www.knowsley.gov.uk/ (`dom:v1:43410044ddf2613859b4c8701efe8c15fc690e60a5f0153f179ee256e0ef9d39:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[7]/a[1]`)
- act:c487ae — https://www.knowsley.gov.uk/ (`dom:v1:43410044ddf2613859b4c8701efe8c15fc690e60a5f0153f179ee256e0ef9d39:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`)
- act:c487ae — https://www.knowsley.gov.uk/ (`dom:v1:43410044ddf2613859b4c8701efe8c15fc690e60a5f0153f179ee256e0ef9d39:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`)
- act:c487ae — https://www.knowsley.gov.uk/ (`dom:v1:43410044ddf2613859b4c8701efe8c15fc690e60a5f0153f179ee256e0ef9d39:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`)
- act:c487ae — https://www.knowsley.gov.uk/ (`dom:v1:43410044ddf2613859b4c8701efe8c15fc690e60a5f0153f179ee256e0ef9d39:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`)
- act:c487ae — https://www.knowsley.gov.uk/ (`dom:v1:43410044ddf2613859b4c8701efe8c15fc690e60a5f0153f179ee256e0ef9d39:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]`)
- act:b5c3f8 — https://www.lbbd.gov.uk/ (`dom:v1:82d3edd2b884067e419a2caab78b38d42a8785821b77aa10064a0044d23d3f0a:/html[1]`)
- act:bc659a — https://www.newport.gov.uk/ (`dom:v1:73d485ea42e7a705b403a5f978334ecf720707910eb6a43906c386a97d345c94:/html[1]/head[1]/meta[6]`)
- act:b5c3f8 — https://www.northtyneside.gov.uk/ (`dom:v1:96012301100806c10e7e3a10249f35efa947ce26f3777b88611f2aa0674cc1eb:/html[1]`)
- act:afw4f7 — https://www.northumberland.gov.uk/ (`dom:v1:ee4e063a4246593e00eeb56e98535787429c35c9042ec20978b85ac075ef2a3b:/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/article[1]/a[1]/div[2]/span[1]`)
- act:b5c3f8 — https://www.redcar-cleveland.gov.uk/ (`dom:v1:82d3edd2b884067e419a2caab78b38d42a8785821b77aa10064a0044d23d3f0a:/html[1]`)
- act:b5c3f8 — https://www.royalgreenwich.gov.uk/ (`dom:v1:261936e596357ade5163902e3ce54406050745b0b45d4bd767d7e50f31bdb975:/html[1]`)
- act:c487ae — https://www.southkesteven.gov.uk/ (`dom:v1:c38756ec828ed6835f6c7bb758dde42bd347fb07b270edbb856e60c358257ac0:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/ul[1]/li[1]/a[1]`)
- act:c487ae — https://www.southkesteven.gov.uk/ (`dom:v1:c38756ec828ed6835f6c7bb758dde42bd347fb07b270edbb856e60c358257ac0:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/ul[1]/li[2]/a[1]`)
- act:c487ae — https://www.southkesteven.gov.uk/ (`dom:v1:c38756ec828ed6835f6c7bb758dde42bd347fb07b270edbb856e60c358257ac0:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/ul[1]/li[3]/a[1]`)
- act:c487ae — https://www.southkesteven.gov.uk/ (`dom:v1:c38756ec828ed6835f6c7bb758dde42bd347fb07b270edbb856e60c358257ac0:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/ul[1]/li[4]/a[1]`)
- act:c487ae — https://www.southkesteven.gov.uk/ (`dom:v1:c38756ec828ed6835f6c7bb758dde42bd347fb07b270edbb856e60c358257ac0:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/ul[1]/li[5]/a[1]`)
- act:bc659a — https://www.tipperarycoco.ie/ (`dom:v1:c52fd07538405c4c9faae41697f32270ec0ccd713aced4411bb7a50ab40f655b:/html[1]/head[1]/meta[6]`)
- act:2ee8b8 — https://www.walthamforest.gov.uk/ (`dom:v1:422901eecab62b6f83ffaa951b562e038f5c18c0df5ca9de16d4bed9a0212916:/html[1]/body[1]/div[2]/div[1]/header[1]/div[1]/div[1]/div[2]/div[2]/button[2]`)
- act:2ee8b8 — https://www.westminster.gov.uk/ (`dom:v1:c39a1ffca464fc40911f7523034cfea55cf86cc509571ff12c31a2a4aa9572ea:/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/button[1]`)
- act:afw4f7 — https://www.wirral.gov.uk/ (`dom:v1:937296567e311d76e83caf1cb8304ad845cc2c7dfd896b70516fc492a7329697:/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/label[1]/span[3]`)
- act:afw4f7 — https://www.wirral.gov.uk/ (`dom:v1:937296567e311d76e83caf1cb8304ad845cc2c7dfd896b70516fc492a7329697:/html[1]/body[1]/div[2]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[3]/div[1]/div[1]`)
- act:afw4f7 — https://www.wirral.gov.uk/ (`dom:v1:937296567e311d76e83caf1cb8304ad845cc2c7dfd896b70516fc492a7329697:/html[1]/body[1]/div[2]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[3]/div[1]/div[1]/span[1]/a[1]`)
- act:b5c3f8 — https://www.woking.gov.uk/ (`dom:v1:82d3edd2b884067e419a2caab78b38d42a8785821b77aa10064a0044d23d3f0a:/html[1]`)
- act:2ee8b8 — https://www.wokingham.gov.uk/ (`dom:v1:9a5e8bc47de6949478136f5a3e4bec0771eb4ef54cd30353896036c755a71693:/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/button[1]`)
