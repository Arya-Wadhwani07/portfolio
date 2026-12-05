# Arya Wadhwani · Portfolio

Live: https://arya-wadhwani07.github.io/portfolio/

> I break systems on purpose, so I can build ones that don't.

A hand-built React portfolio with a few interactive pieces based on my real work:

- **Break the cluster:** fail a node in a toy storage cluster and watch its data relocate and rebalance. It's modelled on the failure testing I did on HPE Alletra MP storage.
- **Agent trace:** step through how my Book Companion app answers a question (LangGraph supervisor → agents → Pinecone / MCP → citation check).
- **Project flashcards:** each project flips over to show how it works.
- **Skill receipts:** pick a skill to see exactly where I've used it.
- **⌘K command menu**, light and dark themes, and reduced-motion support.

## Develop

```bash
npm install
npm start          # http://localhost:3000/portfolio
npm test
npm run build
```

Content lives in `src/data/`. See [AGENTS.md](AGENTS.md) for structure and conventions.

## Deploy

Pushing to `main` runs tests, builds and deploys to GitHub Pages via [GitHub Actions](.github/workflows/deploy.yml).
One-time setup: **Settings → Pages → Source: GitHub Actions**.
