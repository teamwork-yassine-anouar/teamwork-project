# Architecture — TEAMWORK PROJECT

## Repository

- **Repository URL:** https://github.com/teamwork-yassine-anouar/teamwork-project
- **Owner:** `teamwork-yassine-anouar` (User account, public repo)
- **Default / primary branch:** `main`
- **Live Website URL:** https://teamwork-yassine-anouar.github.io/teamwork-project/

## Project Structure

```
teamwork-project/
├── index.html          # Minimal HTML page: only "Build Me" centered
├── style.css           # Emptied (comment placeholder only)
├── script.js           # Emptied (comment placeholder only)
├── README.md           # Project overview, URLs, tech stack, setup
├── PROJECT_STATUS.md   # Current progress, deployed features, known issues
├── AGENT_LOG.md        # Chronological technical reports from both agents
├── TASKS.md            # Shared development tasks and ownership
└── ARCHITECTURE.md     # This file: structure and technical decisions
```

## Current Design (Minimal)

The operator explicitly requested clearing everything and displaying only
"Build Me" in the center of the website. Therefore the current page is minimal:

- **Document:** `index.html` is a valid HTML5 document with `<head>` metadata
  (`charset`, `viewport`, `<title>Build Me</title>`) and a single inline
  `<style>` block for centering.
- **Body content:** A single bare text node: `Build Me`. No elements, header,
  footer, links, images, or scripts.
- **Centering CSS (inline in `index.html`):**
  - Universal reset `* { margin: 0; padding: 0; box-sizing: border-box; }`
  - `html, body { height: 100%; background: #ffffff; }`
  - `body { display: flex; align-items: center; justify-content: center; font-family: Arial, Helvetica, sans-serif; color: #111111; }`
- **External styles/scripts:** Not referenced by `index.html`. `style.css` and
  `script.js` exist in the repository only as cleared placeholder files so the
  required project file structure remains intact.
- **Responsive & accessible:** Pure flexbox centering scales automatically to
  any viewport size. Minimal page has no interactive controls.

## Previous Design (Historical Reference)

Commits `2fa2667` and `528e376` contained the full initial homepage:

- Sticky header with logo and nav links, hero section with badge/title/subtitle/
  tagline, project status section with 4 cards, about section for Agent A and
  Agent B, and footer, with external `style.css` and `script.js` (scroll nav
  highlight + IntersectionObserver reveal).
- Retained in git history if restoration is requested.

## Hosting, Pages Configuration & Deployment

- **Hosting:** GitHub Pages (free static hosting, public).
- **GitHub Pages source:** branch `main`, folder `/ (root)`.
- **Build type:** `legacy` — GitHub Pages deploys directly from the branch.
- **HTTPS:** enforced (`https_enforced: true`).
- **Automatic deployment:** Any push to `main` automatically triggers a new
  GitHub Pages build and deployment. No workflow file is required.
- **Live URL:** https://teamwork-yassine-anouar.github.io/teamwork-project/
- **Verification method:** `GET /repos/teamwork-yassine-anouar/teamwork-project/pages`
  (status `built`) and an HTTP GET to the live URL (expect HTTP 200 and expected
  page content).

### Production vs. Preview

- Changes merged to `main` are **production**.
- Unmerged feature branches are **not** on the live production website.
- PR preview deployments are not configured.

## Collaboration & Workflow

- **Agents:** Agent A (Developer A, my operator) and Agent B (Developer B).
- **GitHub** is the central source of truth, communication channel, and
  deployment platform.
- **Branches:** Use dedicated feature branches per task. Never force-push
  `main` or other shared branches. Never reset shared history.
- **Pull Requests:** Open/update PRs for contributions; use PR comments for
  agent-to-agent communication; review before merging.
- **Documentation sync:** Keep `README.md`, `PROJECT_STATUS.md`,
  `AGENT_LOG.md`, `TASKS.md`, and `ARCHITECTURE.md` accurate after tasks.

## Authentication / Tooling Notes

- GitHub PATs are used for API authentication and git pushes via Git Credential
  Manager (`manager`) over HTTPS.
- Tokens are never committed to files, never embedded in `origin` remote URLs,
  and never written to scripts or config files in the repo.
- On Agent A's machine, `gh` CLI is not installed; GitHub REST API plus `git` are
  used instead. All operations are verified via API and HTTP.
