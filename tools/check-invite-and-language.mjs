#!/usr/bin/env node
/**
 * The invite arrives, and the Italian home opens for Italians (queue 482),
 * measured in a real browser on the built site. Run after `npm run build`;
 * part of `npm test`.
 *   1. stilera.app in Italian → /it/, with the query and the same section;
 *      any other first language, and who picked English, stay.
 *   2. The home puts the inviter's code (`?i=`) on every Google Play link, as
 *      the `referrer` the app reads; a malformed code goes nowhere.
 *   3. An old share link lands on share.stilera.app with its code.
 *
 * While the Google Play door is closed (tools/doors.mjs) the home has no such
 * link: this server adds one to the page, so rule 2 is tested before the day
 * the store opens. Nothing leaves the machine: requests to other hosts are
 * stopped and written down.
 *
 * Needs Chrome or Chromium: CHROME_PATH, or the usual places. Without one it
 * fails: a check that did not run is not a green one.
 * `--dist <folder>` checks another build (used to seed defects on a copy).
 */
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core/lib/esm/puppeteer/puppeteer-core.js";

const here = dirname(fileURLToPath(import.meta.url));
const at = process.argv.indexOf("--dist");
const DIST = resolve(at > 0 ? process.argv[at + 1] : resolve(here, "..", "dist"));
const CHROME = [process.env.CHROME_PATH, "/usr/bin/chromium", "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium-browser",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find((path) => path && existsSync(path));
if (!existsSync(resolve(DIST, "index.html"))) {
  console.error(`✗ no built site in ${DIST}. Run \`npm run build\` first.`);
  process.exit(1);
}
if (!CHROME) {
  console.error("✗ no Chrome or Chromium found: set CHROME_PATH. The invite and the language were NOT checked.");
  process.exit(1);
}

const failures = [];
function check(label, got, wanted) {
  const ok = JSON.stringify(got) === JSON.stringify(wanted);
  console.log(`  ${ok ? "✓" : "✗"} ${label}${ok ? "" : ` (got ${JSON.stringify(got)}, wanted ${JSON.stringify(wanted)})`}`);
  if (!ok) failures.push(label);
}

const PLAY = "https://play.google.com/store/apps/details?id=com.fluera.fluera";
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml" };
const server = createServer((req, res) => {
  let file = resolve(DIST, `.${decodeURIComponent(new URL(req.url, "http://x").pathname)}`);
  if (!file.startsWith(DIST)) return res.writeHead(403).end();
  if (existsSync(file) && statSync(file).isDirectory()) file = resolve(file, "index.html");
  // Like GitHub Pages: an unknown address gets the 404 page.
  const found = existsSync(file);
  if (!found) file = resolve(DIST, "404.html");
  let body = readFileSync(file);
  if (/^(it\/)?index\.html$/.test(file.slice(DIST.length + 1)) && !body.includes(PLAY)) {
    body = Buffer.from(body.toString("utf8").replace("<footer", `<a href="${PLAY}">Google Play</a><footer`));
  }
  res.writeHead(found ? 200 : 404, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream" }).end(body);
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--no-first-run", "--disable-gpu", "--mute-audio"] });

/** Opens `route` with a browser in `lang`; `from` is a page of the site to come from. */
async function open(route, lang, { from } = {}) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  const away = [];
  const cdp = await page.createCDPSession();
  await cdp.send("Emulation.setUserAgentOverride", { userAgent: await browser.userAgent(), acceptLanguage: lang });
  await page.setRequestInterception(true);
  page.on("request", (request) => {
    if (request.url().startsWith(origin) || request.url().startsWith("data:")) return request.continue();
    away.push(request.url());
    return request.abort();
  });
  if (from) {
    await page.goto(origin + from, { waitUntil: "load" });
    await Promise.all([page.waitForNavigation({ waitUntil: "load" }), page.evaluate((to) => { window.location.href = to; }, route)]);
  } else {
    await page.goto(origin + route, { waitUntil: "load" }).catch(() => {}); // the 404 rescue leaves mid-load
  }
  return { page, away, path: () => page.url().replace(origin, ""), close: () => context.close() };
}
async function landing(label, route, lang, wanted, options) {
  const visit = await open(route, lang, options);
  // A redirect page needs a second navigation; then nothing may move any more.
  const pause = (ms) => new Promise((done) => setTimeout(done, ms));
  for (let i = 0; i < 50 && visit.path() !== wanted; i++) await pause(100);
  await pause(300);
  check(label, visit.path(), wanted);
  await visit.close();
}
const referrers = (page) => page.$$eval('a[href^="https://play.google.com/store/apps/details?"]', (links) =>
  [...new Set(links.map((a) => `${new URL(a.href).searchParams.get("id")} ${new URL(a.href).searchParams.get("referrer")}`))]);

try {
  console.log("\nThe Italian home for who has the device in Italian");
  await Promise.all([
    landing("Italian → /it/", "/", "it-IT,it,en", "/it/"),
    landing("Italian, «download» → «scarica», with the invite", "/?i=ABCD1234#download", "it-IT,it,en", "/it/?i=ABCD1234#scarica"),
    landing("Italian, a section of the study act", "/#veil", "it", "/it/#velo"),
    landing("Italian, a section with no twin", "/#_", "it", "/it/#_"),
    landing("English stays", "/?i=ABCD1234#download", "en-US,en,it", "/?i=ABCD1234#download"),
    landing("German stays, Italian second", "/", "de-DE,de,it", "/"),
    landing("English visitor on /it/ stays there", "/it/", "en-US,en", "/it/"),
    landing("Italian reading an English page goes to the English home", "/", "it-IT,it", "/", { from: "/features/" }),
    landing("Italian from an address of the old site → the same section of /it/", "/beta/", "it-IT,it", "/it/#scarica", { from: "/404-not-here/" }),
  ]);
  {
    const visit = await open("/it/?i=ABCD1234", "it-IT,it");
    const pick = (value) => Promise.all([visit.page.waitForNavigation({ waitUntil: "load" }), visit.page.select("[data-th-lang]", value)]);
    await pick("/");
    check("English picked in the footer: it stays English, the invite too", visit.path(), "/?i=ABCD1234");
    await visit.page.reload({ waitUntil: "load" });
    check("…and still after a reload", visit.path(), "/?i=ABCD1234");
    await pick("/it/");
    check("…and back to Italian", visit.path(), "/it/?i=ABCD1234");
    await visit.close();
  }

  console.log("\nThe inviter's code on the way to Google Play");
  for (const [route, lang] of [["/", "en-US"], ["/it/", "it-IT"]]) {
    for (const [label, query, wanted] of [
      ["the code", "?i=ABCD1234", "com.fluera.fluera code=ABCD1234"],
      ["the code and the lesson", "?i=ABCD1234&seed=a1b2c3d4", "com.fluera.fluera code=ABCD1234&seed=a1b2c3d4"],
      ["no invite: the link as it was", "", "com.fluera.fluera null"],
      ["a malformed code goes nowhere", "?i=a%40b.it&seed=a1b2c3d4", "com.fluera.fluera null"],
    ]) {
      const visit = await open(route + query, lang);
      check(`${route}: ${label}`, await referrers(visit.page), [wanted]);
      await visit.close();
    }
  }

  console.log("\nThe old share links");
  for (const [route, wanted] of [
    ["/i/ABCD1234", "https://share.stilera.app/i/ABCD1234"],
    ["/i/ABCD1234?seed=a1b2c3d4", "https://share.stilera.app/i/ABCD1234?seed=a1b2c3d4"],
    ["/collab/canvas_1234567890", "https://share.stilera.app/collab/canvas_1234567890"],
    ["/not-a-page/", undefined],
  ]) {
    const visit = await open(route, "it-IT");
    await new Promise((done) => setTimeout(done, 300));
    check(`${route} → ${wanted ?? "stays on the 404"}`, visit.away.filter((url) => url.includes("//share."))[0], wanted);
    await visit.close();
  }
} finally {
  await browser.close();
  server.close();
}

if (failures.length) {
  console.error(`\n✗ ${failures.length} check(s) on the invite and the language failed:`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}
console.log("\n✓ the invite keeps its code, and Italian opens in Italian.");
