#!/usr/bin/env node
/**
 * The demo video on the home (queue 310), measured in a real browser on the
 * built site. Run after `npm run build`; part of `npm test`.
 *
 * Why a browser: the video is 7.6 MB (webm) or 11.2 MB (mp4), and what matters
 * is the requests the page makes, not what the markup looks like. A preload,
 * a src, a poster or a script that loads «in advance» all show up here.
 *   1. The whole home scrolled top to bottom asks for nothing of the video.
 *   2. The button opens the window: webm (not mp4), subtitles in the page's
 *      language, on from the start only where the language is not the video's.
 *   3. X, Esc and a tap outside close it; the focus stays in, then goes back.
 *   4. Reduced motion: the video waits. No JavaScript: the link to the file.
 *
 * Needs Chrome or Chromium: CHROME_PATH, or the usual places. Without one it
 * fails: a check that did not run is not a green one.
 * `--dist <folder>` checks another build (used to seed defects on a copy).
 */
import { createServer } from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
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
  console.error("✗ no Chrome or Chromium found: set CHROME_PATH. The video's weight was NOT checked.");
  process.exit(1);
}

const failures = [];
function check(label, ok, detail = "") {
  console.log(`  ${ok ? "✓" : "✗"} ${label}${detail ? ` (${detail})` : ""}`);
  if (!ok) failures.push(label);
}

const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png",
  ".webp": "image/webp", ".jpg": "image/jpeg", ".mp4": "video/mp4", ".webm": "video/webm", ".vtt": "text/vtt; charset=utf-8", ".woff2": "font/woff2" };
const server = createServer((req, res) => {
  let file = resolve(DIST, `.${decodeURIComponent(new URL(req.url, "http://x").pathname)}`);
  if (!file.startsWith(DIST)) return res.writeHead(403).end();
  if (existsSync(file) && statSync(file).isDirectory()) file = resolve(file, "index.html");
  if (!existsSync(file)) return res.writeHead(404).end();
  const size = statSync(file).size;
  const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? "");
  const start = range ? Number(range[1]) : 0;
  const end = range && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  res.writeHead(range ? 206 : 200, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream", "Accept-Ranges": "bytes",
    "Content-Length": end - start + 1, ...(range && { "Content-Range": `bytes ${start}-${end}/${size}` }) });
  createReadStream(file, { start, end }).on("error", () => res.destroy()).pipe(res);
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const origin = `http://127.0.0.1:${server.address().port}`;

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--no-first-run", "--disable-gpu", "--mute-audio"] });

/** A page of its own (no cache shared), with the video's requests written down. */
async function visit(route, { width = 1180, height = 820, still = false, js = true } = {}) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  const asked = [];
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (path.includes("/whole-round.")) asked.push(path.split("whole-round.")[1]);
  });
  await page.setViewport({ width, height });
  await page.setJavaScriptEnabled(js);
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: still ? "reduce" : "no-preference" }]);
  await page.goto(origin + route, { waitUntil: "load" });
  return { page, asked, close: () => context.close() };
}
const pause = (ms) => new Promise((done) => setTimeout(done, ms));
/** Waits for a condition in the page; false, not an exception, when it never comes. */
const becomes = (page, test, ...args) => page.waitForFunction(test, { timeout: 8000, polling: 50 }, ...args).then(() => true, () => false);
const isOpen = (page) => page.$eval("[data-tour-window]", (dialog) => dialog.open);
const onButton = (page) => page.evaluate(() => document.activeElement === document.querySelector("[data-tour-open]"));

async function run() {
  for (const { route, lang } of [{ route: "/", lang: "en" }, { route: "/it/", lang: "it" }]) {
    const name = `/${lang} home`;
    const { page, asked, close } = await visit(route);

    // 1. The whole page, read to the bottom, with time for anything delayed.
    const clips = await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((done) => setTimeout(done, 60));
      }
      return performance.getEntriesByType("resource").filter((entry) => entry.name.includes("/video/home/")).length;
    });
    await pause(2500);
    check(`${name}: scrolled to the end, nothing of the demo video is fetched`, asked.length === 0, asked.join(", ") || "0 requests");
    // The same eyes must see the page's other clips, or the zero means nothing.
    check(`${name}: the check sees video requests (the clips)`, clips > 0, `${clips} clips`);

    // 2. Opening it.
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.click("[data-tour-open]");
    const plays = await becomes(page, () => {
      const video = document.querySelector("[data-tour-window] video");
      return !video.paused && video.currentTime > 0.2;
    });
    check(`${name}: the button opens the window and the video plays`, (await isOpen(page)) && plays);
    check(`${name}: it plays the webm, the mp4 is not fetched`, asked.includes("webm") && !asked.includes("mp4"), [...new Set(asked)].join(", "));
    const subtitles = asked.filter((file) => file.endsWith(".vtt"));
    const track = await page.$eval("[data-tour-window] track", (el) => ({ mode: el.track.mode, lang: el.srclang, label: el.label }));
    const wanted = lang === "en" ? "not showing" : "showing";
    check(`${name}: subtitles in the page's language, ${wanted} at opening`,
      track.lang === lang && track.label !== "" && (track.mode === "showing") === (lang !== "en") && subtitles.every((file) => file === `${lang}.vtt`)
        && (lang === "en" || subtitles.length > 0), `${track.mode}, ${subtitles.join(", ") || "file not needed yet"}`);

    // Chapters: named like the three stops, and they move the video.
    const names = await page.evaluate(() => [
      [...document.querySelectorAll(".th-stop-t")].map((el) => el.textContent.trim()),
      [...document.querySelectorAll("[data-tour-at] .tour-t")].map((el) => el.textContent.trim())]);
    check(`${name}: the 3 chapters have the names of the 3 stops`, names[1].length === 3 && names[0].join() === names[1].join(), names[1].join(" | "));
    for (const [index, second] of [[1, 30], [2, 48], [0, 0]]) {
      await (await page.$$("[data-tour-at]"))[index].click();
      const moved = await becomes(page, (i, from) => {
        const video = document.querySelector("[data-tour-window] video");
        const chapters = [...document.querySelectorAll("[data-tour-at]")];
        return !video.seeking && video.currentTime >= from && video.currentTime < from + 5
          && chapters.every((el, n) => el.hasAttribute("aria-current") === (n === i));
      }, index, second);
      check(`${name}: chapter ${index + 1} goes to ${second} s and is the one marked`, moved);
    }

    // 3. The keyboard stays in. Between the last control and the first the
    // focus may pass through the browser's own bar (body), never the page.
    const leaks = [];
    for (let i = 0; i < 24; i++) {
      await page.keyboard.press("Tab");
      const where = await page.evaluate(() => {
        const el = document.activeElement;
        return el === document.body || el.closest("[data-tour-window]") ? "" : el.outerHTML.slice(0, 80);
      });
      if (where) leaks.push(where);
    }
    check(`${name}: 24 Tabs never leave the window`, leaks.length === 0, leaks[0] ?? "");
    await page.focus("[data-tour-close]");
    await page.keyboard.press("Escape");
    const resting = () => document.querySelector("[data-tour-window] video").paused;
    check(`${name}: Esc closes it, stops the video, gives the focus back`, !(await isOpen(page)) && (await page.evaluate(resting)) && (await onButton(page)));
    await page.keyboard.press("Space");
    check(`${name}: the keyboard opens it again`, await isOpen(page));
    await page.click("[data-tour-close]");
    check(`${name}: the X closes it and gives the focus back`, !(await isOpen(page)) && (await onButton(page)));
    await page.keyboard.press("Enter");
    const box = await page.$eval("[data-tour-window] video", (el) => { const r = el.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
    await page.mouse.move(box.x, box.y);
    await page.mouse.down();
    await page.mouse.move(6, 400);
    await page.mouse.up();
    check(`${name}: a drag that starts on the video and ends outside leaves it open`, await isOpen(page));
    await page.mouse.click(6, 400);
    check(`${name}: a tap outside closes it and gives the focus back`, !(await isOpen(page)) && (await onButton(page)));
    await close();

    // Fingers: 48 px at least, on the phone too.
    const phone = await visit(route, { width: 390, height: 844 });
    await phone.page.click("[data-tour-open]");
    const small = await phone.page.$$eval("[data-tour-open], [data-tour-close], [data-tour-at]", (all) => all
      .map((el) => ({ el: el.textContent.trim().slice(0, 20), w: el.getBoundingClientRect().width, h: el.getBoundingClientRect().height }))
      .filter(({ w, h }) => w < 48 || h < 48).map(({ el, w, h }) => `${el} ${w}×${h}`));
    const sideways = await phone.page.$eval("[data-tour-window]", (el) => el.scrollWidth - el.clientWidth);
    check(`${name}, phone: every target is at least 48 px, nothing sticks out`, small.length === 0 && sideways <= 0, small.join(", ") || `${sideways} px`);
    await phone.close();

    // 4. Reduced motion: it opens and waits. No JavaScript: the link.
    const still = await visit(route, { still: true });
    await still.page.click("[data-tour-open]");
    const ready = await becomes(still.page, () => document.querySelector("[data-tour-window] video").readyState > 0);
    await pause(1500);
    const waits = await still.page.$eval("[data-tour-window]", (dialog) => {
      const video = dialog.querySelector("video");
      return dialog.open && video.paused && video.currentTime === 0 && video.controls && video.poster !== "" && getComputedStyle(dialog).animationName === "none";
    });
    check(`${name}, reduced motion: no fade, the video waits for play`, ready && waits);
    await still.close();
    const plain = await visit(route, { js: false });
    const href = await plain.page.$eval("[data-tour-open]", (el) => el.getAttribute("href"));
    check(`${name}, no JavaScript: the button is a link to the file`, href === "/video/home/whole-round.mp4" && existsSync(resolve(DIST, `.${href}`)) && plain.asked.length === 0, href);
    await plain.close();
  }
}

try {
  await run();
} catch (error) {
  check("the check ran to the end", false, error.message);
} finally {
  await browser.close();
  server.closeAllConnections();
  server.close();
}
if (failures.length) {
  console.error(`\n✗ demo video: ${failures.length} failed\n${failures.map((f) => `  - ${f}`).join("\n")}`);
  process.exit(1);
}
console.log("\n✓ demo video: nothing is fetched before the button, and the window works");
