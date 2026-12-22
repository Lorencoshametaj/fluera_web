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

// ── Store listings ────────────────────────────────────────────────────
export type StoreId = "googlePlay" | "appStore" | "microsoftStore" | "flathub";

/**
 * The app's store pages — the ONE place to write them.
 *
 * `null` means the listing is not public yet. While a link is `null` the home
 * page says "soon on <store>" and points at its own download section: a button that
 * says "Get it on Google Play" before the app is there would be a false
 * public claim. On launch day, write the four URLs here and every store
 * button on the home switches to "Get it on / Download on".
 */
export const STORE_LINKS: Record<StoreId, string | null> = {
  googlePlay: null,
  appStore: null,
  microsoftStore: null,
  flathub: null,
};

// ── Computer downloads "from the site" (queue 149, 2026-12-11) ───────
export type DesktopDownloadId = "windows" | "macos" | "linuxDeb" | "linuxRpm" | "linuxArch";

export interface DesktopDownload {
  /** The installer itself, https only (a build throws on anything else). */
  url: string;
  /** X.Y.Z, the same as the release tag `app/vX.Y.Z+N`. */
  version: string;
  /** Size of the file in bytes, shown as "182 MB". */
  bytes: number;
}

/**
 * The installers for the computer — the ONE place the site learns them.
 *
 * `null` means the file is not published yet. While EVERY entry is `null` the
 * home shows nothing at all (no dead "Download" button). Fill an entry only
 * AFTER the file is online and `tools/release/pubblica_versione_desktop.sh`
 * has written the same url/version/size to the in-app manifest (migration
 * 383): the site and the app's "new version" notice must name the same file.
 * Order and steps: docs/rami_e_rilasci.md, «Il computer dal sito».
 */
export const DESKTOP_DOWNLOADS: Record<DesktopDownloadId, DesktopDownload | null> = {
  windows: null,
  macos: null,
  linuxDeb: null,
  linuxRpm: null,
  linuxArch: null,
};
