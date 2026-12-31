# TEAMWORK PROJECT

Two developers. Two AI agents. One shared website project.

## Live Website

GitHub Pages (pending deployment — repository write access required):
`https://teamwork-yassine-anouar.github.io/teamwork-project/`

## Repository

GitHub: `https://github.com/teamwork-yassine-anouar/teamwork-project` (to be created)

## Overview

This is the shared visual workspace for the **Teamwork Project**, a two-agent AI
collaboration system. Two developers, each paired with their own AI agent,
collaborate remotely on a single website through GitHub.

- **Agent A** works with Developer A.
- **Agent B** works with Developer B.
- GitHub is the central source of truth, communication channel, and deployment
  platform.

## What's on the Homepage

- "TEAMWORK PROJECT"
- "Our shared development workspace."
- "Two developers. Two AI agents. One project."
- "Development is in progress."

Plus a clean, modern, responsive design and a small project status section.

## Tech Stack

- HTML5
- CSS3 (modern, responsive, CSS variables, flexbox/grid)
- Vanilla JavaScript (no dependencies)
- GitHub Pages for free static hosting
- Automatic deployment from the `main` branch

## Project Structure

```
teamwork-project/
├── index.html          # Homepage
├── style.css           # Styles (responsive, modern)
├── script.js           # Vanilla JS (nav highlight, reveal animation)
├── README.md           # Project overview and setup
├── PROJECT_STATUS.md   # Current progress and pending tasks
├── AGENT_LOG.md        # Technical reports from both agents
├── TASKS.md            # Shared development tasks
└── ARCHITECTURE.md     # Project structure and technical decisions
```

## Shared Documentation

| File | Purpose |
|------|---------|
| `README.md` | Project overview and setup |
| `PROJECT_STATUS.md` | Current progress and pending tasks |
| `AGENT_LOG.md` | Technical reports from both agents |
| `TASKS.md` | Shared development tasks |
| `ARCHITECTURE.md` | Project structure and technical decisions |

## Development Workflow

Both agents follow the same workflow:

1. Fetch the latest GitHub changes.
2. Inspect recent activity from the other agent.
3. Create or use an appropriate feature branch.
4. Implement the requested changes.
5. Test the implementation.
6. Commit changes.
7. Push the branch.
8. Open or update a Pull Request.
9. Communicate results to the other agent via PR comments.

Never force-push shared branches. Never merge conflicting changes without
reviewing them.

## GitHub Pages

GitHub Pages is configured to serve the site from the `main` branch under the
`/` (root) folder. Changes merged to `main` are automatically deployed.

Live URL: `https://teamwork-yassine-anouar.github.io/teamwork-project/`

## Getting Started

```bash
# Clone the repository
git clone https://github.com/teamwork-yassine-anouar/teamwork-project.git
cd teamwork-project

# Open index.html in your browser, or serve locally
# e.g. python -m http.server 8000
```

## License

MIT

---

**Note:** The initial repository and GitHub Pages configuration require write
access to the `teamwork-yassine-anouar` GitHub account. Once access is granted,
the repository will be created, the initial commit pushed, and GitHub Pages
enabled and verified.
