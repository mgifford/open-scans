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
| `@accesslint/core` | `^0.17.0` | `0.17.0` | MIT |
| `@axe-core/playwright` | `^4.14.0` | `4.14.0` | MPL-2.0 |
| `@cucumber/cucumber` | `^13.3.0` | `13.3.0` | MIT |
| `@siteimprove/alfa-cli` | `^0.84.2` | `0.84.2` | MIT |
| `@siteimprove/alfa-formatter-earl` | `^0.84.2` | `0.84.2` | MIT |
| `@siteimprove/alfa-formatter-json` | `^0.84.2` | `0.84.2` | MIT |
| `accessibility-checker` | `^4.0.30` | `4.0.30` | Apache-2.0 |
| `lighthouse` | `13.6.0` (exact) | `13.6.0` | Apache-2.0 |
| `playwright` | `^1.64.1` | `1.64.1` | Apache-2.0 |
| `sa11y` | `5.1.0` | `5.1.0` | GPL-2.0-or-later |
| `semantica11y` | `^1.0.1` | `1.0.1` | MIT |
| `@playwright/test` | `^1.64.1` | `1.64.1` | Apache-2.0 |

### AccessLint licence

The AccessLint maintainer confirmed on 2026-12-12 that the project remains
**MIT-licensed**. The published npm tarball already contains the MIT LICENSE:
both `@accesslint/core@0.17.0` (the resolved Open Scans dependency) and
`0.21.0` include a `LICENSE` file (Copyright (c) 2026 AccessLint). The upstream
GitHub repository still has no LICENSE file at the time of writing; the
maintainer has said one will be added. Until then, the npm tarball is the
durable licence evidence for this dependency.

`@accesslint/core` remains a supported Open Scans engine. Re-check the
repository after the LICENSE file is added and update this note when present.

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
