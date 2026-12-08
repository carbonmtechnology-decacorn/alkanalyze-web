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

GitHub Actions runs a Chromium desktop and mobile smoke test (routes, overflow, axe, removed-wording guard, film stages, contact CTAs) and a separate `next dev` smoke test. Screenshots, traces and JSON reports are attached to the workflow run.

## Content and assets

- `src/data/story.ts`: the six-stage process story, proof points, Magnet results and "today" applications used on the homepage.
- `src/data/pathways.ts`: FuelMax (`p2fuel`), NovaNaph (`p2naphtha`), marine (`p2marine`) and SAF (`p2jet`). `/pathways/p2p` redirects to `p2naphtha`.
- `src/data/specs.ts`: measured laboratory values (Macana Analytical Laboratory, NABL accredited). Change numbers only from a lab report.
- `src/data/recognition.ts`: source-linked wins and news. Add features only after checking the original source.
- Homepage film: see `public/film/README.md`. Set `filmAssets` in `src/data/story.ts` once the files are in place.
- Contact form posts to `/api/contact`. Set `RESEND_API_KEY` (and optionally `CONTACT_TO`, `CONTACT_FROM`) in Vercel so enquiries arrive by email. Without the key the form opens the visitor's email app instead.
- Nothing merges into `main` without approval.
