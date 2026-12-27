#!/usr/bin/env node
/**
 * Smoke test for the built site. Run after `npm run build`.
 *
 * Since 14/12/2026 the site is the two-act home in English and Italian, plus
 * the legal texts and the 404 (tools/check-only-new-site.mjs guards that
 * nothing else comes back). This suite checks what those pages must say:
 *   - the page of the prices (/pricing/, /it/pricing/, queue 248): the app's
 *     prices (fluera_pricing.dart) in both languages, the 4 public plans, and
 *     nothing v1 doesn't ship
 *   - the home (short since 22/12/2026, queue 392): NO price on it, one band
 *     that leads to the page of the prices; the two acts, the 5 clips with
 *     their pictures, the credits, the store buttons, the computer download;
 *     every address the long home had (#penna, #prezzi, #scarica…) still lands
 *   - «What you can do» (/features/, /it/features/, queue 300): one card per
 *     row of src/data/features/catalog.ts, each with a real picture, its plan
 *     and, when it has a clip, a «Watch · N s» button that tells the true
 *     length; linked from the home, the prices page and the menus
 *   - «The method» (/method/, /it/metodo/, queue 394): six drawings that say
 *     the same thing finished and still (no JavaScript, reduced motion), the
 *     days of the app's scheduler, no promise a study has not made, the names
 *     of the authors only in the closed sources
 *   - «Help» (/help/, /it/aiuto/, queue 395): every question closed, the same
 *     in both languages; the names of buttons and rows are the ones the app
 *     shows; linked from every footer, not from the menu; and it stops being
 *     true (red) the day a store or a download opens and it still says beta
 *
 * `--dist <folder>` checks another build (used to seed defects on a copy).
 *
 * Exits 0 on success, 1 on any failure (with a list of failures).
 */
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const distAt = process.argv.indexOf("--dist");
const DIST = resolve(distAt > 0 ? process.argv[distAt + 1] : resolve(__dirname, "..", "dist"));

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

/** The page without scripts and without the marks Astro adds to every tag. */
function markupOf(html) {
  return html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/ data-astro-cid-[a-z0-9]+(?:="[^"]*")?/g, "");
}

/** What a person sees or hears of a page: the text and the spoken attributes. */
function wordsOf(markup) {
  const shown = markup.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]*>/g, " ");
  const said = [...markup.matchAll(/\s(?:alt|title|aria-label|content|placeholder)="([^"]*)"/g)].map((m) => m[1]).join(" ");
  return `${shown} ${said}`;
}

/** The length of an mp4 in seconds, read from the file itself (its mvhd box). */
function mp4Seconds(rel) {
  const file = readFileSync(resolve(DIST, rel));
  const at = file.indexOf("mvhd");
  if (at < 0) return NaN;
  const long = file[at + 4] === 1; // version 1 writes 64-bit dates and length
  const scale = file.readUInt32BE(at + (long ? 24 : 16));
  return (long ? Number(file.readBigUInt64BE(at + 28)) : file.readUInt32BE(at + 20)) / scale;
}

/** [FlueraPricing constant, value] pairs, read once below (null = unreadable). */
let appPrices = [];

console.log("Prices are the app's prices");
{
  // Since 22/12/2026 (queue 392) the prices are on their own page only. The
  // English one writes them with a dot («€19.99»), the Italian one with a comma.
  const PRICE_PAGES = [["pricing/index.html", "/en/pricing", "."], ["it/pricing/index.html", "/it/pricing", ","]];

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
    for (const [route, label, point] of PRICE_PAGES) {
      const words = fileExists(route) ? wordsOf(markupOf(read(route))) : "";
      for (const [name, v] of values) {
        const want = `€${v.toFixed(2).replace(".", point)}`;
        const ok = words.includes(want);
        check(`${label} shows ${want} (FlueraPricing.${name})`, ok, ok ? "" : `atteso ${want}, non presente nella pagina dei prezzi`);
      }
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
      download: "download", heroMark: "on one canvas", question: "Do you really know what you wrote?",
      hand: "…and your notes quiz you.", band: ["The canvas is free. Forever.", "See the prices"], features: "/features/", pricing: "/pricing/",
      oldIds: ["start", "take-notes", "one-canvas", "study", "more", "pricing", "privacy", "download", "pen", "keyboard", "transcript", "board", "slides", "web",
        "video-lectures", "cuts", "veil", "boxes", "rewrite", "where", "next-day", "tutor", "exam", "oral"] },
    { route: "it/index.html", label: "it", ovunque: "Ovunque", mentore: "Mentore", lang: 'lang="it"',
      soon: "Presto su", live: ["Disponibile su", "Scarica da"], forbidden: [/quaderno/i],
      download: "scarica", heroMark: "in un canvas solo", question: "Sai davvero quello che hai scritto?",
      hand: "…e gli appunti ti interrogano.", band: ["Il canvas è gratis. Per sempre.", "Vedi i prezzi"], features: "/it/features/", pricing: "/it/pricing/",
      oldIds: ["inizio", "atto1", "passaggio", "atto2", "anche", "prezzi", "privacy", "scarica", "penna", "tastiera", "sbobina", "lavagna", "slide", "web",
        "videolezione", "ritagli", "velo", "riquadri", "riscrivi", "dove", "giorno-dopo", "tutor", "esame", "orale"] },
  ];
  const WORK_LABELS = [/tempo da misurare/i, /Demo da girare/i, /solo nella tela/i, /da registrare dal telefono/i, /\/_blob\//];
  for (const page of TWO_ACT) {
    const html = read(page.route);
    const markup = markupOf(html);
    const count = (marker) => (markup.match(new RegExp(`${marker}[ >=]`, "g")) || []).length;
    check(`/${page.label} home declares its language`, html.includes(page.lang));
    // 06/12/2026: the site is Stilera. 14/12/2026: the old name is no longer
    // said at all, not even «(formerly Fluera)» in the footer — «Fluera» is a
    // trademark held by others. Text and the attributes a person reads (alt,
    // title, aria-label, meta content); fluera.dev and the @font-face families
    // are not the name. Structured data is checked by check-only-new-site.
    const words = wordsOf(markup);
    const oldName = words.match(/Fluer\w*/g) || [];
    check(`/${page.label} home says Stilera and never «Fluera»`, oldName.length === 0,
      `${oldName.length}× ${oldName.slice(0, 4).join(", ")}`);
    // 22/12/2026, Lorenco: «magari i prezzi in un'altra pagina». The home says
    // the canvas is free and leads there; no amount is written on it.
    const amounts = words.match(/[€$£]\s?\d[\d.,]*|\d[\d.,]*\s?(?:€|\$|£|euros?\b|EUR\b|USD\b)/gi) || [];
    check(`/${page.label} home shows no price`, amounts.length === 0, amounts.join(", "));
    // Lorenco, 22/12/2026: a short home. It had 1,703 words, now about 600;
    // under 800 is the measure he gave, so a new thing goes on «What you can do».
    const body = markup.slice(markup.indexOf("<body")).replace(/<style[\s\S]*?<\/style>/g, "")
      // The steps after a download are hidden until a file is pressed.
      .replace(/<div data-th-get-after="\w+" hidden[^>]*>[\s\S]*?<\/div>/g, "").replace(/<[^>]*>/g, " ");
    const length = body.split(/\s+/).filter((word) => /[\p{L}\d]/u.test(word)).length;
    check(`/${page.label} home stays short: under 800 words`, length > 200 && length < 800, `${length} words`);
    const bandId = page.label === "it" ? "prezzi" : "pricing";
    const band = (markup.match(new RegExp(`<section id="${bandId}"[\\s\\S]*?</section>`)) || [""])[0];
    check(`/${page.label} home: its band says the canvas is free and its button opens the page of the prices`,
      band.includes(`>${page.band[0]}</h2>`) && new RegExp(`<a class="th-btn" href="${page.pricing}"[^>]*>${page.band[1]}</a>`).test(band), band ? "" : `no section #${bandId}`);
    // The long home had one address per step; links, QR codes and the share
    // server (seed-share: /#download, /it/#scarica) still use them.
    const lostIds = page.oldIds.filter((id) => (markup.match(new RegExp(`\\sid="${id}"`, "g")) || []).length !== 1);
    check(`/${page.label} home: the ${page.oldIds.length} addresses of the long home still land, once each`, page.oldIds.length === 24 && lostIds.length === 0, lostIds.join(", "));
    // Everything taken off the home is one press away, on its own card.
    const listed = (cls, tag = "ul") => ((markup.match(new RegExp(`<${tag} class="${cls}"[\\s\\S]*?</${tag}>`)) || [""])[0].match(/<li[ >]/g) || []).length;
    const cardLinks = [...markup.matchAll(new RegExp(`<a href="${page.features}#([^"]+)"`, "g"))].map((m) => m[1]);
    const featuresRoute = `${page.features.slice(1)}index.html`;
    const cardsHtml = fileExists(featuresRoute) ? markupOf(read(featuresRoute)) : "";
    const lostCards = cardLinks.filter((id) => !cardsHtml.includes(`<li class="ft-card" id="${id}"`));
    check(`/${page.label} home: 7 ways to take notes, the review in 3 steps`, listed("th-ways") === 7 && listed("th-steps", "ol") === 3, `${listed("th-ways")} ways, ${listed("th-steps", "ol")} steps`);
    check(`/${page.label} home: its links to «What you can do» open a card that exists`, new Set(cardLinks).size >= 14 && lostCards.length === 0,
      lostCards.join(", ") || `${new Set(cardLinks).size} cards`);
    // Clips play on the home for its five scenes; without a script, or with
    // reduced motion, the picture of the same moment stands in.
    const players = [...markup.matchAll(/<video[^>]*data-th-video[^>]*>/g)].map((m) => m[0]);
    const clips = players.map((tag) => (tag.match(/data-src="(\/video\/home\/[a-z-]+\.mp4)#t=[0-9.]+"/) || [])[1]);
    const posters = players.map((tag) => (tag.match(/poster="(\/img\/home\/clips\/[a-z-]+\.webp)"/) || [])[1]);
    const missingClips = [...clips, ...posters].filter((src) => !src || !fileExists(src.slice(1)));
    check(`/${page.label} home: its 5 clips and their pictures are shipped`, new Set(clips).size === 5 && new Set(posters).size === 5 && missingClips.length === 0,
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
    // 04/12: the first screen's clip shows a genome.gov sentence (public
    // domain, credit as NHGRI asks) and a FuseSchool lecture (CC BY 3.0). The
    // other credits stand beside their clips, on «What you can do» (below).
    const credited = ["genome.gov/genetics-glossary/Mitochondria", "National Human Genome Research Institute",
      "youtube.com/watch?v=ZkqEno1r2jk", "FuseSchool", "creativecommons.org/licenses/by/3.0/"]
      .filter((s) => !markup.includes(s));
    check(`/${page.label} home credits the work of others it shows (NHGRI, FuseSchool)`,
      count("data-th-credit") === 1 && credited.length === 0, credited.join(", ") || String(count("data-th-credit")));
    // 04/12: the first screen says what Fluera is (from the lecture to the
    // exam, on one canvas) over a full canvas of the real app; the review's
    // question opens act 2 instead. The three stops jump to parts that exist.
    const h1 = (markup.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || ["", ""])[1].replace(/<[^>]+>/g, "");
    check(`/${page.label} home: the title is the category and the path`, h1.includes(page.heroMark) && h1.includes(page.hand) && !h1.includes("?"), h1.trim().slice(0, 80));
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
    // Lorenco, 25/12/2026: one downloads from the site, Discord is a community.
    // Until a door of DOWNLOADS (site.ts) opens, four stores «soon» that stay on
    // the page; from then on a tile for each device, and a link only where there
    // is something to install.
    const { DOWNLOADS } = await import("../src/lib/site.ts");
    const doors = Object.values(DOWNLOADS).filter(Boolean).map((door) => door.url).sort();
    const hrefs = (re) => [...html.matchAll(re)].map((m) => m[1].replace(/&amp;/g, "&")).sort();
    const soon = hrefs(/<a class="th-store"[^>]*href="([^"]*)"/g);
    const tiles = hrefs(/<a class="th-get-tile"[^>]*href="([^"]*)"/g);
    const buttons = hrefs(/<a class="th-get-btn"[^>]*href="([^"]*)"/g);
    // Every computer file has its steps for the moment it is pressed, and they
    // lead to the help (Lorenco, 25/12/2026).
    const files = ["windows", "macos", "linux"].filter((id) => DOWNLOADS[id]);
    const steps = [...html.matchAll(/<div data-th-get-after="(\w+)" hidden[^>]*>([\s\S]*?)<\/div>/g)];
    check(`/${page.label} home: each computer file says what to do once pressed`,
      steps.map((m) => m[1]).join() === files.join()
        && steps.every((m) => (m[2].match(/<li/g) || []).length >= 2 && /href="\/(help|it\/aiuto)\/#computer"/.test(m[2])),
      `${files.length} files, ${steps.length} with steps`);
    const waiting = (html.match(/<span class="th-get-tile th-get-soon"/g) || []).length;
    check(`/${page.label} home: what can be installed is exactly what site.ts says, https only`,
      doors.length === 0
        ? soon.length === 4 && soon.every((u) => u === `#${page.download}`) && tiles.length + buttons.length === 0
        : soon.length === 0 && tiles.join() === doors.join() && buttons.join() === doors.join()
          && tiles.length + waiting === 5 && doors.every((u) => /^https:\/\//.test(u)),
      `${doors.length} open, ${tiles.length} tiles, ${buttons.length} buttons, ${soon.length} soon, ${waiting} waiting`);
  }
}

console.log("\nThe page that compares the plans (queue 248)");
{
  // Since 22/12/2026 (queue 392) it is the only place with the prices, so it
  // also says what the home's cards said: the saving, the trial, the tax, how
  // to cancel.
  // Lorenco, 16/12/2026: «e anche una pagina che confronta i piani!». It
  // reuses /pricing/ and /it/pricing/ (retired on 14/12, see
  // check-only-new-site.mjs) and must say what the home and the app say.
  const eur = Object.fromEntries(appPrices);
  // The two savings are worked out from the app's prices, not copied here.
  const saving = (eur.iaMonthlyEur * 12 - eur.iaAnnualEur).toFixed(2);
  const together = (eur.cloudAnnualEur + eur.iaAnnualEur - eur.cloudIaAnnualEur).toFixed(2);
  const MOVED_EN = [`save €${saving}`, `save €${together}`, "60 GB at €", "with 60 GB €", "Try 14 days free", "Prices include VAT", "You cancel from Google Play or the App Store"];
  const MOVED_IT = [`risparmi €${saving.replace(".", ",")}`, `risparmi €${together.replace(".", ",")}`, "60 GB a €", "con 60 GB €", "Prova 14 giorni gratis", "Prezzi IVA inclusa", "Si disdice da Google Play o dall’App Store"];
  const PAGES = [
    { route: "pricing/index.html", home: "index.html", href: "/pricing/", label: "en", lang: 'lang="en"', ovunque: "Anywhere", mentore: "Mentor",
      faqNew: "Do I need Anywhere to have my canvases on all my devices?",
      moved: MOVED_EN },
    { route: "it/pricing/index.html", home: "it/index.html", href: "/it/pricing/", label: "it", lang: 'lang="it"', ovunque: "Ovunque", mentore: "Mentore",
      faqNew: "Serve Ovunque per avere i canvas su tutti i dispositivi?",
      moved: MOVED_IT },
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
    const words = wordsOf(markup);
    const notMoved = page.moved.filter((s) => !words.includes(s));
    check(`/${page.label}/pricing says what the home no longer says (saving, 60 GB, 14-day trial, VAT, cancelling)`, notMoved.length === 0, notMoved.join(", "));
    // «Prices» leads here from every menu and footer, this page's own too: it
    // used to go back to the home's section.
    const doors = [page.home, page.route, page.route.replace("pricing/", "features/")].map((route) => {
      const html = markupOf(read(route));
      const all = [...html.matchAll(/<a [^>]*href="([^"]*)"[^>]*>\s*(?:Pricing|Prezzi)\s*<\/a>/g)].map((m) => m[1]);
      return { route, all, ok: all.length === 2 && all.every((href) => href === page.href) };
    });
    check(`/${page.label}: «${page.label === "it" ? "Prezzi" : "Pricing"}» in the menu and the footer of the 3 pages opens the page of the prices`,
      doors.every((d) => d.ok), doors.filter((d) => !d.ok).map((d) => `${d.route}: ${d.all.join(" ") || "none"}`).join("; "));
  }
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
  const withClip = catalog.split(/\{\s*id:/).slice(1).filter((row) => /\bclip:\s*"/.test(row)).map((row) => row.match(/"([a-z0-9-]+)"/)[1]);
  check("the features catalog has the clips the long home showed", withClip.length >= 21, `${withClip.length} clips`);
  const PAGES = [
    { route: "features/index.html", home: "index.html", pricing: "pricing/index.html", href: "/features/", priceHref: "/pricing/", label: "en", lang: 'lang="en"', ai: null },
    { route: "it/features/index.html", home: "it/index.html", pricing: "it/pricing/index.html", href: "/it/features/", priceHref: "/it/pricing/", label: "it", lang: 'lang="it"', ai: /\bAI\b/ },
  ];
  for (const page of PAGES) {
    const ok = fileExists(page.route);
    check(`/${page.label}/features is a page in its language`, ok && read(page.route).includes(page.lang) && read(page.route).includes("<h1"));
    if (!ok) continue;
    const markup = markupOf(read(page.route));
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
    // Queue 392: the clips of the long home play here, on a press. The button
    // tells how long the clip is, and the file is asked, not the source.
    const watch = cards.map((m) => ({ id: m[1], tag: (m[0].match(/<a class="ft-watch"[\s\S]*?<\/a>/) || [""])[0] })).filter((c) => c.tag);
    const offClip = watch.filter(({ tag }) => {
      const src = (tag.match(/href="\/(video\/home\/[a-z-]+\.mp4)"/) || [])[1];
      const told = Number((tag.match(/data-ft-watch-text[^>]*>[^<]*?(\d+) s</) || [])[1]);
      return !src || !fileExists(src) || !(Math.abs(told - mp4Seconds(src)) <= 0.51) || !/data-alt="[^"]{20,}"/.test(tag);
    });
    const noClip = withClip.filter((id) => !watch.some((c) => c.id.endsWith(id)));
    check(`/${page.label}/features: every clip has its button, with the true length of the file and words for it`,
      watch.length === withClip.length && noClip.length === 0 && offClip.length === 0, [...noClip, ...offClip.map((c) => c.id)].join(", ") || `${watch.length} clips`);
    const eager = markup.match(/<video[\s>]|(?:poster|src)="\/video\/[^"]*"/g) || [];
    check(`/${page.label}/features: no clip is in the page before the press`, eager.length === 0, eager.slice(0, 3).join(", "));
    // The work of others is credited on the card that shows it (CC BY asks so).
    const uncredited = [["web", ["Andrei Savitsky", "creativecommons.org/licenses/by/4.0/", "Volker Brinkmann", "creativecommons.org/licenses/by/2.5/", "en.wikipedia.org/wiki/Phagocytosis", "creativecommons.org/licenses/by-sa/4.0/"]],
      ["video-corner", ["svs.gsfc.nasa.gov/10501", "NASA/Goddard Space Flight Center"]]]
      .flatMap(([id, names]) => {
        const card = (cards.find((m) => m[0].includes(`id="web-${id}"`)) || [""])[0];
        return names.filter((name) => !card.includes(name)).map((name) => `${id}: ${name}`);
      });
    check(`/${page.label}/features credits the work of others beside its clip (Savitsky, Brinkmann, Wikipedia, NASA)`, uncredited.length === 0, uncredited.join(", "));
    const words = wordsOf(markup);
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
    check(`/${page.label} home links «What you can do» at the end of the scenes`, fromHome === 1, `${fromHome}×`);
    const navAndFoot = (homeHtml.match(new RegExp(`<a href="${page.href}"[\\s>]`, "g")) || []).length - fromHome;
    check(`/${page.label} home has «What you can do» in the menu and the footer`, navAndFoot >= 2, `${navAndFoot}×`);
    check(`/${page.label}/pricing links «What you can do»`, fileExists(page.pricing) && read(page.pricing).includes(`href="${page.href}"`));
  }
}

console.log("\nThe method (queue 394)");
{
  // Lorenco, 22/12/2026: a page with the method, for a student who knows no
  // psychology. The days are bound to the app's scheduler by
  // public_truth_gate.dart (P6); here: what the built page shows and says.
  const DAYS = resolve(__dirname, "..", "src", "data", "method", "reviews.json");
  const waits = existsSync(DAYS) ? JSON.parse(readFileSync(DAYS, "utf8")).waits : {};
  // Drawing 4 as served: the note had stayed, had stayed, had not.
  const story = ["", "S", "SS", "SSN"].map((key) => waits[key]);
  const KEYS = ["forget", "recall", "palace", "when", "sure", "rehearsal"];
  const PAGES = [
    { route: "method/index.html", home: "index.html", href: "/method/", price: "/pricing/", label: "en", lang: 'lang="en"', word: "Method", mentor: "With Mentor", free: "Free",
      honest: "Stilera as a whole has never been tested in a study", canvas: "has not been shown", others: ["index.html", "features/index.html", "pricing/index.html"] },
    { route: "it/metodo/index.html", home: "it/index.html", href: "/it/metodo/", price: "/it/pricing/", label: "it", lang: 'lang="it"', word: "Metodo", mentor: "Con Mentore", free: "Gratis",
      honest: "Stilera nel suo insieme non è mai stata messa alla prova in uno studio", canvas: "non è dimostrato", others: ["it/index.html", "it/features/index.html", "it/pricing/index.html"] },
  ];
  check("the days of the method page are readable (reviews.json)", story.every((d) => Number.isInteger(d) && d > 0), story.join(", "));
  for (const page of PAGES) {
    const at = `/${page.label}: «${page.word}»`;
    const ok = fileExists(page.route);
    check(`${at} is a page in its language`, ok && read(page.route).includes(page.lang) && read(page.route).includes("<h1"));
    if (!ok) continue;
    const markup = markupOf(read(page.route));
    const chapters = [...markup.matchAll(/<section id="([^"]+)"[^>]*data-method-chapter="([a-z]+)"[\s\S]*?<\/section>/g)].map((m) => ({ id: m[1], key: m[2], html: m[0] }));
    check(`${at} has its 6 chapters, in order`, chapters.map((c) => c.key).join() === KEYS.join(), chapters.map((c) => c.key).join(", "));
    const jumps = [...((markup.match(/<nav class="[^"]*mt-index[\s\S]*?<\/nav>/) || [""])[0]).matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
    check(`${at}: the index jumps to the 6 chapters`, jumps.length === 6 && jumps.join() === chapters.map((c) => c.id).join(), jumps.join(", "));

    // Without JavaScript the drawing is there, finished, with words that say
    // the same thing; the button and the answers appear with the script only.
    const notFinished = chapters.filter((c) => !/<figure[^>]*data-step="3"/.test(c.html)).map((c) => c.key);
    check(`${at}: every drawing is served finished, for who has no JavaScript or no motion`, notFinished.length === 0, notFinished.join(", "));
    const mute = chapters.filter((c) => !/role="img" aria-label="[^"]{120,}"/.test(c.html)).map((c) => c.key);
    check(`${at}: every drawing is also said in words`, mute.length === 0, mute.join(", "));
    const steps = chapters.filter((c) => (c.html.match(/data-mt-step[ >]/g) || []).length !== 3 || !/<button[^>]*data-mt-ctl[^>]* hidden/.test(c.html)).map((c) => c.key);
    check(`${at}: every drawing has 3 steps and its stop/replay button`, steps.length === 0, steps.join(", "));
    const noPicture = chapters.filter((c) => {
      const [img = ""] = c.html.match(/<img[^>]*>/) || [];
      const src = (img.match(/src="\/([^"]+)"/) || [])[1];
      return !src || !fileExists(src) || !/alt="[^"]{30,}"/.test(img) || !/width="\d+"/.test(img) || !/height="\d+"/.test(img);
    }).map((c) => c.key);
    check(`${at}: every chapter shows the app, in a picture that exists, with words for it`, noPicture.length === 0, noPicture.join(", "));

    // Which chapter needs Mentor (the exam and the oral), said on the chapter.
    const plans = chapters.map((c) => (c.html.match(/<span class="ft-pill ft-pill-(free|mentor)">([^<]+)<\/span>/) || []).slice(1).join(":"));
    const want = KEYS.map((key) => (key === "sure" || key === "rehearsal" ? `mentor:${page.mentor}` : `free:${page.free}`));
    check(`${at}: the exam and the oral say «${page.mentor}», the rest «${page.free}»`, plans.join() === want.join(), plans.join(", "));

    const hops = [...((chapters.find((c) => c.key === "when")?.html.match(/data-mt-hops[\s\S]*?<\/div>/) || [""])[0]).matchAll(/<em>(\d+)<\/em>/g)].map((m) => Number(m[1]));
    check(`${at}: the days of drawing 4 are the scheduler's`, hops.length === 4 && hops.join() === story.join(), `${hops.join(", ")} (reviews.json ${story.join(", ")})`);

    // Words. The sources are apart: authors and studies are named there only.
    const sources = (markup.match(/<details[^>]*data-method-sources[\s\S]*?<\/details>/) || [""])[0];
    check(`${at}: the sources are there, closed`, sources !== "" && !/^<details[^>]*\sopen/.test(sources) && (sources.match(/<cite>/g) || []).length === 9);
    const text = wordsOf(markup.slice(markup.indexOf("<body")).replace(sources, ""));
    const authors = [...new Set([...sources.matchAll(/<cite>[\s\S]*?<\/cite>/g)].flatMap((m) => m[0].replace(/<[^>]*>/g, "").match(/\p{Lu}\p{Ll}{3,}(?=, \p{Lu}\.)/gu) || []))];
    const named = [...authors, "Ebbinghaus", "Cicero"].filter((name) => text.includes(name));
    check(`${at}: the authors are named in the sources only`, authors.length >= 15 && named.length === 0, named.join(", ") || `${authors.length} names`);
    check(`${at}: «FSRS» is said once, outside the sources`, (text.match(/FSRS/g) || []).length === 1, `${(text.match(/FSRS/g) || []).length}×`);
    const flat = text.replace(/\s+/g, " ");
    check(`${at} says what has not been proven (the whole, and the canvas as a palace)`, flat.includes(page.honest) && flat.includes(page.canvas));
    const all = wordsOf(markup.slice(markup.indexOf("<body")));
    const promises = all.match(/\d+\s?%|scientific(?:ally|amente)|(?:clinically|proven to)|provato dalla scienza|(?:pi[uù]|more) (?:potente|powerful)|raddoppi\w*|\d+ (?:volte|times) (?:di più|meglio|more|better)/gi) || [];
    check(`${at}: no percentage, no «scientifically proven», nothing more powerful`, promises.length === 0, promises.join(", "));
    const wrongWords = all.match(/Fluer\w*|\/\s?30\b|trentesim\w*|notebook|quadern\w*|assistent\w*|assistant\w*/gi) || [];
    check(`${at} says Stilera and canvas, no grade out of 30`, wrongWords.length === 0, wrongWords.slice(0, 4).join(", "));
    if (page.label === "it") check(`${at}: «IA», never «AI»`, !/\bAI\b/.test(all));
    const holes = all.match(/\{[a-z]\w*\}/g) || [];
    check(`${at}: no hole left in the words`, holes.length === 0, holes.join(", "));

    // Lorenco: «Metodo» in the menu, and one short link from the home.
    const door = new RegExp(`<a [^>]*href="${page.href}"[^>]*>\\s*${page.word}\\s*</a>`, "g");
    const doors = [...page.others, page.route].map((route) => [route, (markupOf(read(route)).match(door) || []).length]).filter(([, n]) => n !== 2);
    check(`${at} is in the menu and the footer of the 4 pages`, doors.length === 0, doors.map(([route, n]) => `${route} ${n}×`).join(", "));
    const fromHome = (markupOf(read(page.home)).match(new RegExp(`href="${page.href}(?:#[^"]*)?"`, "g")) || []).length - 2;
    check(`/${page.label} home leads to the method with one short link`, fromHome === 1, `${fromHome}×`);
    const prices = [...markup.matchAll(/<a [^>]*href="([^"]*)"[^>]*>\s*(?:Pricing|Prezzi)\s*<\/a>/g)].map((m) => m[1]);
    check(`${at}: its two «Prezzi / Pricing» open the page of the prices`, prices.length === 2 && prices.every((href) => href === page.price), prices.join(", "));
  }
}

console.log("\nHelp (queue 395)");
{
  // Lorenco, 22/12/2026: short answers, each one checked in the app. The names
  // of buttons and rows are quoted in the copy and bold on the page
  // (HelpPage.astro): here they are looked up in the app's own texts, so a
  // renamed button turns this red instead of sending a student to look for it.
  const { DOWNLOADS_OPEN } = await import("../src/lib/site.ts");
  const { KNOWN_PROBLEMS } = await import("../src/data/help/known-problems.ts");
  const PAGES = [
    { route: "help/index.html", href: "/help/", label: "en", lang: 'lang="en"', word: "Help", price: "/pricing/", remove: "/legal/delete-account/en/",
      footers: ["index.html", "features/index.html", "method/index.html", "pricing/index.html", "help/index.html"] },
    { route: "it/aiuto/index.html", href: "/it/aiuto/", label: "it", lang: 'lang="it"', word: "Aiuto", price: "/it/pricing/", remove: "/legal/delete-account/",
      footers: ["it/index.html", "it/features/index.html", "it/metodo/index.html", "it/pricing/index.html", "it/aiuto/index.html"] },
  ];
  const shapes = [];
  for (const page of PAGES) {
    const at = `/${page.label}: «${page.word}»`;
    const ok = fileExists(page.route);
    check(`${at} is a page in its language`, ok && read(page.route).includes(page.lang) && read(page.route).includes("<h1"));
    if (!ok) continue;
    const markup = markupOf(read(page.route));
    const main = markup.slice(markup.indexOf("<main"), markup.indexOf('<footer class="ft-footer"'));
    const groups = [...main.matchAll(/<section id="[^"]+" class="hp-group"[\s\S]*?<\/section>/g)].map((m) => (m[0].match(/<details\b/g) || []).length);
    shapes.push(groups.join());
    const details = [...main.matchAll(/<details\b([^>]*)>([\s\S]*?)<\/details>/g)];
    const badOnes = details.filter((d) => /\sopen\b/.test(d[1]) || !/\sid="[a-z-]+"/.test(d[1]) || !/<summary[^>]*>[^<]{6,}<\/summary>/.test(d[2]) || wordsOf(d[2]).length < 60);
    check(`${at}: its questions are closed, each with an address and an answer`, details.length >= 14 && badOnes.length === 0, `${details.length} questions, ${badOnes.length} wrong`);
    check(`${at}: three steps to begin`, ((main.match(/<ol class="hp-steps"[\s\S]*?<\/ol>/) || [""])[0].match(/<h3/g) || []).length === 3);

    const wanted = [page.remove, page.price, "mailto:support@stilera.app", "https://discord.gg/xxp9XjX2Ed", "https://play.google.com/store/account/subscriptions", "https://apps.apple.com/account/subscriptions"];
    const absent = wanted.filter((href) => !main.includes(`href="${href}"`));
    check(`${at} leads to the prices, the account page, the email, Discord and the stores' subscriptions`, absent.length === 0, absent.join(", "));

    const arb = JSON.parse(readFileSync(resolve(__dirname, "..", "..", "fluera_engine", "lib", "src", "l10n", "arb", `app_${page.label}.arb`), "utf8"));
    const plain = (s) => s.replace(/&#39;|&apos;|’/g, "'").replace(/&amp;/g, "&").trim();
    const shown = new Set(Object.entries(arb).filter(([k, v]) => !k.startsWith("@") && typeof v === "string").map(([, v]) => plain(v)));
    const names = [...main.matchAll(/<b class="hp-ui"[^>]*>[«“]([^<]*)[»”]<\/b>/g)].map((m) => plain(m[1]));
    const unknown = [...new Set(names)].filter((name) => !shown.has(name));
    check(`${at}: every button and row it names exists in the app`, names.length >= 20 && unknown.length === 0, unknown.join(", ") || `${names.length} names`);

    const text = wordsOf(main);
    const wrong = text.match(/Fluer\w*|notebook|quadern\w*|assistent\w*|assistant\w*|[€$]\s?\d|\d\s?€|\]\(|\{\w+\}/gi) || [];
    check(`${at}: no price, no old name, no unfinished link`, wrong.length === 0, wrong.slice(0, 4).join(", "));
    if (page.label === "it") check(`${at}: «IA», never «AI»`, !/\bAI\b/.test(text));

    // What does not work yet (queue 473): every problem of the list is on the
    // page with what to do meanwhile, under the build it is about; an empty
    // list leaves nothing behind. No date is promised and no job is named.
    const list = KNOWN_PROBLEMS.problems.map((p) => p[page.label]);
    const known = page.label === "it"
      ? { id: "problemi-noti", meanwhile: "Intanto:", report: "«Segnala un problema»" }
      : { id: "known-problems", meanwhile: "Meanwhile:", report: "“Report a problem”" };
    const group = (main.match(new RegExp(`<section id="${known.id}"[\\s\\S]*?<\\/section>`)) || [""])[0];
    const linked = main.includes(`href="#${known.id}"`);
    if (list.length === 0) check(`${at}: no known problems, no empty group and no link to it`, group === "" && !linked);
    else {
      const rows = [...group.matchAll(/<details\b([^>]*)>([\s\S]*?)<\/details>/g)];
      const poor = list.filter((p) => {
        const row = rows.find((r) => r[1].includes(`id="${p.id}"`));
        const paragraphs = row ? [...row[2].matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map((m) => wordsOf(m[1]).trim()) : [];
        return paragraphs.length !== 2 || paragraphs[0].length < 40 || !paragraphs[1].startsWith(known.meanwhile) || paragraphs[1].length < 40;
      });
      check(`${at}: 1–8 known problems, each with what happens and what to do meanwhile`, linked && list.length <= 8 && rows.length === list.length && poor.length === 0, poor.map((p) => p.id).join(", ") || `${rows.length} problems`);
      const said = wordsOf(group);
      check(`${at}: the known problems say which build they are about, and where to report another`, said.includes(`${KNOWN_PROBLEMS.version} (build ${KNOWN_PROBLEMS.build})`) && said.includes(known.report));
      const promised = said.match(/\b20\d\d\b|\b(?:presto|prossim\w+|soon|next (?:version|week|build)|gennaio|febbraio|marzo|January|February|March)\b|\b(?:lavoro|job|queue|coda) \d+/gi) || [];
      check(`${at}: the known problems promise no date and name no job`, promised.length === 0, promised.join(", "));
    }

    // Once something can be installed from the site, Discord is no longer the way.
    const how = (main.match(/<details id="beta"[\s\S]*?<\/details>/) || [""])[0];
    check(`${at}: how to install is what the site offers today`, how !== "" && DOWNLOADS_OPEN === /href="[^"]*#(download|scarica)"/.test(how));

    const door = new RegExp(`<a [^>]*href="${page.href}"[^>]*>\\s*${page.word}\\s*</a>`, "g");
    const doors = page.footers.filter((route) => {
      const html = markupOf(read(route));
      const foot = html.slice(html.lastIndexOf("<footer"));
      return (foot.match(door) || []).length !== 1 || (html.match(door) || []).length !== 1;
    });
    check(`${at} is in the footer of the 5 pages, and not in the menu`, doors.length === 0, doors.join(", "));
  }
  check("«Help» asks the same questions in both languages", shapes.length === 2 && shapes[0] === shapes[1], shapes.join(" / "));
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
