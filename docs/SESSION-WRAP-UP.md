# Session wrap-up

A session ends well when the repository is clean, the evidence is recorded, and
the next session can start without re-deriving context. This protocol is
tool-agnostic on purpose: it lives in the repository, so DeepSeek Harness,
Claude, Copilot, Codex and any future agent all follow the same steps.

Wrap-up is **on demand**. Do not schedule an LLM to check the repository every
week; routine remote checks belong in deterministic scripts and GitHub Actions.

## When to wrap up

Trigger a wrap-up when any of these is true:

- the user says "wrap up", "wrap-up", or "stop for today";
- the session is close to its context limit;
- a meaningful unit of work is finished and the next step is a new session's job.

There is no scheduled or weekly LLM checker. Work that has been pushed is
handled by GitHub Actions:

- `.github/workflows/unit-tests.yml` runs lint and the unit suite for every
  pushed branch (and for pull requests from forks).
- `.github/workflows/draft-pr.yml` opens a draft pull request when a non-main
  branch is pushed and has no open pull request. It leaves existing pull
  requests untouched, never pushes to `main`, and never merges.
- GitHub may hold `pull_request` workflows for a PR opened with `GITHUB_TOKEN`
  as `action_required` (or not run them). `unit-tests.yml` still covers the
  commit through the push trigger; checks that listen only to `pull_request`
  (for example `bdd-acceptance-tests` and `site-check`) run after maintainer
  approval, on the next push to the branch, or on manual dispatch.

## Cheap local preflight

Before starting a wrap-up session, run the deterministic, network-free gate:

```bash
npm run wrap-up:preflight
npm run wrap-up:preflight -- --json
```

It is silent and exits 0 when there is nothing local to wrap up. It exits 1 and
prints only the reasons when local work remains: uncommitted files, stashes,
commits not pushed to the branch's upstream, or commits on a branch with no
upstream whose content is not yet in `origin/main`. A pushed branch (even with
an open PR) and a squash-merged branch whose upstream was deleted stay silent.

A wrapper can use the exit code to start or notify an agent only when there is
real local work:

```bash
npm run --silent wrap-up:preflight || <start your on-demand agent>
```

The preflight does not replace an explicit wrap-up request; it only avoids an
LLM session when there is nothing to do.

## The protocol

0. **Decide whether there is anything to wrap up.** Run `npm run wrap-up` and
   read the state before doing anything else. If the tree is clean, the branch
   has no local work left, and there are no stashes or open workstream pull
   requests, say "nothing to wrap up", report the branch and checkpoint, and
   stop. Do not run the full suite against an empty diff, write a handoff
   entry, or create an empty commit or PR for work that did not happen. A no-op
   checkpoint verifies nothing; report that rather than implying that checks
   passed.
1. **Stop and assess.** Fetch first, then run:
   ```bash
   git fetch --prune
   npm run wrap-up          # human-readable state + checklist + handoff skeleton
   npm run wrap-up -- --json
   ```
   Ahead/behind is only true for the moment you fetched: the scheduled scan
   workflow commits checkpoint artifacts to `main` on its own. The handoff's
   checkpoint names the last handoff-relevant merge, not the current head. A
   branch can show commits ahead of `main` after its PR was squash-merged;
   `npm run wrap-up:preflight` treats matching file content as already merged.
2. **Know the test state.** Run `npm run lint` and the tests relevant to the
   change. Do not leave a red tree without saying exactly what is red and why.
   GitHub also runs lint and tests for every pushed branch.
3. **Commit in small, meaningful commits.** Each commit should say what changed
   and why. Do not commit secrets, `node_modules`, or generated output that the
   repository does not track.
4. **Push and open or update a pull request.** Push the branch. Never force-push
   `main` or push to `main` from a wrap-up. `draft-pr.yml` opens a draft PR if
   the branch has none; if a PR exists, update its description and push the
   remaining work. Never auto-merge; a human reviews.
5. **Record the handoff.** Update [`AI-SESSION-HANDOFF.md`](AI-SESSION-HANDOFF.md)
   with:
   - the checkpoint commit;
   - what changed;
   - what is verified (commands and results actually observed);
   - what is unverified or known to be broken;
   - the next safe step.
6. **Record durable history when warranted.** Add to
   [`AI-USAGE-HISTORY.md`](AI-USAGE-HISTORY.md) only for substantive
   AI-assisted milestones — not per session. Keep `README.md` concise.
7. **Leave the tree clean.** `git status` must be empty, or every remaining file
   must be explained in the handoff.
8. **Report accurately.** Branch, commits, PR link, tests run and results,
   anything not verified.

## Handoff template

```markdown
**Last updated:** YYYY-MM-DD
**Checkpoint:** <commit>

### What changed
- …

### Verified
- `<command>` — result

### Unverified or known gaps
- …

### Next safe step
- …
```

## Using this across tools

| Tool | How the wrap-up is triggered | What it should do |
|---|---|---|
| DeepSeek Harness | An on-demand "wrap up" / "wrap-up" request, or a wrapper around `npm run wrap-up:preflight` that starts the agent only when local work exists | Run `npm run wrap-up`, follow this file, commit/push, open or update a PR. Do not add a scheduled checker. |
| Claude Code / Desktop | A user request or an explicit shell alias | Same steps; Claude can run the script directly |
| GitHub Copilot / Codex | A user request; `AGENTS.md` already asks them to read the handoff | Same steps |
| GitHub Actions | Push to a non-main branch | Run lint/tests and open a draft PR when none exists; never merge |

Two rules keep the workflow portable and cheap:

- **Put the instructions in the repository.** `AGENTS.md` is read by most agents,
  so a short section pointing here is more durable than any vendor-specific
  configuration.
- **Keep triggers on demand or event-driven.** A user request starts the LLM
  wrap-up; a push or pull request starts deterministic GitHub checks. Do not
  schedule an LLM for routine repository checks.

## What update should look like

A good wrap-up session leaves:

- a clean working tree and a pushed branch;
- a draft or ready PR with a description of what changed, what was preserved,
  tests run, what is unverified, and an AI disclosure;
- a handoff entry that the next session can trust without re-reading the diff;
- a one-line no-op report when there was already nothing to wrap up, instead of
  manufactured work;
- no invented test results and no claims stronger than the evidence.

A wrap-up is a checkpoint, not a summary of everything the session did.

## Safety

- Never auto-merge; a human reviews.
- Never force-push `main` or a shared branch, and never push to `main` from a
  wrap-up: the scan workflow also commits checkpoint artifacts there.
- Do not commit secrets, credentials, or runtime artifacts.
- If tests fail, say so and stop rather than committing a broken tree.
- If work is half-finished, commit it on a branch with a `WIP:` prefix and say
  exactly what remains.
- Do not add a scheduled or recurring LLM wrap-up checker.
