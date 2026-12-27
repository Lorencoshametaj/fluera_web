#!/usr/bin/env node
/**
 * "Only the new site is online" — run after `npm run build`.
 *
 * Since 14/12/2026 the public site is ONLY the two-act home (EN at /, IT at
 * /it/) plus what it links to (the ten legal pages — since 21/12/2026 the
 * fifth document is «delete your account», the page Google Play's «Data
 * safety» links — and since 16/12/2026 —
 * queue 248 — the page that compares the plans, /pricing/ and /it/pricing/;
 * since 18/12/2026 — queue 300 — «What you can do», /features/ and /it/features/;
 * since 22/12/2026 — queue 376 — /apri/, the page the account emails open, and
 * — queue 394 — «The method», /method/ and /it/metodo/, and — queue 395 —
 * «Help», /help/ and /it/aiuto/, the support address of the two stores)
 * and the 404 page that rescues old share links. The old multi-page site (16 languages, science,
 * blog, docs…) carried the name «Fluera», a mark registered in the EU by
 * someone else, and is gone from the tracked tree. Every address it used to
 * serve now lands on the new home.
 *
 * This gate reads the BUILT site and fails when:
 *   1. any page shows «Fluera» — visible text, attributes, meta tags or
 *      JSON-LD (technical names stay: share.fluera.dev and the @fluera.dev
 *      mailboxes are lowercase, see 8) — and, since the mirror
 *      publishes every built file, any HTML, CSS, script or text file that
 *      names it in its source (comments and font names included);
 *   2. the language menu of the home, of the plans page, of «What you can do»,
 *      of «The method» or of «Help» offers anything but Italiano and English (each
 *      pointing at its own page);
 *   3. a real page exists outside the new site (anything that is not the
 *      home, one of the pages of SUBPAGES below, /apri/, a legal page or the
 *      404 must be a redirect stub) — and one of those pages is a redirect
 *      again, or its two addresses are back in the retired list (the plans
 *      page's were retired on 14/12/2026 and reused on purpose by queue 248);
 *   4. an old address (src/data/retired-paths.json, measured on the last
 *      build of the old site) does not redirect to the new home — English
 *      to /, /it/… to /it/;
 *   5. an address the app, the stores, the share pages or Flathub use does
 *      not respond;
 *   6. the 404 page lost the rescue of old share links (/s/<id>, /collab/<id>…);
 *   7. the sitemap lists anything but the two homes and the pages of SUBPAGES,
 *      EN and IT;
 *   8. the site does not live on stilera.app (queue 220, 2026-12-14): CNAME,
 *      canonical, sitemap and structured data must say https://stilera.app,
 *      and no built file may name fluera.dev except share.fluera.dev (the
 *      share server, queue 128/221), the @fluera.dev mailboxes and, in the
 *      legal pages only, the text generated from Fluera/assets/legal/ — those
 *      move with the kStileraEmailLive / kStileraSiteLive switches
 *      (tools/dominio_stilera/accendi.sh), not here. fluera.dev itself
 *      redirects to the same path on stilera.app (see
 *      tools/dominio_stilera/verifica_dominio_stilera.sh rimando);
 *   9. /apri/ (queue 376), which holds the key of a student's account after
 *      «#», could leak it or be turned against them: it must stay out of
 *      search engines, send no referrer, load nothing but its own icon, run
 *      only its own script (the CSP hash must match it), hold the verify
 *      address nowhere a scanner can follow it, and go only to the production
 *      auth server and back to the app. All 16 languages complete.
 *
 * Usage: node tools/check-only-new-site.mjs [--dist <dir>] [--retired <json>]
 * Exits 0 when clean, 1 with a defect list otherwise.
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { dirname, resolve, join, relative, sep } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const arg = (name, fallback) => {
  const i = process.argv.indexOf(name);
  return i > -1 ? resolve(process.argv[i + 1]) : fallback;
};
const DIST = arg("--dist", join(ROOT, "dist"));
const RETIRED = arg("--retired", join(ROOT, "src", "data", "retired-paths.json"));

if (!existsSync(DIST)) {
  console.error(`✗ dist/ not found at ${DIST}. Run \`npm run build\` first.`);
  process.exit(1);
}

const LEGAL_DOCS = ["privacy", "terms", "creator-terms", "content-policy", "delete-account"];

/** The page that compares the plans, EN and IT (queue 248, 16/12/2026). */
const PRICING_PAGES = ["pricing/index.html", "it/pricing/index.html"];
const PRICING_PATHS = ["/pricing/", "/it/pricing/"];
/** «What you can do», EN and IT (queue 300, 18/12/2026). */
const FEATURES_PAGES = ["features/index.html", "it/features/index.html"];
const FEATURES_PATHS = ["/features/", "/it/features/"];
/** «The method», EN and IT (queue 394, 22/12/2026): the Italian address is a word of its own. */
const METHOD_PAGES = ["method/index.html", "it/metodo/index.html"];
const METHOD_PATHS = ["/method/", "/it/metodo/"];
/** «Help», EN and IT (queue 395, 22/12/2026): the support address given to the App Store and Google Play. */
const HELP_PAGES = ["help/index.html", "it/aiuto/index.html"];
const HELP_PATHS = ["/help/", "/it/aiuto/"];
/** The pages besides the homes, each with its own language menu. */
const SUBPAGES = [
  { pages: PRICING_PAGES, paths: PRICING_PATHS, menu: "data-cp-lang", what: "the page that compares the plans (queue 248)" },
  { pages: FEATURES_PAGES, paths: FEATURES_PATHS, menu: "data-ft-lang", what: "«What you can do» (queue 300)" },
  { pages: METHOD_PAGES, paths: METHOD_PATHS, menu: "data-mt-lang", what: "«The method» (queue 394)" },
  { pages: HELP_PAGES, paths: HELP_PATHS, menu: "data-hp-lang", what: "«Help» (queue 395)" },
];
const SUB_PAGES = SUBPAGES.flatMap((s) => s.pages);
const SUB_PATHS = SUBPAGES.flatMap((s) => s.paths);

/** The page the account emails open before the app (queue 376, 22/12/2026). */
const OPEN_APP_PAGE = "apri/index.html";

/** The only real pages of the site (paths of their HTML file in dist). */
const REAL_PAGES = new Set([
  "index.html",
  "it/index.html",
  ...SUB_PAGES,
  "404.html",
  OPEN_APP_PAGE,
  ...LEGAL_DOCS.flatMap((d) => [`legal/${d}/index.html`, `legal/${d}/en/index.html`]),
]);

/**
 * Addresses that must keep responding (a file in dist). Who uses them:
 * the app (legal pages, the site root), the two stores (/help/, /it/aiuto/:
 * their support address, queue 395), the account emails (/apri/, queue
 * 376: without it the button of every email is dead), the share links already sent before
 * 21/12/2026 (/beta/, /it/beta/; the share server now goes to the home), Flathub's metainfo
 * (/docs, /contact, /flathub/*.png), Android/iOS link verification
 * (.well-known), every share card (/og/default.png) and seed-share's
 * fonts. /collab/ /s/ /u/ /i/ /c/ /r/ are answered by the 404 rescue (6).
 */
const MUST_RESPOND = [
  "index.html",
  "it/index.html",
  ...SUB_PAGES,
  "beta/index.html",
  "it/beta/index.html",
  "docs/index.html",
  "contact/index.html",
  OPEN_APP_PAGE,
  ...LEGAL_DOCS.flatMap((d) => [`legal/${d}/index.html`, `legal/${d}/en/index.html`]),
  "og/default.png",
  "fonts/Sora-Bold.woff2",
  "fonts/PlayfairDisplay-SemiBoldItalic.woff2",
  "flathub/fluera-canvas.png",
  "flathub/fluera-pdf.png",
  "flathub/fluera-gallery.png",
  ".well-known/assetlinks.json",
  ".well-known/apple-app-site-association",
  ".well-known/security.txt",
  "press/logo-full.png",
  "favicon.png",
  "favicon.ico",
  "apple-touch-icon.png",
  "site.webmanifest",
  "robots.txt",
  "sitemap-index.xml",
  "CNAME",
];

const defects = [];
const fail = (msg) => defects.push(msg);

const htmlFiles = [];
(function walk(d) {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const full = join(d, e.name);
    if (e.isDirectory()) walk(full);
    else if (e.name.endsWith(".html")) htmlFiles.push(relative(DIST, full).split(sep).join("/"));
  }
})(DIST);

const read = (rel) => readFileSync(join(DIST, rel), "utf8");

/** Target of a meta-refresh redirect stub, or null for a real page. */
function redirectTarget(html) {
  const m = html.match(/<meta\s+http-equiv="refresh"\s+content="\d+;\s*url=([^"]+)"/i);
  return m ? m[1] : null;
}

/**
 * What a visitor, a search engine or a link preview can read: the HTML with
 * styles, scripts (but NOT JSON-LD), comments and inline style attributes
 * taken out. Tags stay in on purpose — alt, title, aria-label and meta
 * content are visible too.
 */
function readableHtml(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<style\b[\s\S]*?<\/style>/gi, "")
    .replace(/<script\b(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/\sstyle="[^"]*"/gi, "");
}

const BRAND = /\bFluera\b/;

// ── 1 · «Fluera» on the pages ────────────────────────────────────────────────
const withBrand = [];
for (const rel of htmlFiles) {
  const text = readableHtml(read(rel));
  if (BRAND.test(text)) withBrand.push(rel);
}
if (withBrand.length) {
  fail(`${withBrand.length} page(s) still show «Fluera», e.g. ${withBrand.slice(0, 5).join(", ")}`);
}
// The web manifest names the site when it is installed: visible too.
// The text files a person reads too: the install name and the security contact.
for (const file of ["site.webmanifest", ".well-known/security.txt"]) {
  if (existsSync(join(DIST, file)) && BRAND.test(read(file))) fail(`${file} still names «Fluera»`);
}
// What «view source» shows: the mirror publishes every built file, so the name
// must not hide in an HTML comment, a font-family or a script either (queue
// 219, 2026-12-14: the legal pages carried it in a comment, the CSS in the
// font names). The lowercase domain is not the name: section 8 checks it.
const TEXT_FILE = /\.(html|css|js|mjs|json|xml|txt|svg|webmanifest|map)$/i;
const sourceWithBrand = [];
(function walkAll(d) {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const full = join(d, e.name);
    if (e.isDirectory()) walkAll(full);
    else if (TEXT_FILE.test(e.name) && BRAND.test(readFileSync(full, "utf8"))) {
      sourceWithBrand.push(relative(DIST, full).split(sep).join("/"));
    }
  }
})(DIST);
if (sourceWithBrand.length) {
  fail(`${sourceWithBrand.length} published file(s) name «Fluera» in their source, e.g. ${sourceWithBrand.slice(0, 5).join(", ")}`);
}

// ── 2 · language menu: Italiano and English only ─────────────────────────────
for (const home of ["index.html", "it/index.html"]) {
  if (!existsSync(join(DIST, home))) continue; // reported by 5
  const sel = read(home).match(/<select[^>]*data-th-lang[^>]*>([\s\S]*?)<\/select>/);
  if (!sel) {
    fail(`${home}: no language menu (<select data-th-lang>)`);
    continue;
  }
  const options = [...sel[1].matchAll(/<option[^>]*value="([^"]*)"[^>]*>([^<]*)<\/option>/g)]
    .map(([, value, name]) => `${name.trim()}→${value}`)
    .sort();
  const want = ["English→/", "Italiano→/it/"];
  if (options.join("|") !== want.join("|")) {
    fail(`${home}: language menu offers ${options.length} entries (${options.join(", ")}), want only ${want.join(", ")}`);
  }
}

// The pages besides the homes have their own menu: each language
// points at the same page in that language.
for (const sub of SUBPAGES) {
  for (const page of sub.pages) {
    if (!existsSync(join(DIST, page))) continue; // reported by 5
    const sel = read(page).match(new RegExp(`<select[^>]*${sub.menu}[^>]*>([\\s\\S]*?)<\\/select>`));
    if (!sel) {
      fail(`${page}: no language menu (<select ${sub.menu}>)`);
      continue;
    }
    const options = [...sel[1].matchAll(/<option[^>]*value="([^"]*)"[^>]*>([^<]*)<\/option>/g)]
      .map(([, value, name]) => `${name.trim()}→${value}`)
      .sort();
    const want = [`English→${sub.paths[0]}`, `Italiano→${sub.paths[1]}`];
    if (options.join("|") !== want.join("|")) {
      fail(`${page}: language menu offers ${options.length} entries (${options.join(", ")}), want only ${want.join(", ")}`);
    }
  }
}

// ── 3 · no real page outside the new site ────────────────────────────────────
const strayPages = [];
for (const rel of htmlFiles) {
  if (REAL_PAGES.has(rel)) continue;
  if (redirectTarget(read(rel)) === null) strayPages.push(rel);
}
if (strayPages.length) {
  fail(`${strayPages.length} page(s) of the old site are still built, e.g. ${strayPages.slice(0, 5).join(", ")}`);
}
// The pages besides the homes are real pages, not stubs: a redirect
// left in retired-paths.json (or added back) would win over them.
for (const sub of SUBPAGES) {
  for (const page of sub.pages) {
    if (existsSync(join(DIST, page)) && redirectTarget(read(page)) !== null) {
      fail(`${page} is a redirect, not ${sub.what}`);
    }
  }
}

// ── 4 · old addresses redirect to the new home ───────────────────────────────
const homeFor = (path) => (path === "/it" || path.startsWith("/it/") ? "/it/" : "/");
const landsHome = (target, path) => {
  const bare = target.split("#")[0];
  return bare === homeFor(path);
};
let retired = [];
if (!existsSync(RETIRED)) {
  fail(`retired address list not found: ${RETIRED}`);
} else {
  retired = JSON.parse(readFileSync(RETIRED, "utf8"));
  for (const sub of SUBPAGES) {
    const reused = sub.paths.filter((path) => retired.includes(path));
    if (reused.length) fail(`${reused.join(", ")} are in the retired list, but they are ${sub.what}`);
  }
  const wrong = [];
  for (const path of retired) {
    const rel = `${path.replace(/^\/|\/$/g, "")}/index.html`;
    if (!existsSync(join(DIST, rel))) {
      wrong.push(`${path} (missing)`);
      continue;
    }
    const target = redirectTarget(read(rel));
    if (target === null) wrong.push(`${path} (still a page)`);
    else if (!landsHome(target, path)) wrong.push(`${path} (→ ${target})`);
  }
  if (wrong.length) {
    fail(`${wrong.length} of ${retired.length} old addresses do not redirect to the new home, e.g. ${wrong.slice(0, 5).join(", ")}`);
  }
}
// Every redirect stub in the build, retired or not, must land on a home.
const badStubs = [];
for (const rel of htmlFiles) {
  const target = redirectTarget(read(rel));
  if (target === null) continue;
  const path = `/${rel.replace(/index\.html$/, "")}`;
  if (!landsHome(target, path)) badStubs.push(`${path} → ${target}`);
}
if (badStubs.length) {
  fail(`${badStubs.length} redirect(s) do not land on the new home, e.g. ${badStubs.slice(0, 5).join(", ")}`);
}

// ── 5 · addresses in use keep responding ─────────────────────────────────────
const missing = MUST_RESPOND.filter((rel) => !existsSync(join(DIST, rel)));
if (missing.length) fail(`${missing.length} address(es) in use do not respond: ${missing.join(", ")}`);

// ── 6 · the 404 page rescues old share links ─────────────────────────────────
if (existsSync(join(DIST, "404.html"))) {
  const page = read("404.html");
  if (!page.includes("(i|s|u|c|collab|r)") || !page.includes('"https://share.stilera.app/"')) {
    fail("404.html lost the rescue of old share links (/s/<id>, /collab/<id>… → share.stilera.app)");
  }
}

// ── 7 · the sitemap lists the homes and their pages only ─────────────────────
const sitemaps = existsSync(DIST)
  ? readdirSync(DIST).filter((f) => /^sitemap-\d+\.xml$/.test(f))
  : [];
const locs = sitemaps.flatMap((f) => [...read(f).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
const SITE_PATHS = ["/", "/it/", ...SUB_PATHS];
const extraLocs = locs.filter((l) => !SITE_PATHS.includes(new URL(l).pathname));
if (extraLocs.length) fail(`sitemap lists ${extraLocs.length} address(es) besides the two homes and the ${SUB_PATHS.length} pages of the site (${SUB_PATHS.join(", ")}), e.g. ${extraLocs.slice(0, 3).join(", ")}`);
const missingLocs = SITE_PATHS.filter((p) => !locs.some((l) => l.endsWith(p) && new URL(l).pathname === p));
if (locs.length && missingLocs.length) fail(`sitemap does not list ${missingLocs.join(", ")}`);

// ── 8 · the site lives on stilera.app ────────────────────────────────────────
const HOME = "https://stilera.app";
const cname = existsSync(join(DIST, "CNAME")) ? read("CNAME").trim() : "";
if (cname !== "stilera.app") fail(`CNAME says «${cname}», not stilera.app`);
const badLocs = locs.filter((l) => !l.startsWith(`${HOME}/`));
if (!locs.length || badLocs.length) fail(`sitemap addresses not on ${HOME}: ${badLocs.slice(0, 3).join(", ") || "(none listed)"}`);
for (const rel of ["index.html", "it/index.html", ...SUB_PAGES]) {
  if (!existsSync(join(DIST, rel))) continue;
  const html = read(rel);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? "";
  if (!canonical.startsWith(`${HOME}/`)) fail(`${rel}: canonical is «${canonical}», not on ${HOME}`);
  const ogUrl = html.match(/<meta property="og:url" content="([^"]+)"/)?.[1] ?? "";
  if (!ogUrl.startsWith(`${HOME}/`)) fail(`${rel}: og:url is «${ogUrl}», not on ${HOME}`);
  const hreflangs = [...html.matchAll(/<link rel="alternate" hreflang="[^"]+" href="([^"]+)"/g)].map((m) => m[1]);
  if (!hreflangs.length || hreflangs.some((h) => !h.startsWith(`${HOME}/`))) fail(`${rel}: hreflang not all on ${HOME}: ${hreflangs.join(", ")}`);
}
if (existsSync(join(DIST, "robots.txt")) && !read("robots.txt").includes(`Sitemap: ${HOME}/sitemap-index.xml`)) {
  fail(`robots.txt does not point at ${HOME}/sitemap-index.xml`);
}
// Every mention of the old domain, minus the three that move with their own
// switch: share.fluera.dev, a mailbox (…@fluera.dev), and the generated legal
// text (only inside legal/).
const OLD_DOMAIN = /(?<![A-Za-z0-9-])((?:[A-Za-z0-9-]+\.)*)fluera\.dev(?![A-Za-z0-9-])/g;
const oldDomain = [];
(function walkDomain(d) {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const full = join(d, e.name);
    if (e.isDirectory()) { walkDomain(full); continue; }
    if (!TEXT_FILE.test(e.name) && e.name !== "CNAME") continue;
    const rel = relative(DIST, full).split(sep).join("/");
    const text = readFileSync(full, "utf8");
    for (const m of text.matchAll(OLD_DOMAIN)) {
      const before = text[m.index - 1];
      if (m[1] === "share.") continue;
      if (m[1] === "" && before === "@") continue;
      if (m[1] === "" && rel.startsWith("legal/")) continue;
      oldDomain.push(`${rel}: ${text.slice(Math.max(0, m.index - 30), m.index + m[0].length + 10).replace(/\s+/g, " ")}`);
    }
  }
})(DIST);
if (oldDomain.length) {
  fail(`${oldDomain.length} mention(s) of fluera.dev outside share.fluera.dev, the mailboxes and the legal text, e.g.\n    ${oldDomain.slice(0, 8).join("\n    ")}`);
}

// ── 9 · /apri/, the page the account emails open ─────────────────────────────
if (existsSync(join(DIST, OPEN_APP_PAGE))) {
  const html = read(OPEN_APP_PAGE);
  const bad = (msg) => fail(`${OPEN_APP_PAGE}: ${msg}`);
  const meta = (name) => html.match(new RegExp(`<meta (?:name|http-equiv)="${name}" content="([^"]*)"`, "i"))?.[1] ?? "";
  if (!/noindex/.test(meta("robots"))) bad("no noindex");
  if (meta("referrer") !== "no-referrer") bad(`referrer is «${meta("referrer")}», not no-referrer`);

  // Its own script and no other, and the browser agrees (CSP hash).
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  const script = scripts[0]?.[2] ?? "";
  if (scripts.length !== 1 || /\bsrc=/.test(scripts[0]?.[1] ?? "")) bad(`${scripts.length} script(s), want exactly one, inline`);
  const csp = meta("Content-Security-Policy").replace(/&#39;/g, "'");
  const hash = createHash("sha256").update(script).digest("base64");
  if (!csp.startsWith("default-src 'none'")) bad("the CSP does not start from default-src 'none'");
  if (!csp.includes(`script-src 'sha256-${hash}';`)) bad("the CSP hash is not the one of the script: the browser would refuse it and the page stay empty");

  // Nothing loaded or linked besides two icons of this site. This is also what
  // keeps the verify address out of the reach of a scanner that follows links.
  const markup = html.replace(/<script\b[\s\S]*?<\/script>/gi, "");
  const urls = [...markup.matchAll(/\s(?:href|src|srcset|action|formaction|ping|poster|data)="([^"]*)"/gi)].map((m) => m[1]);
  const foreign = urls.filter((u) => u !== "/favicon.png" && u !== "/apple-touch-icon.png");
  if (foreign.length) bad(`links or loads ${foreign.join(", ")}`);
  if (/https?:\/\/|url\(|@import/i.test(markup)) bad("an address outside the script");
  if (/\.href\s*=|setAttribute|createElement|innerHTML|fetch\(|sendBeacon|XMLHttpRequest|localStorage|cookie/.test(script)) {
    bad("the script builds elements, sends or stores something: the key must not leave the page");
  }

  // Where the button goes: two fixed addresses, no other in the script.
  const VERIFY = "https://fvsctxnvvjpticathfct.supabase.co/auth/v1/verify";
  const RETURN_TO = "fluera://login-callback";
  const addresses = [...new Set([...script.matchAll(/[a-z][a-z0-9+.-]*:\/\/[^"'\s]*/gi)].map((m) => m[0]))].sort();
  if (addresses.join(" ") !== [RETURN_TO, VERIFY].sort().join(" ")) bad(`the script knows ${addresses.join(", ") || "no address"}, want only ${VERIFY} and ${RETURN_TO}`);
  // The app side of the same address (queue 151: read the source, not a copy).
  const auth = resolve(ROOT, "..", "Fluera/lib/auth/fluera_auth_service.dart");
  const inApp = existsSync(auth) ? readFileSync(auth, "utf8").match(/magicLinkRedirect = '([^']+)'/)?.[1] : undefined;
  if (inApp !== RETURN_TO) bad(`the app comes back to «${inApp ?? "(not found)"}», the page sends to ${RETURN_TO}`);
  if ((script.match(/location\.(assign|replace|href)\b/g) ?? []).length !== 1 || !/if \(!event\.isTrusted/.test(script)) {
    bad("the verify address must be opened in one place only, on a person's press (event.isTrusted)");
  }

  // The languages of the emails, each with every text.
  const EMAIL_LANGS = "ar da de en es fi fr hi it ja ko nl no pl pt sv";
  let texts = {};
  try { texts = JSON.parse(script.match(/var TEXTS = (\{.*\});/)?.[1] ?? "{}"); } catch { /* reported below */ }
  if (Object.keys(texts).sort().join(" ") !== EMAIL_LANGS) bad(`speaks «${Object.keys(texts).sort().join(" ")}», want ${EMAIL_LANGS}`);
  const wanted = Object.keys(texts.en ?? {});
  for (const [lang, t] of Object.entries(texts)) {
    const empty = wanted.filter((k) => !String(t[k] ?? "").trim());
    if (empty.length || Object.keys(t).length !== wanted.length) bad(`${lang}: texts missing or extra (${empty.join(", ") || Object.keys(t).length})`);
  }
}

// ── report ───────────────────────────────────────────────────────────────────
const real = htmlFiles.filter((rel) => redirectTarget(read(rel)) === null).length;
console.log(`only-new-site: ${htmlFiles.length} HTML files in ${relative(process.cwd(), DIST) || "."} — ${real} real page(s), ${htmlFiles.length - real} redirect(s); ${withBrand.length} show «Fluera», ${sourceWithBrand.length} name it in their source; ${retired.length} old addresses checked`);
if (defects.length) {
  for (const d of defects) console.error(`✗ ${d}`);
  process.exit(1);
}
console.log("✓ only the new site is online: two homes, the plans page, «What you can do», «The method» and «Help» EN/IT, ten legal pages, /apri/ for the emails, the 404; old addresses land on the home; it lives on https://stilera.app");
