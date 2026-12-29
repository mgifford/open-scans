# Software Bill of Materials (SBOM)

This document tracks primary software components used by `open-scans`, including version and license data, to support legal and security risk management.

## Scope and source of truth

- **Repository snapshot**: `85dba2a` (main before merging the performance stack)
- **NPM inventory source**: `package.json` + `package-lock.json` (direct dependencies)
- **Python tooling source**: `pyproject.toml`
- **Project license**: [AGPL-3.0](./LICENSE)

## Runtime and toolchain components

| Component | Version / Constraint | Purpose | License | Source |
|---|---|---|---|---|
| Node.js | `>=26` | JavaScript runtime for scanner and tests | Node.js license terms | `package.json` |
| Python | `>=3.11` | Tooling runtime for `.kittify/scripts` | PSF license terms | `pyproject.toml` |
| uv | current (installer-managed) | Python dependency management | Apache-2.0 / MIT | `README.md`, `pyproject.toml` |

## Direct npm dependencies

| Package | Requested | Resolved | License |
|---|---|---|---|
| `@accesslint/core` | `^0.21.0` | `0.21.0` | MIT |
| `@axe-core/playwright` | `^4.14.1` | `4.14.1` | MPL-2.0 |
| `@cucumber/cucumber` | `^13.3.0` | `13.3.0` | MIT |
| `@siteimprove/alfa-cli` | `^0.84.5` | `0.84.5` | MIT |
| `@siteimprove/alfa-formatter-earl` | `^0.84.5` | `0.84.5` | MIT |
| `@siteimprove/alfa-formatter-json` | `^0.84.5` | `0.84.5` | MIT |
| `accessibility-checker` | `^4.0.36` | `4.0.36` | Apache-2.0 |
| `lighthouse` | `13.9.1` (exact) | `13.9.1` | Apache-2.0 |
| `playwright` | `^1.66.1` | `1.66.1` | Apache-2.0 |
| `sa11y` | `5.2.2` | `5.2.2` | GPL-2.0-or-later |
| `semantica11y` | `^1.1.1` | `1.1.1` | MIT |
| `@playwright/test` | `^1.66.1` | `1.66.1` | Apache-2.0 |
| `jsonld` | `9.0.0` (dev-only) | `9.0.0` | BSD-3-Clause |
| `@guidepup/guidepup` | `0.41.1` (dev-only) | `0.41.1` | MIT |
| `@guidepup/playwright` | `0.22.0` (dev-only) | `0.22.0` | MIT |
| `@guidepup/setup` | `0.30.0` (dev-only) | `0.30.0` | MIT |
| `@guidepup/virtual-screen-reader` | `0.33.0` (exact) | `0.33.0` | MIT |

`@guidepup/virtual-screen-reader` runs in a scan only when a
[screen reader transcript](docs/SCREEN-READER-TRANSCRIPT.md) is requested. The other
`@guidepup/*` packages are used only by the
[screen reader pilot](docs/SCREEN-READER-PILOT.md), never by a scan.
Versions are exact because announcement wording can change between releases.

`jsonld` is a dev-only dependency used by the offline EARL export tests to
decode exported JSON-LD with an independent consumer. It is already present as
a transitive dependency of `@siteimprove/alfa-formatter-earl`; the direct
devDependency pins the validator version without changing runtime scanning.

### Shared site check

`.github/workflows/site-check.yml` runs the `site-check` action from
[`mgifford/tune-my-repos`](https://github.com/mgifford/tune-my-repos)
(AGPL-3.0-or-later), pinned to a commit SHA. It installs `axe-core` `4.14.1`
(MPL-2.0) and `playwright-core` `1.65.1` (Apache-2.0) in the CI job only, from its
own lockfile.

### AccessLint licence

AccessLint is **MIT-licensed**. On 2026-12-13 GitHub reported the recognised
licence for `AccessLint/accesslint` as MIT, and the resolved npm tarball for
`@accesslint/core@0.21.0` includes the MIT `LICENSE` file (Copyright (c) 2026
AccessLint).

`@accesslint/core` remains a supported Open Scans engine.

QualWeb is not a current dependency and is not selectable. Historical report
fields may still contain QualWeb data, which remains readable.

`lighthouse` is pinned exactly because its audit set, metric names and configuration
flags change between releases; performance evidence records its version with every
measurement.

## External runtime images

| Image | Tag | Purpose | License | Notes |
|---|---|---|---|---|
| `sitespeedio/sitespeed.io` | `43.0.0` (pinned) | Optional targeted Sitespeed/Browsertime deep investigation | MIT | Docker image pulled at run time; image ID recorded in the run report; output-only volume mount and resource limits |

## Python dependencies

| Package | Requested | Resolved | License |
|---|---|---|---|
| `spec-kitty-cli` | unpinned (`pyproject.toml`) | managed by `uv lock` when synced | Check upstream package metadata |

## Vendored data (not a code dependency)

| Component | Version / identity | Purpose | License / terms | Location |
|---|---|---|---|---|
| WCAG Spine catalogue snapshot | `wcag-spine-2.2-2026-11-26`, sha256 `0fa9693e…bbf`, 191,706 bytes | WCAG success criteria, ACT rule associations, ARRM tasks, Trusted Tester step labels and functional performance criteria used by the assessment coverage report | Derived from W3C WCAG, ACT Rules and ARRM; see upstream repository terms and `docs/ACCESSIBILITY-INSIGHTS-ATTRIBUTION.md` | `scanner/data/wcag-spine/master_spine.json` and `PROVENANCE.json` |

The snapshot is refreshed with `npm run build:assessment-catalogue` and verified with
`npm run check:assessment-catalogue`. It is content-hashed and versioned; the hash is
recorded in every generated coverage artifact.

The assessment coverage code adds **no npm dependencies**. It uses only Node built-ins
(`node:fs`, `node:crypto`) and browser APIs available in every supported browser
(`localStorage`, `Blob`, `URL.createObjectURL`, optional Clipboard API).

Microsoft Accessibility Insights for Web code is **not** included in this repository.
If it is adapted later, the MIT copyright and licence notice must be preserved and the
adaptation recorded in `docs/ACCESSIBILITY-INSIGHTS-ATTRIBUTION.md`.

## Version-control and update process

When dependencies change:

1. Update `package.json`, `package-lock.json`, and/or `pyproject.toml`.
2. Update this `SBOM.md` in the same commit or PR.
3. Note newly introduced licenses and verify compatibility with AGPL-3.0 distribution.
4. Re-run repository checks (`npm test`, `npm run lint`) and relevant CI workflows.

For stronger supply-chain traceability, future automation can generate CycloneDX/SPDX artifacts in CI and attach them to releases.
