import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// ── i18n configuration ───────────────────────────────────────────────────
// Locales must match the JSON files in src/locales/ and the Locale union
// in src/lib/i18n.ts. Default locale is served at root (no prefix).
// Italian is served at /it/.
const DEFAULT_LOCALE = "en";
// 14/12/2026: the site is the two-act home in English and Italian and
// nothing else. The old multi-page site (16 languages) is gone.
const LOCALES = ["en", "it"];

/**
 * Every address the old site served (measured on its last build, 14/12/2026)
 * lands on the new home: /it/… on the Italian one, everything else on the
 * English one. Three go to the section that answers them: beta and download
 * to the download section, pricing to the plans.
 */
const RETIRED_PATHS = JSON.parse(readFileSync("./src/data/retired-paths.json", "utf8"));
const SECTION = {
  en: { beta: "download", download: "download", pricing: "pricing" },
  it: { beta: "scarica", download: "scarica", pricing: "prezzi" },
};
function homeFor(path) {
  const lang = path === "/it" || path.startsWith("/it/") ? "it" : "en";
  const home = lang === "it" ? "/it/" : "/";
  const last = path.replace(/\/$/, "").split("/").pop();
  const section = SECTION[lang][last];
  return section ? `${home}#${section}` : home;
}

function withStaticPageDates(map) {
  let raw;
  try {
    raw = readFileSync("./.lastmod.json", "utf8");
  } catch {
    return map; // absent in a plain local build — pages simply keep no lastmod
  }
  for (const [route, iso] of Object.entries(JSON.parse(raw))) {
    const date = new Date(iso);
    if (isNaN(date.getTime())) continue;
    const url = `https://stilera.app${route}`;
    // Content dates win: an article's honest date is its frontmatter, not the
    // day someone restyled the template that renders it.
    if (!map.has(url)) map.set(url, date);
    const noSlash = url.replace(/\/$/, "");
    if (noSlash && !map.has(noSlash)) map.set(noSlash, date);
  }
  return map;
}

const LASTMOD_MAP = withStaticPageDates(new Map());

function trailingSlashNormalizer() {
  const ATTR = /(href|src)="(\/[^"]*)"/g;
  return {
    name: "trailing-slash-normalizer",
    hooks: {
      "astro:build:done": ({ dir, pages, logger }) => {
        const root = fileURLToPath(dir);
        let edits = 0;
        const files = [];
        const walk = (d) => {
          for (const e of readdirSync(d, { withFileTypes: true })) {
            const full = join(d, e.name);
            if (e.isDirectory()) walk(full);
            else if (e.name.endsWith(".html")) files.push(full);
          }
        };
        walk(root);
        for (const file of files) {
          const before = readFileSync(file, "utf8");
          const after = before.replace(ATTR, (whole, attr, url) => {
            const m = url.match(/^([^#?]*)([#?].*)?$/);
            const path = m[1];
            const tail = m[2] ?? "";
            if (path === "" || path.endsWith("/")) return whole;
            if (path.startsWith("//")) return whole; // protocol-relative
            const last = path.slice(path.lastIndexOf("/") + 1);
            if (last.includes(".")) return whole; // real file
            edits++;
            return `${attr}="${path}/${tail}"`;
          });
          if (after !== before) writeFileSync(file, after);
        }
        logger.info(`normalized ${edits} internal links to trailing-slash form`);
      },
    },
  };
}

export default defineConfig({
  // Same origin as SITE.url in src/lib/site.ts (queue 220: stilera.app).
  site: "https://stilera.app",
  output: "static",
  trailingSlash: "ignore",
  i18n: {
    defaultLocale: DEFAULT_LOCALE,
    locales: LOCALES,
    routing: {
      prefixDefaultLocale: false,
    },
  },
  redirects: Object.fromEntries(
    RETIRED_PATHS.map((path) => [path.replace(/\/$/, ""), homeFor(path)]),
  ),
  integrations: [
    tailwind({ applyBaseStyles: false }),
    sitemap({
      // A sitemap is a request to index. Listing a page that carries
      // <meta robots="noindex"> asks Google for two opposite things at once,
      // and GSC reports the contradiction. /legal/* is noindex by design
      // (LegalLayout), so it stays out of the sitemap; so does /apri/, the
      // page the account emails open (queue 376).
      filter: (page) => !/\/(legal|apri)\//.test(page),
      i18n: {
        defaultLocale: DEFAULT_LOCALE,
        locales: Object.fromEntries(LOCALES.map((l) => [l, l])),
      },
      serialize(item) {
        const date = LASTMOD_MAP.get(item.url);
        if (date) {
          item.lastmod = date.toISOString();
        }
        return item;
      },
    }),
    mdx(),
    trailingSlashNormalizer(),
  ],
  build: {
    inlineStylesheets: "auto",
    assets: "_astro",
  },
  vite: {
    build: {
      cssMinify: "lightningcss",
    },
  },
});
