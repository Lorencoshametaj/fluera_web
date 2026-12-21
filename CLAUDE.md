# CLAUDE.md — fluera-landing

Astro static site: since 2026-12-14 one page (the two-act home) in English and Italian. Deployed by **mirroring** — read this before touching anything under `.github/` here.

## Deploy model (the trap)

- GitHub Actions runs workflows **only** from the repo root `.github/workflows/`. The files under `fluera-landing/.github/workflows/` are inert in this repo: they execute only in the external mirror repo `fluera_web`, where the root-level `deploy-landing.yml` pushes the built output (GitHub Pages serves stilera.app since queue 220, 2026-12-14; the custom domain lives in fluera_web's Settings → Pages, the CNAME file does not count with the Actions deploy). A path broken in the mirror stays silently broken — the Lighthouse job was dead "since always" until commit `12b6ea55` (2026-08-16).
- **The Actions of fluera-mono are intentionally OFF** (billing declined, 2026-08-17): `deploy-landing.yml` is dormant. The deploy path is `tools/deploy-landing-local.sh` at the monorepo root — same steps as the workflow (npm test gate → git archive of the TRACKED tree → push to fluera_web), run locally. fluera_web is public, so its Actions (Pages build + Lighthouse quality gate) stay free and alive. Quality enforcement for pushes lives in the local pre-push hook (41 certified gates).
- Hosting is GitHub Pages plus the Deno Deploy app behind share.fluera.dev, not Vercel. The dead Vercel leftovers (`api/{c,i,s}.ts`, `vercel.json`, `@vercel/node`) were removed on 2026-10-28: `api/c.ts` carried an unescaped-SVG XSS that the public `fluera_web` mirror still published as source. Any serverless route goes to `Fluera/supabase/functions/seed-share/`.

## Domain (since 2026-12-14, queue 220)

- The site lives on **https://stilera.app** (`SITE.url`, `astro.config.mjs` `site`, `public/CNAME`, robots, security.txt). **fluera.dev redirects** to the same path on stilera.app (Porkbun URL forward, 301, path included): apps already installed, store listings and QR codes use fluera.dev/<path>. Check both with `tools/dominio_stilera/verifica_dominio_stilera.sh site` (includes `rimando`).
- Still `fluera.dev` on purpose, each moving with its own switch (`tools/dominio_stilera/accendi.sh`): `share.fluera.dev` (share server, kStileraShareLive), the `@fluera.dev` mailboxes (kStileraEmailLive), the generated legal text (kStileraSiteLive). Section 8 of `tools/check-only-new-site.mjs` fails on any other mention.

## Content model (since 2026-12-14: one page, two languages)

- The site is the two-act home in English (`/`) and Italian (`/it/`), the legal texts (`/legal/<doc>/` Italian, `/legal/<doc>/en/` English, generated from `Fluera/assets/legal/` by `tools/testi_legali_sul_sito.py`) and the 404. The old multi-page site (16 languages, ~1,450 pages: principles, authors, features, docs, blog, changelog, citations, pricing, catalogue…) was removed from the tracked tree on 2026-12-14 (queue 219) because the deploy publishes the tracked tree and «Fluera» is an EU trademark held by others.
- Every address the old site served is in `src/data/retired-paths.json` and is built as a redirect to a home (`/it/…` → `/it/`). Don't delete entries: an old link in an email or a search result must keep landing somewhere.
- `tools/check-only-new-site.mjs` (part of `npm test`) is the guard: it fails if a built page shows «Fluera», if any real page other than the homes, the legal texts and the 404 appears, if a retired address stops redirecting, or if an address the app, the stores or the emails use stops responding. A new page means updating that guard on purpose, not around it.
- The home's demo video (queue 310, `TwoActHomeTour.astro`, files `public/video/home/whole-round.*`) must cost nothing until its button is pressed: its addresses live in `data-*`. `tools/check-tour-video.mjs` (part of `npm test`) watches the requests of the built page, so `npm test` needs Chrome or Chromium (`CHROME_PATH` if it is not in the usual places). In the .vtt files break the lines by hand: Chrome does not wrap a cue in a narrow column, it cuts it.
