export const SITE = {
  name: "Stilera",
  domain: "fluera.dev",
  url: "https://fluera.dev",
  description:
    "A learning canvas, not a note app — handwrite on an infinite canvas and Stilera maps your whole degree, then studies you back. Built on 50 years of memory science. iOS, iPadOS, Android, macOS, Windows, Linux, Web.",
  tagline: "The notebook that studies you back.",
  company: {
    legalName: "Lorenco Shametaj",
    city: "Padova, Italy",
    contactEmail: "support@fluera.dev",
    privacyEmail: "lorenco@fluera.dev",
    securityEmail: "support@fluera.dev",
    supportEmail: "support@fluera.dev",
  },
  community: {
    // Permanent invite to the official Stilera Discord server (opened for v1).
    discord: "https://discord.gg/FGKRbCU37",
  },
};

// ── Store listings ────────────────────────────────────────────────────
export type StoreId = "googlePlay" | "appStore" | "microsoftStore" | "flathub";

/**
 * The app's store pages — the ONE place to write them.
 *
 * `null` means the listing is not public yet. While a link is `null` the home
 * page says "soon on <store>" and points at /download instead: a button that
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

export const PRIMARY_NAV = [
  { label: "Science",     href: "/science",     kind: "page" as const },
  { label: "Features",    href: "/features",    kind: "page" as const },
  { label: "Catalogue",   href: "/catalogue",   kind: "page" as const },
  { label: "Education",   href: "/education",   kind: "page" as const },
  { label: "Pricing",     href: "/pricing",     kind: "page" as const },
];

export const PRIMARY_CTA = {
  label: "Request early access",
  href: "/beta",
};

// ── Newsletter (Buttondown) ───────────────────────────────────────────
/**
 * Configuration for the newsletter signup forms (NewsletterCapture component).
 *
 * To activate the real wire-up:
 *   1. Create a free account on https://buttondown.email
 *   2. Set your username in the Buttondown dashboard (e.g. "fluera")
 *   3. Replace `username` below with your actual Buttondown username
 *
 * While `username` is empty, the capture is not rendered. Once set, posts go
 * directly to Buttondown's public embed endpoint — no API key exposed client-side.
 */
export const NEWSLETTER = {
  provider: "buttondown" as const,
  username: "", // ← set this to activate (e.g. "fluera")
  endpoint: (username: string) =>
    `https://buttondown.email/api/emails/embed-subscribe/${username}`,
};

// ── Locale routing ────────────────────────────────────────────────────
import { LOCALES, DEFAULT_LOCALE, type Locale } from "@/lib/i18n";

/**
 * Paths that have a localized version at `/{locale}/{path}` for at least
 * one non-default locale. The same set is shared across all locales — when
 * a locale doesn't have a translation, Astro's `fallbackType: "rewrite"`
 * (configured in astro.config.mjs) serves the default locale content.
 *
 * To register a new translatable path: add it here.
 */
export const LOCALE_AVAILABLE_PATHS = new Set<string>([
  "/",
  "/about",
  "/beta",
  "/pricing",
  "/contact",
  "/contact/sales",
  "/download",
  "/docs",
  "/security",
  "/security/architecture",
  "/security/sub-processors",
  "/features",
  "/catalogue",
  "/education",
  "/education/case-studies",
  "/science",
  "/research",
  "/manifesto",
  "/blog",
  "/changelog",
  "/company/press",
]);

/**
 * Paths served only at the unprefixed root (no per-locale variant).
 * Useful for legal pages where we maintain one copy with inline localization.
 */
export const LOCALE_NATIVE_PATHS = new Set<string>([
  "/legal/privacy",
  "/legal/terms",
  "/legal/creator-terms",
  "/legal/content-policy",
  // The English copies of the same texts (tools/testi_legali_sul_sito.py).
  "/legal/privacy/en",
  "/legal/terms/en",
  "/legal/creator-terms/en",
  "/legal/content-policy/en",
]);

/** Dynamic routes that exist below every registered locale prefix. */
export const LOCALE_AVAILABLE_PREFIXES = [
  "/blog/",
  "/docs/",
  "/features/",
  "/science/authors/",
  "/science/principles/",
] as const;

function normalizedRoutePath(path: string): string {
  if (path === "/") return path;
  return path.replace(/\/+$/, "") || "/";
}

export function isLocalizedPath(path: string): boolean {
  const normalized = normalizedRoutePath(path);
  return LOCALE_AVAILABLE_PATHS.has(normalized)
    || LOCALE_AVAILABLE_PREFIXES.some((prefix) => normalized.startsWith(prefix));
}

/** @deprecated use LOCALE_AVAILABLE_PATHS — kept for backwards compatibility. */
export const IT_AVAILABLE_PATHS = LOCALE_AVAILABLE_PATHS;

/**
 * Rewrite an internal href to its localized version when the visitor is on
 * a non-default locale AND the target has a translation. Falls back to the
 * unprefixed (default-locale) href otherwise.
 *
 * Accepts either a `Locale` string (preferred) or the legacy `boolean`
 * (true = "it") for backwards compatibility with existing call sites.
 */
export function localizedHref(href: string, locale: Locale | boolean): string {
  const targetLocale: Locale = typeof locale === "boolean"
    ? (locale ? "it" : DEFAULT_LOCALE)
    : locale;

  if (targetLocale === DEFAULT_LOCALE) return href;
  if (!href.startsWith("/") || href.startsWith("//")) return href;

  // Already prefixed under any known locale, or an external hash — leave as-is.
  for (const code of LOCALES) {
    if (code === DEFAULT_LOCALE) continue;
    if (href === `/${code}` || href.startsWith(`/${code}/`)) return href;
  }

  // Split off hash + query for matching the bare path.
  const [bare, ...rest] = href.split(/([#?])/);
  const path = bare === "" ? "/" : bare;
  const normalizedPath = normalizedRoutePath(path);

  if (LOCALE_NATIVE_PATHS.has(normalizedPath)) return href;
  if (isLocalizedPath(path)) {
    const prefix = path === "/" ? `/${targetLocale}/` : `/${targetLocale}${path}`;
    return prefix + rest.join("");
  }
  return href;
}

/**
 * Strip a locale prefix from a pathname, returning the canonical default-locale
 * path. Used by the Nav language switcher to jump between the same logical
 * page across locales.
 */
export function basePathFromPathname(pathname: string): string {
  for (const code of LOCALES) {
    if (code === DEFAULT_LOCALE) continue;
    if (pathname === `/${code}` || pathname === `/${code}/`) return "/";
    if (pathname.startsWith(`/${code}/`)) return pathname.slice(`/${code}`.length);
  }
  return pathname || "/";
}

/**
 * Build the href to switch the current page to a target locale.
 * If the page exists in the target locale, returns the localized URL.
 * If not, falls back to the locale's homepage.
 */
export function languageSwitchHref(currentPathname: string, targetLocale: Locale): string {
  const basePath = basePathFromPathname(currentPathname);
  if (targetLocale === DEFAULT_LOCALE) return basePath;
  if (isLocalizedPath(basePath)) {
    return basePath === "/" ? `/${targetLocale}/` : `/${targetLocale}${basePath}`;
  }
  return `/${targetLocale}/`;
}

export const FOOTER_NAV = {
  product: [
    { label: "Features",           href: "/features" },
    { label: "Catalogue",          href: "/catalogue" },
    { label: "Download",           href: "/download" },
    { label: "Pricing",            href: "/pricing" },
    { label: "Changelog",          href: "/changelog" },
  ],
  science: [
    { label: "The 12-step cycle",  href: "/science#learning-cycle" },
    { label: "All principles",     href: "/science#principles" },
    { label: "Authors",            href: "/science#authors" },
    { label: "Bibliography",       href: "/research" },
  ],
  company: [
    { label: "About",              href: "/about" },
    { label: "Manifesto",          href: "/manifesto" },
    { label: "Blog",               href: "/blog" },
    { label: "Contact",            href: "/contact" },
    { label: "Education sales",    href: "/contact/sales" },
    { label: "Beta program",       href: "/beta" },
  ],
  trust: [
    { label: "Security",           href: "/security" },
    { label: "Architecture",       href: "/security/architecture" },
    { label: "Sub-processors",     href: "/security/sub-processors" },
    { label: "Privacy",            href: "/legal/privacy" },
    { label: "Terms",              href: "/legal/terms" },
  ],
};
