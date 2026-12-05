# AGENTS.md

Instructions for AI coding agents (and humans) working on this repository.

## Project overview

Personal portfolio of Arya Jay Wadhwani: a single-page React app (Create React App), deployed to GitHub Pages at https://arya-wadhwani07.github.io/portfolio/.

Audience: recruiters and engineers, often arriving from a LinkedIn post. They should understand who Arya is, what Arya has shipped and how to get in touch within about 30 seconds.

## Hard rules

1. **Stay inside this directory.** Every read and write happens inside the repository root. Do not read, list, or modify anything outside it: no home-directory dotfiles, global npm or git config, `/Applications`, or other projects. `npm install` only writes to this project (no `-g`).
2. **Content source of truth:** `Arya_Jay_Wadhwani_Master_Profile.md` (repo root, gitignored).
   - When it disagrees with the site, the profile wins.
   - Never invent numbers, dates, awards, links or skills. Only use the profile's "safe to list" skills and never its "do not claim" list.
   - Items marked "open" or "unconfirmed" in the profile are not published.
   - **Never publish private sections:** references, job-search status, tailored-resume lists, form answers, document rules. The profile file must never be committed.
3. **No commits, pushes or deploys** unless Arya asks. Pushing to `main` deploys automatically, so treat a push as a deploy.
4. **Writing style:** plain language a non-technical recruiter understands. No em or en dashes in site copy; use plain hyphens in date ranges. Do not write "Expected" next to the USC dates.

## Design concept (keep it consistent)

"I break systems on purpose, so I can build ones that don't." The site draws on Arya's real work: failure testing on HPE storage clusters, and building reliable multi-agent AI now.

- **Look:** an engineer's spec sheet. Warm paper background, deep ink text, one vermilion accent. Type is Inter Tight, Instrument Serif italics for emphasis and JetBrains Mono for labels. Cards have corner crop marks (`.sheet`) and rubber-stamp labels (`.stamp`). No glassmorphism, neon or gradient blobs.
- **Interactive pieces are real, not decorative:**
  - The hero is a storage cluster you can break (`sections/ClusterSim.jsx`, logic in `lib/cluster.js`).
  - The Book Companion spotlight has a step-by-step agent trace (`sections/AgentTrace.jsx`).
  - Projects are flashcards that flip to show how they work (`components/FlipCard.jsx`).
  - Skills show a "receipt" of exactly where each one was used (`lib/skillUsage.js`).
  - A ⌘K command menu doubles as the mobile menu.
- Light and dark themes are both first-class. The theme follows the visitor's system setting, and their choice is saved.

## Commands

```bash
npm install      # install dependencies
npm start        # dev server at http://localhost:3000/portfolio
npm test         # Jest + Testing Library (CI=true npm test for a single run)
npm run build    # production build into build/
```

## CI/CD

`.github/workflows/deploy.yml`:
- Every push and pull request to `main` runs `npm ci`, the tests and a production build (lint warnings fail the build).
- Pushes to `main` then deploy to GitHub Pages automatically.
- One-time repo setting: **Settings → Pages → Source: GitHub Actions.**
- `npm run deploy` (gh-pages branch) is a legacy manual path. Don't use it once Actions deploys are on.

## Directory structure

```
.github/workflows/      CI/CD (test, build, deploy to Pages)
public/                 static assets, index.html (meta, Open Graph tags, theme pre-paint script)
src/
  index.js              entry point (imports styles/tokens.css + styles/global.css)
  App.jsx               page composition only (no content, no styles)
  data/                 ALL site content lives here as plain JS objects
    profile.js          identity, links, hero copy, about, education, impact numbers
    experience.js       work history (**text** = highlighted phrase)
    projects.js         featured (flip cards) + more projects
    skills.js           skill groups (names must match `stack` entries)
    highlights.js       awards, leadership, ticker items
  sections/             one component per page section, CSS co-located
  components/           reusable UI (Nav, CommandMenu, FlipCard, CountUp, Reveal, Ticker, Icons, Emphasis)
  hooks/                useInView, useReducedMotion, useScrollProgress, useTheme
  lib/                  pure logic (cluster simulation, skill usage) + unit tests
  styles/
    tokens.css          design tokens: colours, type, spacing, light/dark themes
    global.css          reset, base typography, layout primitives, buttons, reveal
  App.test.js           integration tests (hero sim, flip cards, skills, command menu)
.cache/                 local tooling only (gitignored): npm cache, headless browser, screenshots
```

## Conventions

- **Content and presentation are separate.** To change text, edit `src/data/*`, not the components.
- Function components and hooks only. One component per file, PascalCase filenames, and co-locate a component's CSS next to it (`Hero.jsx` + `Hero.css`).
- Keep simulation and data logic pure, in `src/lib/`, with unit tests next to it.
- Use CSS custom properties from `styles/tokens.css`. No hard-coded colours in components (the only exception is the green "healthy" LED).
- Animations:
  - Respect `prefers-reduced-motion`. The content must be complete and readable without JS animation.
  - Auto-demos (the cluster failure, the agent trace) run once, only when visible, and never with reduced motion.
- Accessibility:
  - Use semantic landmarks and real `<button>`s for interactive elements, with visible focus styles.
  - Hidden flip-card faces are `inert`, and menus work from the keyboard.
  - Keep colour contrast at WCAG AA or better.
- Performance: no heavy 3D or animation libraries. Everything is hand-rolled CSS and SVG, around 77 kB of gzipped JS.
- Asset paths go through `process.env.PUBLIC_URL` or `%PUBLIC_URL%`, because the site is served from the `/portfolio` subpath.
- Visual QA: build, serve `build/` under `/portfolio/`, and screenshot with the Playwright install in `.cache/`. Point `PLAYWRIGHT_BROWSERS_PATH`, `TMPDIR` and `npm_config_cache` at `.cache/` so nothing is written outside the repo.

## Before finishing a change

- Run `CI=true npm test` and `npm run build`; both must pass with no new warnings.
- Check light and dark themes, a narrow mobile width, and reduced motion.
