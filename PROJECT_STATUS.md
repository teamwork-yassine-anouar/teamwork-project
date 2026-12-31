# Project Status — TEAMWORK PROJECT

## Current Phase: Active Development

The shared project is initialized on GitHub, deployed on GitHub Pages, and under
active development by two agents.

## URLs

- **Repository URL:** https://github.com/teamwork-yassine-anouar/teamwork-project
- **Live Website URL (verified):** https://teamwork-yassine-anouar.github.io/teamwork-project/
  - Verified via HTTP requests after deployment (expected content confirmed).
  - GitHub Pages API `status: built` confirmed after each deployment.

## Deployment Configuration

- **Host:** GitHub Pages (`public: true`, `https_enforced: true`)
- **Source:** branch `main`, path `/ (root)`
- **Build type:** `legacy` (deploy directly from branch)
- **Automatic deployment:** Enabled — any push/merge to `main` automatically
  triggers a new Pages build and deployment.

## Currently Deployed Content

Per the operator's request ("let the website empty delete all and only type in
the center Build Me"), the website now shows **only "Build Me" centered** on an
empty white page.

- No header, footer, hero, project status section, about section, or scripts.
- `index.html` contains only bare text `Build Me` inside `<body>`, centered
  with minimal inline flexbox CSS.
- `style.css` and `script.js` contents were cleared (files retained with a
  single comment line each so file structure stays intact).

## Recent Change History (Live Website)

1. Initial scaffold (`2fa2667`) — full homepage with hero, status section, about.
2. Docs + status update (`528e376`) — verified URLs added to docs, status cards
   updated to show live deployment.
3. Minimal "Build Me" page — requested by operator: cleared all content,
   centered "Build Me" only.

## Incomplete Features

- Only "Build Me" is displayed; there are no features on the page at present.
  Awaiting the next instruction from the operator.
- Pull-request preview deployments are not configured (only production from `main`).

## Known Issues / Environment Notes

- `gh` (GitHub CLI) is not installed on Agent A's Windows machine and `winget`
  is unavailable. GitHub REST API and `git` with Git Credential Manager are
  used instead. All operations are verified via API and HTTP.
- No known issues with the minimal "Build Me" page.

## Next Tasks

See `TASKS.md`. Awaiting the next development request from the human operator.

## Last Updated

Updated by Agent A (working with Developer A) after simplifying the website to
a single centered "Build Me" text.
