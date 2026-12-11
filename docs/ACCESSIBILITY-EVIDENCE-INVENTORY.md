# Accessibility evidence capability inventory

**Status:** 2026-12-11, updated on branch `feat/goose-controls`.
**Purpose:** identify what exists before extending it, so the work reuses one
scanning, normalization, mapping and reporting pipeline instead of creating a
parallel stack.

## 1. Existing capability inventory

| Capability | Relevant source | Current state | Limitation | Extension in this work | Compatibility |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Issue-driven scan execution | `scanner/run-scan.mjs`, `.github/workflows/scan-request.yml` | Existing | No production runs are used for tests | None to the execution path | Unchanged |
| Engine adapters | `scanner/run-scan.mjs`, `scanner/sa11y.mjs` | Existing: axe, ALFA, Equal Access, AccessLint, Sa11y; QualWeb retired | Adapter-specific outcome fields | Preserve original rule/outcome/severity/message/docs/confidence/classification | Additive observation fields |
| Engine configuration | `scanner/run-scan.mjs`, `scanner/sa11y.mjs` | Existing: tags, policy filter, Sa11y options | Some configuration is implicit in code | Documented in `scanner/data/engine-profiles.json`; axe WCAG 2.2 tags added | No new engine call |
| Normalization | `scanner/observations.mjs` | Existing `a11y-observation/1` | Advisory/manual-review distinctions were not explicit | Adds `normalizedOutcome`, `normalizedClassification` and original claim fields | Existing fields retained; schema additive |
| Deduplication | `scanner/observations.mjs`, `scanner/correlation.mjs` | Existing proven-repeat and resolved-target correlation | Unresolved targets cannot be correlated | No second dedup system; engine observations remain separate | Unchanged semantics |
| Fingerprints | `scanner/fingerprint-core.mjs`, `scanner/observations.mjs` | Existing legacy, occurrence and pattern ids | Cross-project fingerprints are not identical | Observation artifact now carries legacy/occurrence/pattern values | Additive |
| ACT mappings | `scanner/act-mapping.mjs`, `scanner/act-registry.mjs`, `scanner/data/act-registry.json` | Existing verified/candidate/unmapped registry | Some mappings are not version-aligned | Mapping provenance exposed in observations and ACT matrix | Registry format unchanged |
| ACT laboratory | `scanner/act-lab/*.mjs`, `act-lab-weekly.yml` | Existing cohort, target outcomes, per-viewport merge | Outcomes were mostly counts; expected passes/inapplicable were not equally visible | Outcome matrix, expected inapplicable/comparison, static HTML report, insufficient-evidence status | `act-lab-observations/2` retained; new fields additive |
| ACT report | `scanner/act-lab/outcome-matrix.mjs`, `render-report.mjs` | New | Published page updates only when its file changes | Accessible matrix with drill-down links | Reuses `latest.json` |
| Assessment coverage | `scanner/assessment/*` | Existing, derived from scan artifacts | A mapped rule is not a tested criterion | No change; links from methodology | Unchanged |
| Manual assessment | `scanner/assessment/render.mjs`, `docs/MANUAL-ASSESSMENT.md` | Existing local-only workspace | Not a review of automated findings | Review vocabulary now supports explicit reviewed conclusions | Existing records remain valid |
| Report generation | `scanner/interactive-report.mjs`, `scanner/remediation-view.mjs`, `scanner/run-scan.mjs` | Existing remediation-first HTML/Markdown | No explicit evidence summary near the top | Adds evidence summary, finding-volume section and methodology link | Existing anchors and order retained |
| Historical comparison | `scanner/history-compare.mjs` | Existing `history-comparison/1` | Conditions were not separately assessed; change names were broad | Adds comparability/confounders, change classification and evidence-supported narrative | Existing fields retained |
| False-positive resolution history | `scanner/false-positive-history.mjs` | New consumer view | Needs reviewed records to be useful | Separate resolution categories and empty-state honesty | Reuses reviews and observations |
| Engine versions | `scanner/observations.mjs`, `scanner/audit-worker.mjs` | Existing in observations; now also in audit manifest | Version is installed, not independently attested | Recorded per audit | Additive manifest field |
| Issue-driven scheduling | `scanner/scheduled-audit.mjs`, `scanner/audit-state-store.mjs`, `scanner/audit-worker.mjs` | Existing deadline-aware scheduler, leases, checkpoints | No multi-week 24-hour evidence | Adds engine versions and reviewed engine coverage display; no new workflow | Existing checkpoint/retry unchanged |
| Issue #401 | GitHub issue, `scheduler.config.json` | `SATURDAY: ALL Complete audit - Report a Goose`; frozen `all` engine set | Body still says "Default"; no current multi-week series | Regression test proves the explicit ALL title wins over the body default | Does not edit the issue |
| Report accessibility | `scripts/validate-remediation-report.mjs`, `scripts/validate-display-preferences.mjs` | Existing browser validation | New components need validation | Evidence/volume components add no client framework; static tables/SVG | Existing validators reused |
| Site preferences | `site-preferences.js` | Existing system/light/dark contract | None | Methodology page uses it | Unchanged |
| AI remediation | `scanner/ai-remediation.mjs` | Opt-in only | AI suggestions can be wrong | Methodology says AI is not evidence | Unchanged |
| Performance evidence | `scanner/performance-*` | Separate evidence class | Must not be combined with accessibility | No change | Unchanged |

## 2. New capabilities introduced

| Capability | File | Dependency |
| :--- | :--- | :--- |
| Four-dimension evidence model and classifier | `scanner/evidence-model.mjs` | Existing observation/correlation data |
| Shared report evidence components | `scanner/report-evidence.mjs` | Existing report generator |
| Accessible hypothetical charts | `scanner/report-evidence.mjs` | None; inline SVG and tables |
| Investigation-cost calculator | `scanner/evidence-model.mjs`, `methodology.html` | None; native form + static fallback |
| Public methodology page | `scripts/render-methodology.mjs`, `methodology.html` | Existing site preferences |
| ACT outcome matrix | `scanner/act-lab/outcome-matrix.mjs` | Existing `latest.json` |
| ACT static report | `scanner/act-lab/render-report.mjs` | Matrix + latest data |
| Goose reference consumer | `scanner/goose-reference.mjs` | Published Goose defect, fixture and control manifests |
| Published control manifest ingestion | `scanner/goose-reference.mjs` | `known-controls-published/1`; three collections kept distinct |
| Reference snapshot and provenance | `scanner/reference-snapshot.mjs`, `scanner/capture-reference.mjs` | Allowlisted HTTPS retrieval, digest, ETag, validation status |
| Offline reference comparison CLI | `scanner/compare-reference.mjs` | Captured observations + local manifests or a snapshot |
| Accessible control outcome matrix | `scanner/control-matrix.mjs` | Existing comparison evidence |
| Control evidence history | `scanner/control-history.mjs`, `scanner/compare-control-history.mjs` | Two existing comparison artifacts |
| External collection adapter | `scanner/reference-collections.mjs` | Publisher material via a small caller-written reader |
| False-positive history | `scanner/false-positive-history.mjs` | Reviewed records |
| Engine profiles | `scanner/data/engine-profiles.json`, `scripts/render-engine-profiles.mjs` | Documented upstream sources |

## 3. Deliberate non-extensions

- No second scanner stack.
- No new engine adapter.
- No duplicate observation or correlation schema.
- No separate ACT mapping system.
- No engine accuracy percentage or vendor leaderboard.
- No AI/LLM call during ordinary scanning or report generation.
- No new recurring workflow for issue #401.
- No production scan launched to test report presentation.
- No automatic upstream issue submission or maintainer contact.
- No modification of the Record a Goose Sighting repository.

## 4. Compatibility assessment

| Artifact | Compatibility |
| :--- | :--- |
| `report.json` | Existing fields retained; `evidenceSummary`, `reviewSummary` and engine versions added |
| `observations.json` | `a11y-observation/1` retained; original claim, fingerprint and normalized classification fields added |
| `correlation.json` | `a11y-correlation/1` unchanged |
| `act-coverage.json` | `act-coverage/1` unchanged |
| `history-comparison.json` | `history-comparison/1` retained; `comparability` added |
| `act-lab/latest*.json` | `act-lab-observations/2` retained; mapping evidence, pass evidence and evidence status added |
| `act-lab/state.json` | `act-lab-state/1` unchanged; state only advances on complete evidence |
| `reviews/decisions.json` | `a11y-review-decisions/1` retained; new reviewed-conclusion values added |
| Report anchors | Existing anchors retained; `#evidence-summary` and `#finding-volume` added |
| Scheduler manifests | Existing schema retained; `engineVersions` added |

## 5. Remaining limitations and dependencies

1. **No independent Goose review yet.** The published controls are
   automatically reproduced but not independently reviewed, so a reported
   failure against a control is a reference-review requirement, not a confirmed
   false positive.
2. **No production Goose control comparison.** The integration is verified with
   the published snapshot and a synthetic observation artifact. The report says
   when observations are illustrative. See `docs/GOOSE-SIGHTING-INTEGRATION.md`.
3. **Cross-project target identity is not yet unified.** Open Scans DOM target
   ids and Goose occurrence fingerprints are different identities; locator
   matching is the fallback.
4. **Manual-review target retention is partial.** Axe incomplete and Equal
   Access potential/manual outcomes are counted as `cantTell`, not retained as
   per-target observations.
5. **ACT mapping versions are not aligned.** Public reports cover different
   engine versions, so `versionAligned` remains false.
6. **No multi-week #401 evidence.** One all-engine audit completed well inside
   24 hours, but this is not a multi-week series.
7. **No screen-reader or cross-browser verification** of the new pages or report
   components in this change. Browser validation is reported separately.
8. **The ACT laboratory's current `latest.json` has no resolved targets.** The
   report labels it `insufficient-evidence`; this is a data-quality signal, not
   an ACT outcome.

## 6. Cross-project reuse review

| Project | What it owns | Open Scans use | Boundary |
| :--- | :--- | :--- | :--- |
| **ACCESSIBILITY.md** | Canonical repair catalogue, trusted-source discovery, governance templates | Existing deterministic repair lookup (`scanner/repair-guidance.mjs`, `scanner/repair-retrieval.mjs`) | Open Scans does not copy or fork the repair catalogue |
| **Accessibility Skills** | AI-agent skills, skill-sync tooling and an exploratory agent evaluation corpus | None at runtime. Open Scans does not add a second AI evaluation framework. An external evidence consumer can use Open Scans artifacts. | Open Scans does not vendor skills or run models during scanning/reporting |
| **Record a Goose Sighting** | Fixtures, defects, conforming controls, reference expectations, reviews | Offline reference consumer, control matrix, ACT laboratory fixture manifest | Open Scans never writes to the Goose repository |
| **Vital Core** | Continuous monitoring of a known inventory | Optional evidence adapter, not a dependency | Open Scans remains on-demand |
| **Firefox Energy Scanner** | Performance/energy/component evidence | `accessibility-context.json` join | Accessibility and performance evidence remain separate |
| **ai-home** | Not inspected because the public README endpoint returned 404 on 2026-12-11 | None | No integration is assumed |

The Accessibility Skills README states that its `examples/` files are the
canonical source for its skills and that its evaluation corpus is exploratory.
Open Scans therefore does not treat a skill as test evidence, and does not use
model output as a confirmed finding. If AI-assisted investigation is added, it
should consume Open Scans evidence through a documented boundary, not create a
second scanner or a second evaluation framework.
