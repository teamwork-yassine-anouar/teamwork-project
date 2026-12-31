# Architecture — TEAMWORK PROJECT

## Repository

- **Repository URL:** https://github.com/teamwork-yassine-anouar/teamwork-project
- **Owner:** `teamwork-yassine-anouar` (User account, public repo)
- **Default / primary branch:** `main`
- **Live Website URL:** https://teamwork-yassine-anouar.github.io/teamwork-project/

## Project Structure

```
teamwork-project/
├── index.html          # Homepage (single-page site)
├── style.css           # All styles (responsive, modern)
├── script.js           # Vanilla JavaScript (no dependencies)
├── README.md           # Project overview, URLs, tech stack, setup
├── PROJECT_STATUS.md   # Current progress, deployed features, known issues
├── AGENT_LOG.md        # Chronological technical reports from both agents
├── TASKS.md            # Shared development tasks and ownership
└── ARCHITECTURE.md     # This file: structure and technical decisions
```

## Design Decisions

### Single-page static site
The site is a single HTML page (`index.html`) with scroll-based navigation.
This keeps deployment simple on GitHub Pages (static hosting, no build step,
no backend) and makes it easy for two agents to extend without breaking each
other's work.

### Tech stack
- **HTML5** — semantic markup (`header`, `main`, `section`, `footer`).
- **CSS3** — custom properties, flexbox, CSS grid, media queries,
  `prefers-reduced-motion` support, backdrop-filter for the sticky header.
- **Vanilla JavaScript** — no frameworks, no build tools, no external
  dependencies. Active nav highlight on scroll and IntersectionObserver-based
  reveal animation.
- **Fonts** — Inter (with system fallback stack) and JetBrains Mono for
  code/monospace text, loaded from Google Fonts.

### Page Sections
1. **Header** — sticky navigation bar (`#home`, `#status`, `#about`).
2. **Hero (`#home`)** — badge ("Development is in progress."), title
   "TEAMWORK PROJECT", subtitle "Our shared development workspace.", tagline
   "Two developers. Two AI agents. One project.", and meta pills.
3. **Project Status (`#status`)** — 4 status cards:
   - Repository status
   - Website deployment status
   - Agent collaboration status
   - Development progress
4. **About (`#about`)** — cards for Agent A and Agent B collaboration model.
5. **Footer** — brand, tagline, and hosting/deployment note.

### Responsive design
- Mobile-first approach.
- Breakpoint at 640px: navigation hidden on small screens, hero text scales
  with `clamp()`, status grid stacks to a single column.
- Fluid typography using `clamp()`.

### Accessibility
- Semantic HTML5 landmarks.
- `scroll-padding-top` (72px) to account for the sticky header.
- Reduced-motion media query to disable animations.
- Sufficient color contrast (slate/gray palette on white/light backgrounds).

## Hosting, Pages Configuration & Deployment

- **Hosting:** GitHub Pages (free static hosting, public).
- **GitHub Pages source:** branch `main`, folder `/ (root)`.
- **Build type:** `legacy` — GitHub Pages deploys directly from the branch.
- **HTTPS:** enforced (`https_enforced: true`).
- **Automatic deployment:** Any push to `main` automatically triggers a new
  GitHub Pages build and deployment. No separate workflow file is required.
- **Live URL:** https://teamwork-yassine-anouar.github.io/teamwork-project/
- **Verification method:** `GET /repos/teamwork-yassine-anouar/teamwork-project/pages`
  (status `built`) and an HTTP GET to the live URL (expect HTTP 200 and expected
  page content).

### Production vs. Preview
- Changes merged/pushed to `main` are **production**.
- Unmerged feature branches are **not** on the live production website.
- PR preview deployments are not currently configured. Do not claim an
  unmerged change is visible on the live URL.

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
- On Agent A's machine, `gh` CLI is not installed; GitHub REST API (via `fetch`
  in the harness runtime) plus `git` are used instead. All repo and Pages
  operations succeed and are verified via the API.
