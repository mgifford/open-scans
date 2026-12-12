# AccessLint licensing review

**Date:** 2026-12-12
**Status:** AccessLint is retired for new/default scans; the engine code and npm
dependency remain temporarily so existing reports stay readable. The GitHub App
PR check must be uninstalled in repository settings.

## Why

Open Scans describes its engines accurately, including their licences. AccessLint
does not currently meet the "open source" description:

| Check | Result on 2026-12-12 |
| --- | --- |
| `https://github.com/AccessLint/accesslint` | 200, public repository |
| LICENSE file in that repository | none detected |
| GitHub licence API (`/repos/AccessLint/accesslint/license`) | 404 |
| `https://github.com/marketplace/actions/accesslint` | 404 (broken) |
| npm `@accesslint/core@0.17.0` metadata | `"license": "MIT"` |
| `https://www.accesslint.com/` | 200 |
| `https://github.com/mgifford/open-scans` | 200 (this link is not broken) |

A licence field in published npm metadata is not the same as a LICENSE file in
the source repository, and it does not by itself establish OSI open-source
status. Until the upstream project clarifies the grant, Open Scans should not
call AccessLint open source or rely on it for new work.

This is a licensing and accuracy note, not a claim that the project is
malicious. It may simply be an incomplete repository.

## What changed now

- AccessLint is no longer run by the **default** engine set or by `ALL`.
- It is removed from the Scan Request and Scheduled Scan issue templates.
- Existing timed issues that explicitly froze `accesslint` still run it, so
  their evidence and history do not change silently.
- README and SBOM label it as legacy/unresolved rather than open source.

## Remove the PR check

The `AccessLint` check on pull requests comes from the installed **AccessLint
GitHub App**, not from a workflow in this repository. It cannot be removed by a
code change.

1. Repository **Settings → GitHub Apps → AccessLint → Configure → Uninstall**.
2. Re-check **Settings → Rules → Rulesets / Branches** for any required
   `AccessLint` status. As of 2026-12-12 the `main` branch protection has no
   required status checks, so uninstalling is sufficient.
3. If the App is needed by another repository, configure it for that repository
   only.

## Full engine removal (follow-up)

Removing the engine entirely is larger than removing the check:

- `scanner/run-scan.mjs` (execution, result fields, report tables, timings).
- `@accesslint/core` in `package.json` / `package-lock.json` and `SBOM.md`.
- `scanner/parse-issue.mjs`, schemas and issue templates.
- ACT registry/mappings and engine profiles that mention AccessLint rules.
- Report, trend, comparison and historical-render tests.
- Existing report JSON/HTML must remain readable after the engine code is gone.

The default/`ALL` retirement and template removal are safe now. The dependency
removal needs its own PR with report-fixture checks and a decision about old
reports that contain AccessLint findings.

## Related links

- [AccessLint repository](https://github.com/AccessLint/accesslint)
- [AccessLint website](https://www.accesslint.com/)
- [SBOM](https://github.com/mgifford/open-scans/blob/main/SBOM.md)
