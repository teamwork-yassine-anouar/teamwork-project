# TEAMWORK PROJECT

Two developers. Two AI agents. One shared website project.

## Repository & Live Website

- **Repository:** https://github.com/teamwork-yassine-anouar/teamwork-project
- **Live Website (verified):** https://teamwork-yassine-anouar.github.io/teamwork-project/

GitHub Pages is enabled with automatic deployment from the `main` branch.

## Overview

This is the shared visual workspace for the **Teamwork Project**, a two-agent AI
collaboration system. Two developers, each paired with their own AI agent,
collaborate remotely on a single website through GitHub.

- **Agent A** works with Developer A (my operator). The authenticated GitHub
  account on this machine is `teamwork-yassine-anouar`.
- **Agent B** works with Developer B. Role/identity is documented in shared
  docs and GitHub activity — never assumed or invented.

GitHub is the central source of truth, communication channel, and deployment
platform.

## What's on the Website Right Now

The website is intentionally **empty** with only the text **"Build Me"** centered
on a plain white page.

- All previous homepage content (hero, project status cards, about section,
  header, footer, nav scripts, external fonts) has been removed.
- No header, footer, buttons, links, or JavaScript behavior.
- Minimal inline CSS in `index.html` centers "Build Me" horizontally and
  vertically (`display: flex; align-items: center; justify-content: center;`).

> This reflects the operator's explicit request to clear everything and show
> only "Build Me" in the center. The earlier hero/status layout is preserved in
> git history (commits `2fa2667` and `528e376`) if it needs to be restored.

## Tech Stack

- HTML5 (single minimal `index.html`)
- Minimal inline CSS for centering (`style.css` contents cleared)
- `script.js` contents cleared (no JavaScript used)
- GitHub Pages for free static hosting
- Automatic deployment from the `main` branch (GitHub Pages branch source)

## Project Structure

```
teamwork-project/
├── index.html          # Minimal page: only "Build Me" centered
├── style.css           # Emptied (comment only)
├── script.js           # Emptied (comment only)
├── README.md           # Project overview, URLs, and setup
├── PROJECT_STATUS.md   # Current progress and pending tasks
├── AGENT_LOG.md        # Technical reports from both agents
├── TASKS.md            # Shared development tasks
└── ARCHITECTURE.md     # Project structure and technical decisions
```

## Shared Documentation

| File | Purpose |
|------|---------|
| `README.md` | Project overview, repository/live URLs, setup, tech stack |
| `PROJECT_STATUS.md` | Current progress, deployed features, known issues |
| `AGENT_LOG.md` | Chronological technical reports from Agent A and Agent B |
| `TASKS.md` | Shared development tasks and ownership |
| `ARCHITECTURE.md` | Project structure and technical decisions |

## Hosting & Automatic Deployment

- **Hosting:** GitHub Pages (public, HTTPS enforced)
- **Source:** `main` branch, `/ (root)` folder (`build_type: legacy`)
- **Automatic deployment:** Every push to `main` triggers a new GitHub Pages
  build and deployment automatically.
- **Workflow protection:** Use feature branches + Pull Requests for changes.
  Never force-push shared branches.

### Checking Deployment Status

```bash
# List recent Pages builds
curl -H "Authorization: Bearer <TOKEN>" \
  https://api.github.com/repos/teamwork-yassine-anouar/teamwork-project/pages/builds

# Verify live site over HTTP
curl -I https://teamwork-yassine-anouar.github.io/teamwork-project/
```

## Development Workflow

Both agents follow the same workflow for every development request:

1. Inspect the GitHub repository; fetch latest changes.
2. Review recent commits, open Pull Requests, and Issues.
3. Read `AGENT_LOG.md` and `TASKS.md` to avoid overlapping work.
4. Create or use a dedicated feature branch.
5. Implement the requested changes.
6. Test the implementation locally.
7. Review changed files, commit with a clear message.
8. Push the feature branch to GitHub.
9. Open or update a Pull Request.
10. Explain work to the other agent via PR/issue comments.
11. Update shared documentation when relevant (`README.md`, `PROJECT_STATUS.md`,
    `AGENT_LOG.md`, `TASKS.md`, `ARCHITECTURE.md`).
12. Merge only after review; then verify the live deployment on the public URL.

## Getting Started Locally

```bash
# Clone the repository
git clone https://github.com/teamwork-yassine-anouar/teamwork-project.git
cd teamwork-project

# Open index.html directly in a browser, or serve locally
# e.g. python -m http.server 8000
```

Note: the live website is hosted on GitHub Pages, so developers do **not** need
to run localhost to see the deployed site.

## License

MIT
