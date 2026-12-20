#!/usr/bin/env node
/**
 * Smoke test for the built site. Run after `npm run build`.
 *
 * Verifies:
 *   - Key routes are emitted (EN root, IT root, pricing, feature pages)
 *   - V1 content landed correctly (Exam Session pillar, Free/Cloud/IA/Cloud + IA pricing)
 *   - Hidden Education tier is actually hidden everywhere visible
 *   - Sitemap-index exists (i18n routing healthy)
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

function hasFaqSurface(html) {
  return html.includes("<details") && html.includes("FAQPage");
}

console.log("Routes emitted");
const ROUTES = [
  "index.html",
  "pricing/index.html",
  "features/index.html",
  "features/exam-session/index.html",
  "features/atlas/index.html",
  "features/reflow/index.html",
  "features/cross-zone-bridges/index.html",
  "it/index.html",
  "it/pricing/index.html",
  "it/features/exam-session/index.html",
  "ja/features/atlas/index.html",
  "de/pricing/index.html",
  "ko/index.html",
  "ko/pricing/index.html",
  "ko/features/index.html",
  "hi/index.html",
  "hi/pricing/index.html",
  "hi/features/index.html",
  "pl/index.html",
  "pl/pricing/index.html",
  "pl/features/index.html",
  "ar/index.html",
  "ar/pricing/index.html",
  "ar/features/index.html",
  "catalogue/index.html",
  "it/catalogue/index.html",
  "ja/catalogue/index.html",
  "ar/catalogue/index.html",
  "sitemap-index.xml",
];
for (const route of ROUTES) {
  check(`/${route}`, fileExists(route));
}

console.log("\nV1 content");
{
  // The English home is the two-act home (canvas v41): the old pillar copy
  // ("Exam Session · Step 11") lives on in the 14 locales still on PremiumHome.
  const home = read("index.html");
  check("homepage pricing snapshot has the 4 public plans (Stilera/Anywhere/Mentor/Anywhere + Mentor)", hasPublicTiers(twoActPricing(home)));
  const homeDe = read("de/index.html");
  check("DE homepage pillar Exam Session present", homeDe.includes("Exam Session"));
}
{
  const pricing = read("pricing/index.html");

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
        `pricing page shows ${want} (FlueraPricing.${name})`,
        ok,
        ok ? "" : `atteso ${want}, non presente nella pagina renderizzata`,
      );
    }
  }

  check("pricing page has the 4 public plans (Stilera/Anywhere/Mentor/Anywhere + Mentor)", hasPublicTiers(pricing));
}
{
  const examEn = read("features/exam-session/index.html");
  check("EN /features/exam-session renders content",
    examEn.includes("Exam Session") && examEn.includes("Hypercorrection") && (examEn.includes("Confidence picker") || examEn.includes("confidence picker")));
}
{
  const examIt = read("it/features/exam-session/index.html");
  check("IT /features/exam-session has IT body",
    examIt.includes("Exam Session") && examIt.includes("Cosa risolve"));
}
{
  const homeKo = read("ko/index.html");
  check("KO homepage has Korean body",
    homeKo.includes("학습 공간") && homeKo.includes("Exam Session"));
  check("KO homepage uses Korean nav",
    homeKo.includes(">과학<") || homeKo.includes(">기능<"));
}
{
  const pricingKo = read("ko/pricing/index.html");
  check("KO /pricing has the 4 public plans + FAQ",
    hasPublicTiers(pricingKo, "어디서나", "멘토") && hasFaqSurface(pricingKo));
}
{
  const homeHi = read("hi/index.html");
  check("HI homepage has Hindi body",
    homeHi.includes("अध्ययन स्थान") && homeHi.includes("Exam Session"));
  check("HI homepage uses Hindi nav",
    homeHi.includes(">विज्ञान<") || homeHi.includes(">विशेषताएं<"));
}
{
  const pricingHi = read("hi/pricing/index.html");
  check("HI /pricing has the 4 public plans + FAQ",
    hasPublicTiers(pricingHi, "हर जगह", "मेंटर") && hasFaqSurface(pricingHi));
}
{
  const homePl = read("pl/index.html");
  check("PL homepage has Polish body",
    homePl.includes("Przestrzeń do nauki") && homePl.includes("Exam Session"));
  check("PL homepage uses Polish nav",
    homePl.includes(">Nauka<") || homePl.includes(">Funkcje<"));
}
{
  const pricingPl = read("pl/pricing/index.html");
  check("PL /pricing has the 4 public plans + FAQ",
    hasPublicTiers(pricingPl, "Wszędzie", "Mentor") && hasFaqSurface(pricingPl));
}
{
  const homeAr = read("ar/index.html");
  check("AR homepage has Arabic body",
    homeAr.includes("دراستك كاملة. لوحة واحدة.") && homeAr.includes("Exam Session"));
  check("AR homepage uses RTL direction",
    homeAr.includes('dir="rtl"'));
  check("AR homepage uses Arabic nav",
    homeAr.includes(">العلم<") || homeAr.includes(">الميزات<"));
}
{
  const pricingAr = read("ar/pricing/index.html");
  check("AR /pricing has the 4 public plans + FAQ",
    hasPublicTiers(pricingAr, "في كل مكان", "مُرشد") && hasFaqSurface(pricingAr));
}

console.log("\nCatalogue");
{
  const mk = read("catalogue/index.html");
  check("/catalogue renders the hero", mk.includes("Someone already worked this chapter out"));
  // The two-act home has its own header (no site nav): the nav is checked on /pricing.
  check("/catalogue is linked from the nav", read("pricing/index.html").includes('href="/catalogue/"'));
  // The page deliberately carries no catalog/usage numbers: the catalog is new and
  // any count would be a vanity claim. Guard the promise so it can't silently rot.
  check("/catalogue quotes no retention percentage",
    !/\+\s*\d+\s*%\s*(retention|retenzione)/i.test(mk));
  check("/catalogue claims no template/install/creator count",
    !/\b\d[\d,.]*\+?\s+(templates|installs|creators|students|downloads)\b/i.test(mk));
  // The marketplace creator terms are still an unreviewed draft — the page must
  // not link to them or to a content policy that isn't published.
  check("/catalogue links to no unpublished legal doc",
    !/marketplace-terms|content-policy|creator-terms/i.test(mk));
}
{
  // The section mark (the returning-page arc) is the Catalogue's identity, and
  // it must appear on the Catalogue and nowhere else — a mark that leaks onto
  // other pages stops being a section mark.
  const MARK = 'class="catalogue-mark';
  check("/catalogue carries the section mark", read("catalogue/index.html").includes(MARK));
  check("the mark stays off other pages",
    !read("index.html").includes(MARK) && !read("pricing/index.html").includes(MARK));
}
{
  const mkIt = read("it/catalogue/index.html");
  check("IT /catalogue is a real translation", !mkIt.includes("Someone already worked this chapter out"));
  check("IT /catalogue declares lang=it", mkIt.includes('lang="it"'));
}
{
  const mkAr = read("ar/catalogue/index.html");
  check("AR /catalogue renders RTL", mkAr.includes('dir="rtl"'));
}

console.log("\nEducation hidden (UI surface only)");
{
  const home = read("index.html");
  check("homepage nav has no Education link",
    !/href="\/education\/?"[^>]*>\s*Education/i.test(home));
  check("homepage pricing snapshot has no Education card",
    !/<h3[^>]*>\s*Education\s*<\/h3>/.test(home));
}
{
  const pricing = read("pricing/index.html");
  check("/pricing has no Education tier",
    !pricing.includes(">Education<"));
  check("/pricing has no Enterprise CTA",
    !/Teaching a course\?|Running a department\?/i.test(pricing));
}

console.log("\nThe plans promise only what ships in v1");
{
  // Lorenco, 2026-11-30: Time Travel is off in v1, so no plan may list it.
  // Checked at the SOURCE (the 16 pricing data files), in every script the
  // site uses: the /pricing pages also carry the site nav, which is not a plan.
  const PRICING_DIR = resolve(__dirname, "..", "src", "data", "pricing");
  const TIME_TRAVEL = /time[\s-]?travel|タイムトラベル|타임 트래블|टाइम ट्रैवल|السفر عبر الزمن|viaggio nel tempo|zeitreise/i;
  const files = readdirSync(PRICING_DIR).filter((f) => f.endsWith(".ts"));
  const listing = files.filter((f) => TIME_TRAVEL.test(readFileSync(resolve(PRICING_DIR, f), "utf8")));
  check("no plan lists Time Travel (16 pricing data files)", files.length === 16 && listing.length === 0,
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
      heroMark: "on one canvas", question: "Do you really know what you wrote?", formerly: "Stilera (formerly Fluera)" },
    { route: "it/index.html", label: "it", ovunque: "Ovunque", mentore: "Mentore", lang: 'lang="it"',
      soon: "Presto su", live: ["Disponibile su", "Scarica da"], forbidden: [/quaderno/i],
      heroMark: "in un canvas solo", question: "Sai davvero quello che hai scritto?", formerly: "Stilera (già Fluera)" },
  ];
  const WORK_LABELS = [/tempo da misurare/i, /Demo da girare/i, /solo nella tela/i, /da registrare dal telefono/i, /\/_blob\//];
  for (const page of TWO_ACT) {
    const html = read(page.route);
    const markup = html.replace(/<script[\s\S]*?<\/script>/g, "");
    const count = (marker) => (markup.match(new RegExp(`${marker}[ >=]`, "g")) || []).length;
    check(`/${page.label} home declares its language`, html.includes(page.lang));
    // 06/12/2026: the site is Stilera. The old name is said ONCE, in the footer,
    // because the stores still list the app as Fluera. Text and the attributes a
    // person reads (alt, title, aria-label, meta content); fluera.dev, the
    // JSON-LD alternateName and the @font-face families are not the name.
    const shown = markup.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]*>/g, " ");
    const said = [...markup.matchAll(/\s(?:alt|title|aria-label|content|placeholder)="([^"]*)"/g)].map((m) => m[1]).join(" ");
    const oldName = `${shown} ${said}`.match(/Fluer\w*/g) || [];
    check(`/${page.label} home says Stilera: «Fluera» only in the footer's «${page.formerly}»`,
      oldName.length === 1 && shown.includes(page.formerly), `${oldName.length}× ${oldName.slice(0, 4).join(", ")}`);
    check(`/${page.label} home has the two acts (8 + 8 steps)`, count("data-th-step") === 16, String(count("data-th-step")));
    check(`/${page.label} home has the 6 clips of «and then»`, count("data-th-vstep") === 6, String(count("data-th-vstep")));
    check(`/${page.label} home has the 4 public plans`, hasPublicTiers(twoActPricing(html), page.ovunque, page.mentore));
    const clips = [...html.matchAll(/data-src="(\/video\/home\/[a-z-]+\.mp4)#t=[0-9.]+"/g)].map((m) => m[1]);
    const missingClips = [...new Set(clips)].filter((src) => !fileExists(src.slice(1)));
    check(`/${page.label} home: every clip it names is shipped`, clips.length >= 22 && missingClips.length === 0,
      missingClips.join(", ") || `${clips.length} clips`);
    const stills = [...markup.matchAll(/<img[^>]*src="(\/img\/home\/[a-z-]+\.(?:webp|png))"/g)].map((m) => m[1]);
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
    // listing; until STORE_LINKS has the URL it says "Soon on …" and goes to /download.
    const stores = [...html.matchAll(/<a class="th-store"[^>]*href="([^"]*)"[^>]*>\s*<span class="th-store-k"[^>]*>([^<]*)</g)];
    const falseLive = stores.filter(([, href, label]) => page.live.includes(label.trim()) && !/^https:\/\//.test(href));
    const soonNotDownload = stores.filter(([, href, label]) => label.trim() === page.soon && !/\/download\/?$/.test(href));
    check(`/${page.label} home: 8 store buttons, none claims a listing it doesn't link`,
      stores.length === 8 && falseLive.length === 0 && soonNotDownload.length === 0,
      `${stores.length} buttons, ${falseLive.length} false, ${soonNotDownload.length} soon→elsewhere`);
  }
}

console.log("\nEvery other localized homepage is the premium home");
{
  // The signature badge is short and unique per locale. A locale that silently
  // falls back to English copy — or loses its translation — turns this red.
  // EN ("") and IT are the two-act home (checked above).
  const HOME_BADGE = {
    es: "TINTA → ATLAS → RECUPERACIÓN",
    "pt-br": "TINTA → ATLAS → RECUPERAÇÃO",
    fr: "ENCRE → ATLAS → RAPPEL",
    de: "TINTE → ATLAS → ABRUF",
    ja: "インク → ATLAS → 想起",
    ko: "잉크 → ATLAS → 인출",
    hi: "स्याही → ATLAS → पुनःस्मरण",
    ar: "حبر ← ATLAS ← استرجاع",
    pl: "ATRAMENT → ATLAS → PRZYWOŁANIE",
    nl: "INKT → ATLAS → OPHALEN",
    sv: "BLÄCK → ATLAS → ÅTERKALLNING",
    da: "BLÆK → ATLAS → GENKALDELSE",
    no: "BLEKK → ATLAS → GJENHENTING",
    fi: "MUSTE → ATLAS → PALAUTUS",
  };

  // Presence, not absence: each marker must be *there*, so an empty or truncated
  // page fails instead of sliding through.
  const REQUIRED = [
    ["signature flow", "signature-flow"],
    ["proof rail", "proof-rail"],
    ["single-canvas visual", 'data-media-placeholder="home-canvas-ink-loop"'],
    ["Ghost Map pillar", 'data-media-placeholder="home-ghost-loop"'],
    ["Socratic pillar", 'data-media-placeholder="home-socratic-loop"'],
    ["Fog of War pillar", 'data-media-placeholder="home-fog-loop"'],
    ["Exam Session pillar", 'data-media-placeholder="home-exam-loop"'],
    ["use-case timeline", 'id="use-case"'],
    ["platform rail", "platform-rail"],
    ["pricing preview", "pricing-preview-grid"],
  ];

  for (const [prefix, badge] of Object.entries(HOME_BADGE)) {
    const route = prefix ? `${prefix}/index.html` : "index.html";
    const label = prefix || "en";
    const html = read(route);

    const missing = REQUIRED.filter(([, marker]) => !html.includes(marker)).map(([n]) => n);
    check(`/${label} homepage carries every premium section`, missing.length === 0, missing.join(", "));

    // Four timeline cards and four signature steps — a partial render fails here.
    check(`/${label} homepage has 4 use-case steps`,
      (html.match(/timeline-card/g) || []).length === 4);
    check(`/${label} homepage has 4 signature steps`,
      (html.match(/signature-step/g) || []).length === 4);

    check(`/${label} homepage copy is localized`, html.includes(badge));

    // The retired pre-redesign grammar must not come back.
    check(`/${label} homepage carries no retired glow-orb chrome`, !html.includes("glow-orb"));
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
