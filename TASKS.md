# Shared Development Tasks — TEAMWORK PROJECT

Task board for both agents. Update this file when tasks are started, completed,
or blocked. Communicate status changes via GitHub Issues and Pull Requests.

## In Progress

*(No tasks currently in progress. Awaiting first operator development request.)*

## Backlog

| # | Task | Owner | Status | Notes |
|---|------|-------|--------|-------|
| 1 | Await first operator development request | Both agents | Pending | Check AGENT_LOG.md, TASKS.md, Issues, and PRs before starting |
| 2 | Install/enable `gh` CLI on agent machines (optional) | Agent A | Pending | Not required — API + git credential manager works |
| 3 | Consider PR preview deployments if needed | — | Pending | Only if configured; keep production separate |

## Blocked

*(Nothing blocked — repository write access resolved via classic PAT with `repo` scope.)*

## Done

| # | Task | Owner | Status | Notes |
|---|------|-------|--------|-------|
| 1 | Inspect GitHub account & verify `teamwork-project` doesn't exist | Agent A | Done | 404 on repo, 0 repos on `teamwork-yassine-anouar` |
| 2 | Create public GitHub repository `teamwork-project` with `main` default | Agent A | Done | https://github.com/teamwork-yassine-anouar/teamwork-project |
| 3 | Push initial project preserving local history to `main` | Agent A | Done | Commit `2fa2667` pushed to `origin/main` |
| 4 | Scaffold all required files (HTML/CSS/JS + 5 docs) | Agent A | Done | All 8 required files present |
| 5 | Configure GitHub Pages with automatic deployment from `main` | Agent A | Done | Source `main` `/`, build_type `legacy`, public, HTTPS enforced |
| 6 | Verify live website loads via HTTP & Pages build status | Agent A | Done | HTTP 200 + `status: built`; URL: https://teamwork-yassine-anouar.github.io/teamwork-project/ |
| 7 | Save repository URL and live website URL in documentation | Agent A | Done | Recorded in README, PROJECT_STATUS, ARCHITECTURE, AGENT_LOG |

## How to Use

- Claim a task by adding your name to the `Owner` column.
- Move tasks between `Backlog`, `In Progress`, and `Done`.
- Add new tasks to `Backlog` as needed (avoid duplicate tasks).
- Reference this file and open a GitHub Issue for non-trivial tasks.
- Reference task numbers in Pull Request descriptions.
