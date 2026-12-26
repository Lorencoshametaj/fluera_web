import { readFileSync } from "node:fs";

export const SITE = {
  name: "Stilera",
  // Since queue 220 (2026-12-14) the site lives on stilera.app; fluera.dev
  // redirects to the same path there (registrar forward, see
  // tools/dominio_stilera/verifica_dominio_stilera.sh rimando). The
  // support@ mailbox moved to stilera.app on 2026-12-22 (it receives since 12-20).
  domain: "stilera.app",
  url: "https://stilera.app",
  description:
    "A learning canvas, not a note app — handwrite on an infinite canvas and Stilera maps your whole degree, then studies you back. Built on 50 years of memory science. iOS, iPadOS, Android, macOS, Windows, Linux, Web.",
  tagline: "The notebook that studies you back.",
  company: {
    legalName: "Lorenco Shametaj",
    city: "Padova, Italy",
    contactEmail: "support@stilera.app",
    privacyEmail: "lorenco@fluera.dev",
    securityEmail: "support@stilera.app",
    supportEmail: "support@stilera.app",
  },
  community: {
    // Permanent invite to the official Stilera Discord server (opened for v1).
    discord: "https://discord.gg/xxp9XjX2Ed",
  },
};

// ── Where Stilera is taken from ───────────────────────────────────────
export type Device = "windows" | "macos" | "linux" | "android" | "ios";

/** A phone goes to its store; a computer gets the file. */
export type Door =
  | { place: "googlePlay" | "testFlight" | "appStore"; url: string }
  | {
      /** The installer itself, https only (a build throws on anything else). */
      url: string;
      /** X.Y.Z, the same as the release tag `app/vX.Y.Z+N`. */
      version: string;
      /** Size of the file in bytes, shown as "182 MB". */
      bytes: number;
    };

/**
 * One door for each device — the ONE place the site learns them (Lorenco,
 * 25/12/2026: whoever does not want Discord downloads from the site).
 *
 * `null` means that device has nothing to install yet: its tile says «coming
 * soon» and leads nowhere. While EVERY door is `null` the site still says the
 * beta runs through Discord; the first door that opens changes the words of the
 * home, of the help and of every «Join the beta» button by itself.
 *
 * Nobody writes them by hand: tools/doors.mjs asks GitHub, Google Play and
 * TestFlight before every publish and leaves the answer in `.downloads.json`
 * (not in git; carried to the publish repo like `.lastmod.json`). Without that
 * file, as in a plain local build, every door is closed.
 */
const CLOSED: Record<Device, Door | null> = { windows: null, macos: null, linux: null, android: null, ios: null };

function doors(): Record<Device, Door | null> {
  let raw: string;
  try {
    raw = readFileSync("./.downloads.json", "utf8");
  } catch {
    return CLOSED;
  }
  return { ...CLOSED, ...JSON.parse(raw) };
}

export const DOWNLOADS = doors();

export const DOWNLOADS_OPEN = Object.values(DOWNLOADS).some((door) => door !== null);
