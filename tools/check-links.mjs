#!/usr/bin/env node
/**
 * Internal link/asset integrity gate. Run after `npm run build`.
 *
 * Crawls every built HTML file and asserts that every internal href/src
 * resolves to something the build actually emitted:
 *   - extensionless URLs must have a matching  <dist>/<path>/index.html
 *   - URLs with an extension must exist as files
 *   - extensionless internal links must carry a trailing slash (the
 *     trailing-slash-normalizer integration guarantees it; a regression here
 *     reintroduces a 301 on every internal click on GitHub Pages)
 *   - a «#part» must exist in the page it points at (queue 392: the home sends
 *     to the cards of /features/, and a lost id lands silently at the top)
 *
 * This gate exists because the site shipped for weeks with /demo linked from
 * every page's footer (1305 pages) and seven press-kit downloads that were
 * 404s — all invisible to build, smoke tests and Lighthouse.
 *
 * `--dist <folder>` checks another build (used to seed defects on a copy).
 *
 * Exits 0 when clean, 1 with a defect list otherwise.
 */
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const distAt = process.argv.indexOf("--dist");
const DIST = resolve(distAt > 0 ? process.argv[distAt + 1] : resolve(__dirname, "..", "dist"));

if (!existsSync(DIST)) {
  console.error(`✗ dist/ not found at ${DIST}. Run \`npm run build\` first.`);
  process.exit(1);
}

// Astro emits the 404 page as dist/404.html (not 404/index.html), and hosting
// serves it for any missing path — so links to /404 and /<locale>/404 resolve.
const SPECIAL = new Map([["/404", "404.html"]]);

// Server-level redirects declared in astro.config.mjs land as meta-refresh stub
// pages in dist, so they resolve like any other emitted page — no allowlist.

const htmlFiles = [];
(function walk(d) {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const full = join(d, e.name);
    if (e.isDirectory()) walk(full);
    else if (e.name.endsWith(".html")) htmlFiles.push(full);
  }
})(DIST);

const ATTR = /(?:href|src)="(\/[^"]*)"/g;
const broken = new Map(); // url -> count
const slashless = new Map(); // url -> count
const lostParts = new Map(); // "page#part" -> count
let partsSeen = 0;

const idsOf = new Map(); // html file -> the ids in it
function hasPart(file, part) {
  if (!idsOf.has(file)) {
    const html = readFileSync(file, "utf8").replace(/<script[\s\S]*?<\/script>/g, "");
    idsOf.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idsOf.get(file).has(part);
}

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const seen = new Set();
  for (const m of html.matchAll(ATTR)) {
    const raw = m[1];
    if (seen.has(raw)) continue;
    seen.add(raw);
    const path = raw.split("#")[0].split("?")[0];
    if (!path || path === "/" || path.startsWith("//")) continue;

    const special = SPECIAL.get(path.replace(/\/$/, ""));
    if (special) {
      if (!existsSync(join(DIST, special))) bump(broken, raw);
      continue;
    }

    const last = path.slice(path.lastIndexOf("/") + 1);
    if (last.includes(".")) {
      // Real file (asset, image, zip, xml…)
      if (!existsSync(join(DIST, path.slice(1)))) bump(broken, raw);
    } else {
      // Page link: must exist as a directory index, and must carry the slash.
      if (!existsSync(join(DIST, path.replace(/\/$/, "").slice(1), "index.html"))) bump(broken, raw);
      if (!path.endsWith("/")) bump(slashless, raw);
    }
  }
}

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8").replace(/<script[\s\S]*?<\/script>/g, "");
  for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]*#[^"]+)"/g)) {
    if (!/^[/#]/.test(href) || href.startsWith("//")) continue; // outbound
    const [path, part] = href.split("#");
    const target = path === "" ? file : join(DIST, path.split("?")[0].slice(1), "index.html");
    if (!existsSync(target)) continue; // reported as broken above
    partsSeen++;
    if (!hasPart(target, decodeURIComponent(part))) bump(lostParts, `${path || file.slice(DIST.length)}#${part}`);
  }
}

function bump(map, key) {
  map.set(key, (map.get(key) ?? 0) + 1);
}

console.log(`Scanned ${htmlFiles.length} HTML files.`);
let failed = false;

if (broken.size > 0) {
  failed = true;
  console.error(`\n✗ ${broken.size} internal URL(s) point at nothing the build emitted:`);
  for (const [url, n] of [...broken.entries()].sort((a, b) => b[1] - a[1]).slice(0, 30)) {
    console.error(`   ${String(n).padStart(5)}×  ${url}`);
  }
}

if (partsSeen === 0) {
  failed = true;
  console.error("\n✗ no «#part» link seen at all: the check reads nothing (the home alone has dozens).");
}
if (lostParts.size > 0) {
  failed = true;
  console.error(`\n✗ ${lostParts.size} link(s) point at a part of a page that is not there:`);
  for (const [url, n] of lostParts) console.error(`   ${String(n).padStart(5)}×  ${url}`);
} else {
  console.log(`Parts of pages: ${partsSeen} «#…» links, all land.`);
}

if (slashless.size > 0) {
  failed = true;
  console.error(`\n✗ ${slashless.size} extensionless internal URL(s) lack the trailing slash (301 on Pages):`);
  for (const [url, n] of [...slashless.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15)) {
    console.error(`   ${String(n).padStart(5)}×  ${url}`);
  }
}

// ── Indexing signals must agree ──────────────────────────────────────────
// Three ways to tell a crawler about a page — sitemap, robots.txt, meta
// robots — and they must not contradict. Two real defects lived here for
// months, both invisible to build and smoke:
//   · /legal/* was Disallow-ed AND carried noindex: the crawler could not
//     fetch the page, so it never saw the noindex, and indexed the bare URL
//     (GSC "Indexed, though blocked by robots.txt").
//   · the same pages sat in the sitemap, which asks for the opposite.
{
  const robotsPath = join(DIST, "robots.txt");
  const disallow = existsSync(robotsPath)
    ? readFileSync(robotsPath, "utf8")
        .split("\n")
        .map((l) => l.trim())
        .filter((l) => /^Disallow:/i.test(l))
        .map((l) => l.replace(/^Disallow:\s*/i, ""))
        .filter((p) => p && !p.includes("*"))
    : [];

  const sitemapUrls = [];
  for (const f of readdirSync(DIST)) {
    if (!/^sitemap.*\.xml$/.test(f)) continue;
    const xml = readFileSync(join(DIST, f), "utf8");
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const u = m[1].replace(/^https?:\/\/[^/]+/, "");
      if (u.endsWith(".xml")) continue; // the index pointing at its children
      sitemapUrls.push(u);
    }
  }

  const blocked = sitemapUrls.filter((u) => disallow.some((d) => u.startsWith(d)));
  const noindexed = sitemapUrls.filter((u) => {
    const f = join(DIST, u.replace(/^\//, ""), "index.html");
    return existsSync(f) && /<meta[^>]+name="robots"[^>]+noindex/i.test(readFileSync(f, "utf8"));
  });

  if (blocked.length) {
    failed = true;
    console.error(`\n✗ ${blocked.length} sitemap URL(s) are Disallow-ed in robots.txt:`);
    for (const u of blocked.slice(0, 10)) console.error(`   ${u}`);
  }
  if (noindexed.length) {
    failed = true;
    console.error(`\n✗ ${noindexed.length} sitemap URL(s) carry meta robots=noindex:`);
    for (const u of noindexed.slice(0, 10)) console.error(`   ${u}`);
  }

  // Presence assertion: an empty sitemap would pass both checks above by
  // being empty, which is exactly the silent failure this gate must catch.
  // Every URL must declare when it changed. The sitemap shipped for months
  // with 84% of its URLs carrying no <lastmod> — including every home page and
  // /pricing/ — so Google had no signal that anything had been touched. And the
  // dates must actually differ: a sitemap that claims the whole site changed
  // today is the pattern crawlers learn to discount.
  {
    const dated = [];
    for (const f of readdirSync(DIST)) {
      if (!/^sitemap.*\.xml$/.test(f)) continue;
      const xml = readFileSync(join(DIST, f), "utf8");
      for (const m of xml.matchAll(/<url>[\s\S]*?<\/url>/g)) {
        const d = m[0].match(/<lastmod>([^<]+)</);
        dated.push(d ? d[1].slice(0, 10) : null);
      }
    }
    const missing = dated.filter((d) => d === null).length;
    const days = new Set(dated.filter(Boolean));
    if (dated.length && missing / dated.length > 0.05) {
      failed = true;
      console.error(`\n✗ ${missing} of ${dated.length} sitemap URLs declare no <lastmod> (over the 5% ceiling).`);
    } else if (days.size === 1 && dated.length > 50) {
      failed = true;
      console.error(`\n✗ every sitemap URL claims the same date (${[...days][0]}) — a "whole site changed today" signal.`);
    } else if (dated.length) {
      console.log(`Sitemap dates: ${dated.length - missing}/${dated.length} URLs, ${days.size} distinct days.`);
    }
  }

  // Since 14/12/2026 the site is the two homes (the legal texts are noindex,
  // so they stay out): fewer than two means a home fell out of the sitemap.
  if (sitemapUrls.length < 2) {
    failed = true;
    console.error(`\n✗ sitemap holds only ${sitemapUrls.length} URLs — expected the English and the Italian home.`);
  } else if (!blocked.length && !noindexed.length) {
    console.log(`Sitemap: ${sitemapUrls.length} URLs, none blocked or noindexed.`);
  }
}

// ── Localized content must link inside its own locale ───────────────────
// A link that resolves is not necessarily a link that belongs: 62 translated
// posts ended their argument with `](/beta)`, so a German reader finished a
// German article and landed on the English signup page. check-links above sees
// nothing wrong — the target exists. Only the language is wrong.
{
  const SRC = resolve(__dirname, "..", "src", "content");
  const LOC = new Set(["it"]); // the site speaks en (unprefixed) and it, since 14/12/2026
  const offenders = [];
  const walk = (d) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const full = join(d, e.name);
      if (e.isDirectory()) { walk(full); continue; }
      if (!/\.mdx?$/.test(e.name)) continue;
      const parts = e.name.split(".");
      const loc = parts.length >= 3 ? parts[parts.length - 2] : null;
      if (!loc || !LOC.has(loc)) continue; // default-locale file: root links are right
      const text = readFileSync(full, "utf8");
      for (const m of text.matchAll(/\]\((\/[a-z0-9/#-]*)\)/g)) {
        const first = m[1].replace(/^\//, "").split("/")[0];
        if (!LOC.has(first)) offenders.push(`${e.name} → ${m[1]}`);
      }
    }
  };
  if (existsSync(SRC)) walk(SRC);
  if (offenders.length) {
    failed = true;
    console.error(`\n✗ ${offenders.length} link(s) in localized content point at the default locale:`);
    for (const o of offenders.slice(0, 10)) console.error(`   ${o}`);
  } else {
    console.log("Localized content: every internal link stays in its own locale.");
  }
}

// ── Outbound links must not be 404 ──────────────────────────────────────
// The gate above only ever looked at href="/…". Two dead links therefore sat
// in the footer of EVERY page for months — github.com/…/fluera_engine and
// twitter.com/fluera_app, both 404 — while this file printed green. An audit
// found them; the gate could not. Two rules keep this honest and quiet:
//   · only <a href> is checked. rel="preconnect"/"dns-prefetch" hrefs are
//     connection hints, not links: fonts.googleapis.com answers 404 on its
//     bare origin and that is correct behaviour, not a defect.
//   · only 404/410 fails. doi.org resolves to Wiley and Taylor & Francis,
//     which answer 403 to any bot while working fine in a browser — flagging
//     those would train everyone to ignore this chapter.
// Set CHECK_EXTERNAL=0 to skip when offline.
if (process.env.CHECK_EXTERNAL !== "0") {
  const targets = new Map(); // url -> pages carrying it
  const HINT = /rel="(?:preconnect|dns-prefetch|preload|modulepreload)"/;
  for (const file of htmlFiles) {
    const html = readFileSync(file, "utf8");
    for (const m of html.matchAll(/<a\b[^>]*>/g)) {
      if (HINT.test(m[0])) continue;
      const href = m[0].match(/href="(https?:\/\/[^"]+)"/);
      // Our own origins: stilera.app (the site), fluera.dev (redirects there).
      if (!href || /(^|\/\/|\.)(stilera\.app|fluera\.dev)\b/.test(href[1])) continue;
      targets.set(href[1], (targets.get(href[1]) ?? 0) + 1);
    }
  }
  const dead = [];
  const UA = "Mozilla/5.0 (compatible; FlueraLinkCheck/1.0)";
  await Promise.all([...targets.keys()].map(async (url) => {
    // HEAD is the fast path, never the verdict: support.google.com answers 404
    // to HEAD and 200 to GET, so a HEAD-only gate would have reported the Play
    // refund page dead on 16 pages. Any failure is re-checked with GET, and
    // only GET decides.
    const hit = async (method) => {
      const ac = new AbortController();
      const t = setTimeout(() => ac.abort(), 20000);
      try {
        const r = await fetch(url, { method, redirect: "follow", signal: ac.signal, headers: { "user-agent": UA } });
        // Only the status matters: a body left unread keeps the socket, and the
        // whole check, open for minutes after its verdict.
        await r.body?.cancel().catch(() => {});
        return r.status;
      } finally { clearTimeout(t); }
    };
    let status;
    try { status = await hit("HEAD"); } catch { status = null; }
    if (status === null || status >= 400) {
      try { status = await hit("GET"); } catch { return; } // network trouble is not a defect
    }
    if (status === 404 || status === 410) dead.push([url, status]);
  }));
  if (dead.length) {
    failed = true;
    console.error(`\n\u2717 ${dead.length} outbound link(s) answer 404/410:`);
    for (const [url, code] of dead.sort((a, b) => targets.get(b[0]) - targets.get(a[0]))) {
      console.error(`   ${String(targets.get(url)).padStart(5)} pages  ${code}  ${url}`);
    }
  } else {
    console.log(`Outbound links: ${targets.size} distinct destinations, none dead.`);
  }
}

// ── Meta descriptions must fit what Google shows ────────────────────────
// 714 of 1.371 pages shipped a description over 160 characters (median 206,
// max 423), so Google cut them mid-word. Head.astro now trims on a sentence
// boundary; this chapter stops that helper from being quietly removed.
// Entities count as ONE character: measuring the escaped attribute reports
// 16 false positives, because &#39; is five bytes and one apostrophe.
{
  const MAX = Number(process.env.DESC_MAX ?? 160);
  const unescape = (v) => v.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n))
    .replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
  const over = [];
  for (const file of htmlFiles) {
    const m = readFileSync(file, "utf8").match(/<meta name="description" content="([^"]*)"/);
    if (!m) continue;
    const len = unescape(m[1]).length;
    if (len > MAX) over.push([file.slice(DIST.length + 1), len]);
  }
  if (over.length) {
    failed = true;
    console.error(`\n\u2717 ${over.length} page(s) carry a meta description over ${MAX} characters:`);
    for (const [f, n] of over.sort((a, b) => b[1] - a[1]).slice(0, 10)) console.error(`   ${String(n).padStart(4)}  ${f}`);
  } else {
    console.log(`Meta descriptions: all ${htmlFiles.length} pages within ${MAX} characters.`);
  }
}

if (failed) process.exit(1);
console.log("✓ Every internal link and asset resolves; all page links carry the trailing slash.");
