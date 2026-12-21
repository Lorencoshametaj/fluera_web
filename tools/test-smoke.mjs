#!/usr/bin/env node
/**
 * Smoke test for the built site. Run after `npm run build`.
 *
 * Since 14/12/2026 the site is the two-act home in English and Italian, plus
 * the legal texts and the 404 (tools/check-only-new-site.mjs guards that
 * nothing else comes back). This suite checks what those pages must say:
 *   - the home's prices are the app's prices (fluera_pricing.dart)
 *   - the page that compares the plans (/pricing/, /it/pricing/, queue 248):
 *     same prices and plan names, linked from the home's pricing section
 *   - the 4 public plans, and nothing v1 doesn't ship
 *   - the two acts, clips, stills, credits, store buttons, computer download
 *   - «What you can do» (/features/, /it/features/, queue 300): one card per
 *     row of src/data/features/catalog.ts, each with a real picture and its
 *     plan, linked from the home, the plans page and the menus
 *
 * Exits 0 on success, 1 on any failure (with a list of failures).
 */
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(__dirname, "..", "dist");

if (!existsSync(DIST)) {
  console.error(`✗ dist/ not found at ${DIST}. Run \`npm run build\` first.`);
  process.exit(1);
}

const failures = [];
let checksRun = 0;

function check(label, ok, detail = "") {
  checksRun++;
  const icon = ok ? "✓" : "✗";
  const tail = detail ? ` (${detail})` : "";
  console.log(`  ${icon} ${label}${tail}`);
  if (!ok) failures.push(label);
}

function fileExists(rel) {
  return existsSync(resolve(DIST, rel));
}

function read(rel) {
  return readFileSync(resolve(DIST, rel), "utf8");
}

// Dal 26/10/2026 (d09e07b00) le schede si chiamano come nell'app: Fluera,
// Fluera Ovunque, Fluera Mentore, Fluera Ovunque + Mentore. «Ovunque» e
// «Mentore» si traducono (src/data/pricing/<lingua>.ts), quindi li passa chi
// chiama. Né i nomi del listino del 22/10 (Free, Cloud, Cloud + AI) né Plus e
// Pro devono tornare come nome di una scheda. Dal 06/12/2026 il sito nuovo si
// chiama Stilera e i nomi dei piani dell'app (abbonamenti_piano*) con lui.
function hasPublicTiers(html, ovunque = "Anywhere", mentore = "Mentor") {
  return ["Stilera", `Stilera ${ovunque}`, `Stilera ${mentore}`, `Stilera ${ovunque} + ${mentore}`]
      .every((tier) => html.includes(`>${tier}<`))
    && !html.includes(">Free<")
    && !html.includes(">Cloud<")
    && !html.includes(">Cloud + ")
    && !html.includes(">Plus<")
    && !html.includes(">Pro<")
    && !html.includes(">Team<")
    && !html.includes(">Education<");
}

// The two-act home's pricing section only: elsewhere on that page "Free" is a
// pill ("Free · no AI"), not the name of a plan.
function twoActPricing(html) {
  const start = html.indexOf('class="th-pricing"');
  const end = html.indexOf('class="th-privacy"', start);
  return start >= 0 && end > start ? html.slice(start, end) : "";
}

/** [FlueraPricing constant, value] pairs, read once below (null = unreadable). */
let appPrices = [];

console.log("Prices are the app's prices");
{
  // The English home writes prices with a dot («€19.99»).
  const pricing = twoActPricing(read("index.html"));

  // ⚠️ Questi due check erano `pricing.includes("€5.99")` e `("€11.99")`, cioe'
  // NUMERI SCRITTI A MANO. Il 2026-08-17 si e' scoperto che l'app era passata al
  // listino V2 il 2026-07-23 (Plus €9,99 · Pro €19,99) mentre il sito era rimasto
  // al V1 in tutte e 16 le lingue — e questa suite andava ROSSA su chiunque
  // provasse a correggerlo. Il test difendeva la divergenza invece di trovarla.
  //
  // Ora legge la FONTE UNICA, la stessa che legge `public_truth_gate.dart`:
  // se il listino cambia, il sito deve seguirlo, e nessuno deve toccare questo file.
  // 2026-10-22: il listino definitivo tiene `double` (cloudAnnualEur, …), non
  // frasi; la pagina EN li scrive col punto («€19.99»).
  const dart = resolve(
    __dirname, "..", "..",
    "fluera_engine/lib/src/paywall/fluera_pricing.dart",
  );
  const src = existsSync(dart) ? readFileSync(dart, "utf8") : null;
  const constOf = (name) => {
    const m = src && src.match(
      new RegExp(`static const double ${name} = ([0-9]+(?:\\.[0-9]+)?);`),
    );
    return m ? Number(m[1]) : null;
  };
  const names = [
    "cloudAnnualEur",
    "cloud60AnnualEur",
    "iaMonthlyEur",
    "iaAnnualEur",
    "cloudIaAnnualEur",
    "cloud60IaAnnualEur",
  ];
  const values = names.map((n) => [n, constOf(n)]);
  appPrices = values;
  const missing = values.filter(([, v]) => v === null).map(([n]) => n);

  // Fonte illeggibile ⇒ ROSSO, mai saltato in silenzio: un check che non puo'
  // misurare non e' un check superato.
  const truthOk = Boolean(src) && missing.length === 0;
  check(
    "pricing source of truth is readable (fluera_engine/…/fluera_pricing.dart)",
    truthOk,
    truthOk
      ? ""
      : src
        ? `costanti non trovate: ${missing.join(", ")}`
        : `file assente: ${dart}`,
  );

  if (truthOk) {
    for (const [name, v] of values) {
      const want = `€${v.toFixed(2)}`;
      const ok = pricing.includes(want);
      check(
        `/en home plans show ${want} (FlueraPricing.${name})`,
        ok,
        ok ? "" : `atteso ${want}, non presente nei piani della home`,
      );
    }
  }

  
}

console.log("\nThe plans promise only what ships in v1");
{
  // Lorenco, 2026-11-30: Time Travel is off in v1, so no plan may list it.
  // Checked at the SOURCE: the pricing data of the two languages the site speaks.
  const PRICING_DIR = resolve(__dirname, "..", "src", "data", "pricing");
  const TIME_TRAVEL = /time[\s-]?travel|タイムトラベル|타임 트래블|टाइम ट्रैवल|السفر عبر الزمن|viaggio nel tempo|zeitreise/i;
  const files = readdirSync(PRICING_DIR).filter((f) => f.endsWith(".ts"));
  const listing = files.filter((f) => TIME_TRAVEL.test(readFileSync(resolve(PRICING_DIR, f), "utf8")));
  check("no plan lists Time Travel (en + it pricing data)", files.length === 2 && listing.length === 0,
    listing.join(", ") || `${files.length} files`);
}

console.log("\nThe English and Italian homepages are the two-act home");
{
  // Claude Design canvas v41 (2026-11-29). Lorenco, 29/11: in public only what
  // is in a store build; the canvas's work labels never reach the site. 30/11:
  // the voice/transcript step and the web (Stilonda) step are back, each with a
  // still photo of the real app until its clip is recorded. 03/12: web has its
  // clip, and two steps are new (video lectures, the oral); a clip that shows
  // someone else's work credits it on the page (CC BY asks for it).
  const TWO_ACT = [
    { route: "index.html", label: "en", ovunque: "Anywhere", mentore: "Mentor", lang: 'lang="en"',
      soon: "Soon on", live: ["Get it on", "Download on"], forbidden: [/notebook/i],
      download: "download", heroMark: "on one canvas", question: "Do you really know what you wrote?" },
    { route: "it/index.html", label: "it", ovunque: "Ovunque", mentore: "Mentore", lang: 'lang="it"',
      soon: "Presto su", live: ["Disponibile su", "Scarica da"], forbidden: [/quaderno/i],
      download: "scarica", heroMark: "in un canvas solo", question: "Sai davvero quello che hai scritto?" },
  ];
  const WORK_LABELS = [/tempo da misurare/i, /Demo da girare/i, /solo nella tela/i, /da registrare dal telefono/i, /\/_blob\//];
  for (const page of TWO_ACT) {
    const html = read(page.route);
    const markup = html.replace(/<script[\s\S]*?<\/script>/g, "");
    const count = (marker) => (markup.match(new RegExp(`${marker}[ >=]`, "g")) || []).length;
    check(`/${page.label} home declares its language`, html.includes(page.lang));
    // 06/12/2026: the site is Stilera. 14/12/2026: the old name is no longer
    // said at all, not even «(formerly Fluera)» in the footer — «Fluera» is a
    // trademark held by others. Text and the attributes a person reads (alt,
    // title, aria-label, meta content); fluera.dev and the @font-face families
    // are not the name. Structured data is checked by check-only-new-site.
    const shown = markup.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]*>/g, " ");
    const said = [...markup.matchAll(/\s(?:alt|title|aria-label|content|placeholder)="([^"]*)"/g)].map((m) => m[1]).join(" ");
    const oldName = `${shown} ${said}`.match(/Fluer\w*/g) || [];
    check(`/${page.label} home says Stilera and never «Fluera»`, oldName.length === 0,
      `${oldName.length}× ${oldName.slice(0, 4).join(", ")}`);
    check(`/${page.label} home has the two acts (8 + 8 steps)`, count("data-th-step") === 16, String(count("data-th-step")));
    check(`/${page.label} home has the 6 clips of «and then»`, count("data-th-vstep") === 6, String(count("data-th-vstep")));
    check(`/${page.label} home has the 4 public plans`, hasPublicTiers(twoActPricing(html), page.ovunque, page.mentore));
    const clips = [...html.matchAll(/data-src="(\/video\/home\/[a-z-]+\.mp4)#t=[0-9.]+"/g)].map((m) => m[1]);
    const missingClips = [...new Set(clips)].filter((src) => !fileExists(src.slice(1)));
    check(`/${page.label} home: every clip it names is shipped`, clips.length >= 22 && missingClips.length === 0,
      missingClips.join(", ") || `${clips.length} clips`);
    // Queue 310: the demo video. The button is a link to a file that exists and
    // every address of the video waits in a data-* attribute; what the browser
    // really fetches is measured by check-tour-video.mjs.
    const tourFiles = [...new Set([...markup.matchAll(/"(\/video\/home\/whole-round\.[a-z0-9.]+)"/g)].map((m) => m[1]))];
    const tourLost = tourFiles.filter((src) => !fileExists(src.slice(1)));
    check(`/${page.label} home: the demo video, its poster and the ${page.label} subtitles are shipped`,
      tourFiles.length === 4 && tourFiles.includes(`/video/home/whole-round.${page.label}.vtt`) && tourLost.length === 0, tourLost.join(", ") || tourFiles.join(", "));
    const tourEager = [...html.matchAll(/([a-z-]+)="[^"]*\/whole-round\.[^"]*"/g)].map((m) => m[1]).filter((name) => !name.startsWith("data-"));
    check(`/${page.label} home: the demo video is named only by the button's link and by data-* attributes`,
      tourEager.length === 1 && tourEager[0] === "href" && html.includes('<a class="tour-btn" href="/video/home/whole-round.mp4"'), tourEager.join(", "));
    // 17/12: the header's pen became the S of the «firma» logo (/img/brand/), so the brand mark counts too.
    const stills = [...markup.matchAll(/<img[^>]*src="(\/img\/(?:home|brand)\/[a-z-]+\.(?:webp|png|svg))"/g)].map((m) => m[1]);
    const missingStills = stills.filter((src) => !fileExists(src.slice(1)));
    check(`/${page.label} home: every still it shows is shipped`, stills.length >= 2 && missingStills.length === 0,
      missingStills.join(", ") || `${stills.length} images`);
    const credited = ["creativecommons.org/licenses/by/4.0/", "Andrei Savitsky", "Volker Brinkmann", "svs.gsfc.nasa.gov/10501", "NASA/Goddard Space Flight Center",
      // 04/12: the first screen's clip shows a genome.gov sentence (public
      // domain, credit as NHGRI asks) and a FuseSchool lecture (CC BY 3.0).
      "genome.gov/genetics-glossary/Mitochondria", "National Human Genome Research Institute",
      "youtube.com/watch?v=ZkqEno1r2jk", "FuseSchool", "creativecommons.org/licenses/by/3.0/"]
      .filter((s) => !markup.includes(s));
    check(`/${page.label} home credits the work of others it shows (Savitsky, Brinkmann CC BY, NASA, NHGRI, FuseSchool)`,
      count("data-th-credit") === 3 && credited.length === 0, credited.join(", ") || String(count("data-th-credit")));
    // 04/12: the first screen says what Fluera is (from the lecture to the
    // exam, on one canvas) over a full canvas of the real app; the review's
    // question opens act 2 instead. The three stops jump to parts that exist.
    const h1 = (markup.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || ["", ""])[1].replace(/<[^>]+>/g, "");
    check(`/${page.label} home: the title is the category and the path`, h1.includes(page.heroMark) && !h1.includes("?"), h1.trim().slice(0, 80));
    const h2s = [...markup.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => m[1].replace(/<[^>]+>/g, "").trim());
    check(`/${page.label} home: act 2 opens with the review's question`, h2s.includes(page.question), h2s.slice(0, 4).join(" | "));
    const stops = [...markup.matchAll(/<li class="th-stop"[^>]*>\s*<a href="#([^"]+)"/g)].map((m) => m[1]);
    const lostStops = stops.filter((id) => !markup.includes(`id="${id}"`));
    check(`/${page.label} home: the hero's 3 stops jump to sections that exist`, stops.length === 3 && lostStops.length === 0,
      lostStops.join(", ") || `${stops.length} stops`);
    // 04/12, Lorenco: "it isn't clear the browser opens from there, nor that a
    // video plays on the canvas" → the clip shows both and the page says so.
    check(`/${page.label} home: the full canvas carries its 9 handwritten notes, the browser's and the video's among them`,
      ["pen", "keyboard", "whiteboard", "slides", "web", "transcript", "browser", "miniVideo", "videoMinute"]
        .every((spot) => markup.includes(`data-th-note="${spot}"`)), String(count("data-th-note")));
    const leaked = WORK_LABELS.filter((re) => re.test(html)).map(String);
    check(`/${page.label} home carries none of the canvas's work labels`, leaked.length === 0, leaked.join(", "));
    const wrongWords = page.forbidden.filter((re) => re.test(markup)).map(String);
    check(`/${page.label} home says canvas, never notebook`, wrongWords.length === 0, wrongWords.join(", "));
    // A store button may say "Get it on …" only when it points at a real store
    // listing; until STORE_LINKS has the URL it says "Soon on …" and goes to the
    // page's own download section (14/12/2026: there is no /download page).
    const stores = [...html.matchAll(/<a class="th-store"[^>]*href="([^"]*)"[^>]*>\s*<span class="th-store-k"[^>]*>([^<]*)</g)];
    const falseLive = stores.filter(([, href, label]) => page.live.includes(label.trim()) && !/^https:\/\//.test(href));
    const soonNotDownload = stores.filter(([, href, label]) => label.trim() === page.soon && href !== `#${page.download}`);
    check(`/${page.label} home: 8 store buttons, none claims a listing it doesn't link`,
      stores.length === 8 && falseLive.length === 0 && soonNotDownload.length === 0,
      `${stores.length} buttons, ${falseLive.length} false, ${soonNotDownload.length} soon→elsewhere`);
    // Queue 149: the computer download appears only once a file is published
    // in DESKTOP_DOWNLOADS (site.ts), and every link of it is the https file.
    const siteTs = readFileSync(resolve(__dirname, "..", "src", "lib", "site.ts"), "utf8");
    const deskBlock = (siteTs.match(/DESKTOP_DOWNLOADS[^=]*=\s*\{([\s\S]*?)\n\};/) || ["", ""])[1];
    const published = (deskBlock.match(/url:/g) || []).length;
    const deskLinks = [...html.matchAll(/<a class="th-desk-btn"[^>]*href="([^"]*)"|<span class="th-desk-item"[^>]*><a href="([^"]*)"/g)]
      .map((m) => m[1] ?? m[2]);
    const deskButtons = (html.match(/class="th-desk-btn"/g) || []).length;
    check(`/${page.label} home: computer download only for published files, https only`,
      deskBlock !== "" && deskButtons === 2 * published && deskLinks.length === 4 * published
        && deskLinks.every((u) => /^https:\/\//.test(u)),
      `${published} published, ${deskButtons} buttons, ${deskLinks.length} links`);
  }
}

console.log("\nThe page that compares the plans (queue 248)");
{
  // Lorenco, 16/12/2026: «e anche una pagina che confronta i piani!». It
  // reuses /pricing/ and /it/pricing/ (retired on 14/12, see
  // check-only-new-site.mjs) and must say what the home and the app say.
  const PAGES = [
    { route: "pricing/index.html", home: "index.html", href: "/pricing/", label: "en", lang: 'lang="en"', ovunque: "Anywhere", mentore: "Mentor",
      faqNew: "Do I need Anywhere to have my canvases on all my devices?" },
    { route: "it/pricing/index.html", home: "it/index.html", href: "/it/pricing/", label: "it", lang: 'lang="it"', ovunque: "Ovunque", mentore: "Mentore",
      faqNew: "Serve Ovunque per avere i canvas su tutti i dispositivi?" },
  ];
  // The FAQ answered as if only Anywhere synced (queue 248): the free plan
  // syncs too, up to 500 MB. The old questions must not come back.
  const FAQ_OLD = [/Does Anywhere already work across devices/i, /Ovunque funziona già fra i dispositivi/i, /Team or Education plans/i, /Piani Team o Education/i];
  for (const page of PAGES) {
    const ok = fileExists(page.route);
    check(`/${page.label}/pricing is a page in its language`, ok && read(page.route).includes(page.lang) && read(page.route).includes("<h1"));
    if (!ok) continue;
    const html = read(page.route);
    const markup = html.replace(/<script[\s\S]*?<\/script>/g, "");
    const table = (markup.match(/<table[\s\S]*?<\/table>/) || [""])[0];
    check(`/${page.label}/pricing has the 4 public plans in its table`, hasPublicTiers(table, page.ovunque, page.mentore));
    const cols = (table.match(/<th[^>]*class="cp-plan[ "]/g) || []).length;
    check(`/${page.label}/pricing table has one column per plan`, cols === 4, String(cols));
    const rows = [...table.matchAll(/<tr[^>]*>[\s\S]*?<\/tr>/g)].map((m) => m[0]).filter((tr) => tr.includes('class="cp-label"'));
    const short = rows.filter((tr) => (tr.match(/<td[^>]*class="cp-cell/g) || []).length !== 4);
    check(`/${page.label}/pricing: every row has a value for each of the 4 plans`, rows.length >= 8 && short.length === 0,
      `${rows.length} rows, ${short.length} without 4 values`);
    const shown = markup.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]*>/g, " ");
    const said = [...markup.matchAll(/\s(?:alt|title|aria-label|content|placeholder)="([^"]*)"/g)].map((m) => m[1]).join(" ");
    const oldName = `${shown} ${said}`.match(/Fluer\w*/g) || [];
    check(`/${page.label}/pricing says Stilera and never «Fluera»`, oldName.length === 0, oldName.slice(0, 4).join(", "));
    check(`/${page.label}/pricing: 500 MB for the free plan`, table.includes("500 MB"));
    const faqOk = markup.includes(page.faqNew) && FAQ_OLD.every((re) => !re.test(markup));
    check(`/${page.label}/pricing: the FAQ says the free plan syncs too`, faqOk);
    const homeHtml = read(page.home);
    check(`/${page.label} home links the page that compares the plans`, twoActPricing(homeHtml).includes(`class="th-compare" href="${page.href}"`));
  }
  // Same numbers as the app: the English page writes them with a dot.
  const en = fileExists("pricing/index.html") ? read("pricing/index.html") : "";
  for (const [name, v] of appPrices) {
    if (v === null) continue; // reported above
    const want = `€${v.toFixed(2)}`;
    check(`/en/pricing shows ${want} (FlueraPricing.${name})`, en.includes(want));
  }
  check("/en/pricing price check read the app's prices", appPrices.length === 6 && appPrices.every(([, v]) => v !== null));
}

console.log("\n«What you can do» (queue 300)");
{
  // Lorenco, 18/12/2026: «la pagina "Cosa puoi fare" con tutte le funzioni».
  // Which features and plans is bound to the app by public_truth_gate.dart
  // (P4); here: the built page shows every row, with a picture and a plan.
  const CATALOG = resolve(__dirname, "..", "src", "data", "features", "catalog.ts");
  const catalog = existsSync(CATALOG) ? readFileSync(CATALOG, "utf8") : "";
  const rowIds = [...catalog.matchAll(/\{\s*id:\s*"([a-z0-9-]+)"/g)].map((m) => m[1]);
  check("the features catalog has rows", rowIds.length >= 20, `${rowIds.length} rows`);
  const PAGES = [
    { route: "features/index.html", home: "index.html", pricing: "pricing/index.html", href: "/features/", priceHref: "/pricing/", label: "en", lang: 'lang="en"', ai: null },
    { route: "it/features/index.html", home: "it/index.html", pricing: "it/pricing/index.html", href: "/it/features/", priceHref: "/it/pricing/", label: "it", lang: 'lang="it"', ai: /\bAI\b/ },
  ];
  for (const page of PAGES) {
    const ok = fileExists(page.route);
    check(`/${page.label}/features is a page in its language`, ok && read(page.route).includes(page.lang) && read(page.route).includes("<h1"));
    if (!ok) continue;
    const markup = read(page.route).replace(/<script[\s\S]*?<\/script>/g, "");
    const cards = [...markup.matchAll(/<li class="ft-card"[^>]*id="[^"]*?-([a-z0-9-]+)"[\s\S]*?<\/li>/g)];
    const lost = rowIds.filter((id) => !cards.some((m) => m[0].match(/id="([^"]+)"/)[1].endsWith(`-${id}`)));
    check(`/${page.label}/features shows one card per catalog row`, cards.length === rowIds.length && lost.length === 0,
      `${cards.length} cards, ${rowIds.length} rows, missing ${lost.join(", ")}`);
    const noPicture = cards.filter((m) => {
      const img = m[0].match(/<img[^>]*src="([^"]+)"[^>]*alt="([^"]+)"/) || m[0].match(/<img[^>]*alt="([^"]+)"[^>]*src="([^"]+)"/);
      if (!img) return true;
      const src = img[0].match(/src="([^"]+)"/)[1];
      return !fileExists(src.replace(/^\//, ""));
    });
    check(`/${page.label}/features: every card has a picture that exists, with words for it`, cards.length > 0 && noPicture.length === 0, `${noPicture.length} without`);
    const noPlan = cards.filter((m) => !new RegExp(`<a class="ft-pill ft-pill-(free|mentor|anywhere)" href="${page.priceHref}"`).test(m[0]));
    check(`/${page.label}/features: every card names its plan, linked to the plans page`, cards.length > 0 && noPlan.length === 0, `${noPlan.length} without`);
    const shown = markup.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]*>/g, " ");
    const said = [...markup.matchAll(/\s(?:alt|title|aria-label|content|placeholder)="([^"]*)"/g)].map((m) => m[1]).join(" ");
    const words = `${shown} ${said}`;
    const oldName = words.match(/Fluer\w*/g) || [];
    check(`/${page.label}/features says Stilera and never «Fluera»`, oldName.length === 0, oldName.slice(0, 4).join(", "));
    // Queue 299 (the grade in the scale of the student's country) is not on
    // main: the oral says «an estimated grade», never out of thirty.
    const thirty = words.match(/\/\s?30\b|trentesim\w*|out of thirty/gi) || [];
    check(`/${page.label}/features: no grade out of 30`, thirty.length === 0, thirty.join(", "));
    if (page.ai) {
      const ai = words.match(page.ai) || [];
      check(`/${page.label}/features: «IA», never «AI»`, ai.length === 0, `${ai.length}×`);
    }
    const anchors = [...markup.matchAll(/<ol class="ft-index-list">([\s\S]*?)<\/ol>/g)].flatMap((m) => [...m[1].matchAll(/href="#([^"]+)"/g)].map((h) => h[1]));
    const dead = anchors.filter((a) => !markup.includes(`<section id="${a}"`));
    check(`/${page.label}/features: the index jumps to its 10 sections`, anchors.length === 10 && dead.length === 0, `${anchors.length} links, dead ${dead.join(", ")}`);
    const homeHtml = read(page.home);
    // Astro adds `data-astro-cid-…` to every tag, and the act links also carry `th-wrap`.
    const fromHome = (homeHtml.match(new RegExp(`class="[^"]*\\bth-all\\b"[^>]*><a href="${page.href}"`, "g")) || []).length;
    check(`/${page.label} home links «What you can do» after act 1, act 2 and «and then»`, fromHome === 3, `${fromHome}×`);
    const navAndFoot = (homeHtml.match(new RegExp(`<a href="${page.href}"[\\s>]`, "g")) || []).length - fromHome;
    check(`/${page.label} home has «What you can do» in the menu and the footer`, navAndFoot >= 2, `${navAndFoot}×`);
    check(`/${page.label}/pricing links «What you can do»`, fileExists(page.pricing) && read(page.pricing).includes(`href="${page.href}"`));
  }
}

console.log("\nThe legal texts the app and the stores link to");
{
  // The app, the store listings and the emails link these addresses. They are
  // the copies of the app's own texts (tools/testi_legali_sul_sito.py).
  // delete-account (21/12/2026) is the address Google Play's «Data safety»
  // links: deleting the account without the app.
  for (const doc of ["privacy", "terms", "creator-terms", "content-policy", "delete-account"]) {
    for (const [route, lang] of [[`legal/${doc}/index.html`, 'lang="it"'], [`legal/${doc}/en/index.html`, 'lang="en"']]) {
      const ok = fileExists(route);
      const html = ok ? read(route) : "";
      check(`/${route.replace(/index\.html$/, "")} is a page in its language`, ok && html.includes(lang) && html.includes("<h1"));
    }
  }
}

console.log("\nResult");
if (failures.length === 0) {
  console.log(`\n✓ All ${checksRun} smoke checks passed.`);
  process.exit(0);
} else {
  console.error(`\n✗ ${failures.length} smoke check(s) failed:`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
