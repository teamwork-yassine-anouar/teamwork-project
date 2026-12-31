# Architecture — TEAMWORK PROJECT

## Project Structure

```
teamwork-project/
├── index.html          # Homepage (single-page site)
├── style.css           # All styles (responsive, modern)
├── script.js           # Vanilla JavaScript (no dependencies)
├── README.md           # Project overview and setup
├── PROJECT_STATUS.md   # Current progress and pending tasks
├── AGENT_LOG.md        # Technical reports from both agents
├── TASKS.md            # Shared development tasks
└── ARCHITECTURE.md     # This file: structure and technical decisions
```

## Design Decisions

### Single-page static site
The site is a single HTML page (`index.html`) with scroll-based navigation.
This keeps deployment simple on GitHub Pages (static hosting, no build step,
no backend).

### Tech stack
- **HTML5** — semantic markup (`header`, `main`, `section`, `footer`).
- **CSS3** — custom properties, flexbox, CSS grid, media queries,
  `prefers-reduced-motion` support, backdrop-filter for the sticky header.
- **Vanilla JavaScript** — no frameworks or build tools. Active nav highlight
  on scroll and IntersectionObserver-based reveal animation.
- **Fonts** — Inter (system fallback stack) + JetBrains Mono for code/monospace
  text, loaded from Google Fonts.

### Responsive design
- Mobile-first approach.
- Breakpoint at 640px: navigation hidden on small screens, hero text scales
  with `clamp()`, status grid stacks to a single column.
- Fluid typography using `clamp()`.

### Accessibility
- Semantic HTML5 landmarks.
- `scroll-padding-top` to account for the sticky header.
- Reduced-motion media query to disable animations.
- Sufficient color contrast (slate/gray palette on white/light backgrounds).

## Collaboration Model

- **GitHub** is the central source of truth, communication channel, and
  deployment platform.
- Both agents work on the same repository from different locations.
- Communication via GitHub Issues, Pull Requests, PR comments, commit history,
  and the shared documentation files (`README.md`, `PROJECT_STATUS.md`,
  `AGENT_LOG.md`, `TASKS.md`, `ARCHITECTURE.md`).
- Workflow: feature branch → implement → test → commit → push → open PR →
  review → merge to `main` → auto-deploy via GitHub Pages.

## Deployment

- **Hosting:** GitHub Pages (free static hosting).
- **Source:** `main` branch, root (`/`) folder.
- **Automatic deployment:** Enabled on push/merge to `main`.
- **Live URL:** `https://teamwork-yassine-anouar.github.io/teamwork-project/`
  (pending repository creation and write access).

## Technical Constraints / Notes

- The authenticated GitHub account (`teamwork-yassine-anouar`) currently has a
  PAT with `scopes: none`. It can read the profile and list repos but cannot
  create repositories. Write access must be granted before the repository can
  be created, code pushed, or GitHub Pages configured.
- Never force-push shared branches.
- Never merge conflicting changes without reviewing them.
- Never expose credentials or secrets in the repository.
