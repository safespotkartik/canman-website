# Canman Corporate Website

One-page corporate website for **Canman Technologies Pvt. Ltd.** — a Bengaluru
DeepTech company with a proprietary 5-layer operating system for secure smart
storage and institutional access control.

Built with **Vite + React + TypeScript**. Recreated from the high-fidelity
design handoff (`design_handoff_canman/`) — no prototype code shipped.

## Local development

```bash
npm install
npm run dev        # start dev server (http://localhost:5173)
npm run build      # typecheck + production build -> dist/
npm run preview    # preview the production build locally
```

## Sections

Nav (sticky) · Hero · Platform (5-layer stack) · Products · Patents & IP ·
Markets · Contact/Footer. No backend — contact is a `mailto:` link.

## Design system

- **Colours:** Brand blue `#1B16EF`, near-black `#0B0B14`. Full token set in
  `src/index.css` (`:root`).
- **Fonts:** Clash Display + Satoshi (Fontshare CDN), Space Mono (Google Fonts),
  loaded in `index.html`.
- **Assets:** `public/assets/` (logo + favicon).

## Deployment — GitHub Pages (free)

This repo ships a GitHub Actions workflow (`.github/workflows/deploy.yml`) that
builds and publishes to GitHub Pages on every push to `main`.

One-time setup:

1. Create a GitHub repo and push this project to it.
2. In the repo: **Settings → Pages → Build and deployment → Source →
   "GitHub Actions"**.
3. Push to `main`. The workflow builds and deploys automatically; the live URL
   appears in the workflow run and under Settings → Pages.

`vite.config.ts` uses `base: './'`, so the build works both at a domain root
(`username.github.io`) and at a project subpath (`username.github.io/<repo>/`)
with no extra configuration.

### Custom domain (optional, e.g. www.canman.co)

Add a `CNAME` file (containing just `www.canman.co`) to the `public/` folder,
then configure the domain under Settings → Pages and point your DNS at GitHub.
