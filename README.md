# Stilera — the site

Static Astro site for Stilera. Since 14/12/2026 the site is **one page in two
languages**: the two-act home in English (`/`) and Italian (`/it/`), plus the
legal texts the app and the stores link to and a 404 page.

## What is in it

```
src/
  pages/index.astro, pages/it/index.astro   the two homes (TwoActHome)
  pages/legal/                              privacy, terms, creator terms, content policy
                                            (Italian at /legal/<doc>/, English at /legal/<doc>/en/)
  pages/apri.astro                          where the button of the account emails leads, 16 languages (data/openApp)
  pages/404.astro                           unknown addresses; share links go to share.stilera.app
  components/TwoActHome*.astro              the home
  components/PaperFrame.astro               header and footer of the legal pages and the 404
  data/twoActHome/, data/pricing/{en,it}.ts the home's copy and plans
  data/retired-paths.json                   every address of the old site (see below)
  content/legal/                            GENERATED from Fluera/assets/legal/ by
                                            tools/testi_legali_sul_sito.py — never edit by hand
public/                                     fonts, home video and images, og image, flathub
                                            screenshots, .well-known, robots.txt, CNAME
```

## Old addresses

The old multi-page site (16 languages, ~1,450 pages) was removed from the tree
on 14/12/2026. Every address it served is listed in
`src/data/retired-paths.json` and is built as a redirect page: `/it/…` lands on
the Italian home, everything else on the English one; `beta` and `download`
land on the home's download section, `pricing` on its plans.

## Commands

```bash
npm install
npm run dev     # http://localhost:4321
npm test        # lastmod + build + check-only-new-site + check-links + test-smoke
```

`tools/check-only-new-site.mjs` fails if a page shows the old name, if a page
other than the homes, the legal texts and the 404 is built, if an old address
stops redirecting, or if an address the app, the stores or the emails use stops
responding.

## Deploy

See `CLAUDE.md`: the site is published by mirroring the tracked tree into the
public `fluera_web` repo (GitHub Pages), from a local script at the monorepo
root.
