#!/usr/bin/env node
/**
 * What can be installed TODAY, asked to who holds it (Lorenco, 25/12/2026).
 * tools/deploy-landing-local.sh runs it before every publish and carries the
 * answer, .downloads.json, to the site: nobody writes an address by hand, and a
 * button exists only when its file does.
 *
 * - computers: the files of the LATEST release of stilera-download. The address
 *   is .../releases/latest/download/<file>, so a new build with the same X.Y.Z
 *   needs no new site;
 * - Android: the page on Google Play, once Google shows it to everybody;
 * - iPhone and iPad: the public link of TestFlight, while it takes people in.
 *
 * Only a clear answer counts. «Not there» (404) closes a door; no answer, or an
 * odd one, stops everything: a tired network must not take a button away.
 *
 * Usage: node tools/doors.mjs [outfile]   (default ./.downloads.json; «-» prints)
 */
import { writeFileSync, renameSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const REPO = "Lorencoshametaj/stilera-download";
const PLAY = "https://play.google.com/store/apps/details?id=com.fluera.fluera";
/** The public link of the group «Beta». Written once, the day Apple says yes. */
const TESTFLIGHT = null;
const FILES = { windows: ".exe", macos: ".dmg", linux: ".flatpak" };

async function ask(url) {
  let r;
  try {
    r = await fetch(url, { headers: { "user-agent": "site-doors/1", "accept-language": "en" }, signal: AbortSignal.timeout(20000) });
  } catch {
    throw new Error(`no answer from ${new URL(url).host}`);
  }
  if (r.status === 404) return null;
  if (r.status !== 200) throw new Error(`${new URL(url).host} answered ${r.status}`);
  return r.text();
}

export function computers(release) {
  const doors = { windows: null, macos: null, linux: null };
  if (!release) return doors;
  const version = /^app\/v(\d+\.\d+\.\d+)\+\d+$/.exec(release.tag_name)?.[1];
  if (!version) throw new Error(`the latest release has an odd name: ${release.tag_name}`);
  for (const [device, end] of Object.entries(FILES)) {
    const found = release.assets.filter((a) => a.name.endsWith(end) && a.state === "uploaded" && a.size > 0);
    if (found.length > 1) throw new Error(`two ${end} files in ${release.tag_name}`);
    if (found[0]) doors[device] = { url: `https://github.com/${REPO}/releases/latest/download/${encodeURIComponent(found[0].name)}`, version, bytes: found[0].size };
  }
  return doors;
}

export const iphone = (link, page) =>
  link && page && !/beta is full|isn.t accepting any new testers/i.test(page) ? { place: "testFlight", url: link } : null;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    const [latest, play, flight] = await Promise.all([
      ask(`https://api.github.com/repos/${REPO}/releases/latest`), ask(PLAY), TESTFLIGHT ? ask(TESTFLIGHT) : null]);
    const doors = { ...computers(latest && JSON.parse(latest)), android: play ? { place: "googlePlay", url: PLAY } : null, ios: iphone(TESTFLIGHT, flight) };
    const text = JSON.stringify(doors, null, 2) + "\n";
    if (process.argv[2] === "-") process.stdout.write(text);
    else {
      const out = process.argv[2] ? resolve(process.argv[2]) : resolve(dirname(fileURLToPath(import.meta.url)), "..", ".downloads.json");
      writeFileSync(out + ".new", text);
      renameSync(out + ".new", out);
      for (const [device, door] of Object.entries(doors)) console.log(`${door ? "✓" : "·"} ${device}${door ? ` ${door.url}` : ": coming soon"}`);
    }
  } catch (e) {
    console.error(`✗ what can be installed is not clear: ${e.message}`);
    process.exit(1);
  }
}
