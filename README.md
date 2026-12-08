# CarbonM website

Next.js / React / TypeScript website. Use Node.js 22 LTS and the committed lockfile.

## Run your local checkout

In GitHub Desktop, select `website/nov2026-cinematic` and **Fetch origin → Pull origin**. This is the draft redesign branch; it has not been merged into `main`.

Stop the old development server with **Ctrl+C**, then run from the repository folder:

```bash
npm ci
npm run dev:clean
```

Open **http://localhost:3000**. `dev:clean` clears only the generated `.next` cache and starts Next.js. It keeps source, images and the dependency lockfile. Do not run Live Server or open an HTML file for this app.

For a different port: `npm run dev:clean -- --port 3001`. For a LAN device, set `CARBONM_DEV_ORIGIN` to the hostname/IP used by that device.

## Validate

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

GitHub Actions also runs Chromium desktop/mobile interaction checks, axe accessibility checks, a no-JavaScript navigation/evidence pass, and a separate `next dev` smoke test on localhost. Screenshots, traces and JSON reports are attached to the workflow run.

## Content and assets

- `src/data/pathways.ts`: P2P, P2J, P2M and P2N technical content. Canonical slugs remain `p2p`, `p2jet`, `p2marine`, `p2naphtha`.
- `src/data/recognition.ts`: source-linked wins and news. Add published features only after checking the original source.
- Specialty solvents, lubricant base oils and SAF are development programmes, not certified products.
- `public/carbonm-pilot.webp` and `public/magnet-comparison.webp` are original CarbonM photographs. Sample appearance is not a contaminant measurement.
- See `docs/qa` for review evidence. Keep review in the draft PR; do not merge into `main` without approval.
