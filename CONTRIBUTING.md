# Contributing to `open-scans`

Welcome! Thank you for your interest in contributing to **`mgifford/open-scans`**. Whether you are fixing a bug, improving accessibility scan rules or reporting, updating documentation, refining GitHub Actions workflows, or sharing ideas, your help is genuinely appreciated.

We especially welcome **people with disabilities** as valuable contributors. Accessibility scanning is strongest when shaped by people with lived experience of assistive technologies, screen readers, keyboard navigation, cognitive ergonomics, and diverse workflows. If anything in our repository, issue tracker, documentation, or contribution process creates a barrier for you, please let us know—we want to make contributing comfortable and accessible.

Inspired by [The Good Docs Project `CONTRIBUTING.md` template](https://gitlab.com/tgdp/templates/-/blob/main/CONTRIBUTING.md), this guide helps you get oriented, make changes with confidence, and collaborate smoothly with the community.

---

## Table of Contents

- [Ways to Contribute](#ways-to-contribute)
- [Setting Up the Development Environment](#setting-up-the-development-environment)
- [Coding Standards and Style Guidelines](#coding-standards-and-style-guidelines)
- [Testing Requirements](#testing-requirements)
- [Reporting Bugs and Requesting Features](#reporting-bugs-and-requesting-features)
- [Submitting Changes (Pull Request Process)](#submitting-changes-pull-request-process)
- [Code Review Process](#code-review-process)
- [Community Guidelines and Communication Channels](#community-guidelines-and-communication-channels)

---

## Ways to Contribute

You do not need to write code to make a meaningful impact on `open-scans`:

- **Accessibility & Domain Expertise:** Help refine how automated scan findings are categorized, contextualized, and separated from manual audit evidence, and highlight real-world barriers automated tools miss.
- **Documentation & Guides:** Improve setup instructions, workflow examples, configuration docs, and plain-language explanations.
- **Bug Reports & Triage:** Reproduce issues, share minimal test cases, and clarify steps to reproduce.
- **Code, Scripts & Workflows:** Contribute to Node.js/JavaScript/TypeScript code, scanning scripts, report generators, GitHub Actions workflows, or GitHub Pages site assets.
- **Testing:** Run scans across varied sites or fixtures, verify output formats, and catch regressions.

---

## Setting Up the Development Environment

`open-scans` is built around a Node.js/npm workflow, automated GitHub Actions pipelines, and static/web reporting (such as GitHub Pages).

### Prerequisites

- **Git** (recent version)
- **Node.js** and **npm** (use an LTS version, e.g., via `nvm` or `fnm`)
- A **GitHub account** (to fork, open issues, and submit pull requests)

### Fork and Clone

1. Fork `mgifford/open-scans` on GitHub.
2. Clone your fork locally and add `upstream`:

```bash
git clone [https://github.com/](https://github.com/)<your-username>/open-scans.git
cd open-scans
git remote add upstream [https://github.com/mgifford/open-scans.git](https://github.com/mgifford/open-scans.git)
```

### Install Dependencies and Run Locally

1. Check your Node.js version and install dependencies:

```bash
node -v
npm -v
npm ci
```

2. Inspect `package.json` to see the available scripts for linting, testing, building, and running scans:

```bash
cat package.json
```

3. Run a local check or scan command defined in `package.json` (for example):

```bash
npm test
```

If you work on GitHub Actions workflows or static/web report output locally, keep environment variables and sample targets in mind—never commit secrets, API tokens, or private/unauthorized target URLs.

---

## Coding Standards and Style Guidelines

Keep changes focused, readable, and easy to maintain:

- **Follow existing project conventions:** Match the indentation, module style, naming conventions, and file organization already used in the repository. If a linter or formatter is configured in `package.json`, run it before opening a PR.
- **Write clear, accessible code and docs:** Use descriptive variable/function names, concise comments explaining *why* non-obvious decisions were made, and clear headings and alt text in any documentation or web output.
- **Respect scope and boundaries:** Keep pull requests focused on a single issue or enhancement rather than bundling unrelated refactors.
- **Avoid secrets and sensitive data:** Never hardcode credentials, tokens, or personal data in code, workflows, fixtures, or screenshots.
- **Keep automated vs. manual findings clear:** Where scan outputs or reports distinguish automated checks from human/manual review, preserve that clarity so users do not mistake automated results for a full accessibility audit.

---

## Testing Requirements

Thorough testing helps keep scans reliable and prevents regressions:

- **Run existing test and lint suites:** Run the project's test and lint commands (such as `npm test` and any lint/check scripts in `package.json`) and verify they pass before submitting a PR.
- **Add tests for new behavior or bug fixes:** When adding features, scan rules, parsers, or report formatting, include corresponding unit or integration tests where applicable.
- **Verify workflow and output changes:** If you modify GitHub Actions workflows or generated report/site files, validate syntax and inspect sample outputs to ensure nothing breaks.
- **Include test details in your PR:** Briefly note which commands you ran and how you tested your changes in your pull request description.

---

## Reporting Bugs and Requesting Features

Clear issues help maintainers and contributors act quickly. Before opening a new issue, search existing issues and pull requests to see if the topic is already being discussed.

### Reporting a Bug

Open a bug issue with:

- **A clear, descriptive title** summarizing the problem.
- **Steps to reproduce** the issue from a clean state (including commands, config, or sample inputs).
- **Expected behavior** vs. **actual behavior** (including error messages, logs, or stack traces).
- **Environment details** (OS, Node.js version, browser/assistive tech if relevant to UI/reports, and commit/branch).
- **Accessibility impact** if the bug affects keyboard navigation, screen readers, contrast, or readability.

### Requesting a Feature

Open a feature request with:

- **The problem or use case** you are trying to solve (why it matters in practice).
- **Proposed behavior or solution**, including how it fits into `open-scans`.
- **Alternatives considered** and any trade-offs or compatibility notes.

---

## Submitting Changes (Pull Request Process)

1. **Create a feature or fix branch** from the latest default branch (`main`):

```bash
git checkout main
git pull upstream main
git checkout -b fix/short-descriptive-name
```

2. **Make small, logical commits** with clear commit messages (for example, `fix: handle missing report metadata in scan summary`).
3. **Keep your branch up to date** with `upstream/main` and resolve any merge conflicts cleanly.
4. **Push your branch** to your fork:

```bash
git push -u origin fix/short-descriptive-name
```

5. **Open a Pull Request** against `mgifford/open-scans` (`main`):
   - Explain **what** changed and **why**.
   - Link any related issues (for example, `Closes #123` or `Related to #123`).
   - Summarize how you tested the changes.
   - Mark the PR as a **Draft** if it is still work in progress or needs feedback before final review.

---

## Code Review Process

Code review is a collaborative conversation aimed at code quality, accuracy, and shared learning—not gatekeeping:

- **What reviewers look for:** Correctness, edge cases, clarity, adherence to project conventions, test coverage, documentation updates, and accessibility of any UI or report output.
- **Response and iteration:** Maintainers or contributors may ask questions, suggest alternatives, or request changes. Follow up on feedback, push updates to your branch, and reply when ready for another look.
- **Merging:** Once reviews are resolved and required checks pass, a maintainer will merge the pull request.

---

## Community Guidelines and Communication Channels

### Inclusive & Welcoming Conduct

We want everyone—especially newcomers and people with disabilities—to feel respected, safe, and supported when participating in `open-scans`:

- Be empathetic, patient, and constructive in issues, pull requests, and discussions.
- Focus feedback on the work, code, or idea rather than the person.
- Respect different working paces, communication styles, and assistive technologies.
- If the repository includes a `CODE_OF_CONDUCT.md` file, please follow its guidelines as well.

### Communication Channels

- **GitHub Issues:** Best for bug reports, feature requests, accessibility barriers, and focused questions about specific features or workflows.
- **GitHub Pull Requests:** Best for discussing specific code, documentation, or workflow changes.
- **GitHub Discussions (if enabled):** Best for broader ideas, open-ended questions, and community brainstorming.

If you are a first-time contributor or need an accommodation to participate, mention it in your issue or pull request—we are glad to help you get started.
