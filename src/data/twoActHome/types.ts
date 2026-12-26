/**
 * The home "in two acts" (Claude Design canvas v41, 2026-11-29; the short
 * version since 2026-12-22, queues 383 and 392), in English and Italian.
 *
 * No prices here, and none on the home (Lorenco, 22/12/2026): the page says
 * what is free and links to /pricing/, whose figures come from
 * `src/data/pricing/<locale>.ts`, bound to `FlueraPricing` by
 * `fluera_engine/tool/public_truth_gate.dart`.
 *
 * The `id`s are public addresses: search results, emails and shared links use
 * them. When a part of the page goes, its id moves to what replaces it
 * (`tools/test-smoke.mjs` holds the full list).
 */
import type { SceneSpotId } from "./clips";

/** One work by someone else shown in a demo. CC BY asks for the author, the
 *  source and the licence, each findable from the page; public domain has no
 *  licence to link, and the credit is the one its owner asks for. */
export interface Credit {
  /** What it is and who made it, as the source names them. */
  work: string;
  /** Where it comes from. */
  href: string;
  /** "CC BY 4.0", "public domain"… */
  license: string;
  /** The licence's deed, when there is one. */
  licenseHref?: string;
}

/** One stop of the hero's path; `target` names the section it jumps to. */
export interface HeroStop {
  title: string;
  sub: string;
  target: "act1" | "cuts" | "act2";
}

/** A short link to a card of the «What you can do» page. `feature` is the id of
 *  its row in ../features/catalog.ts: a row that is gone breaks the build. */
export interface AlsoLink {
  /** Fragment id, when a step of the old, longer home had this address. */
  id?: string;
  text: string;
  feature: string;
}

/** One way of taking notes: its name, and two or three handwritten words. */
export interface NoteWay {
  id: string;
  name: string;
  hand: string;
  feature: string;
}

export interface TwoActHomeCopy {
  meta: { title: string; description: string };
  /** Section fragment ids, in the page language. */
  ids: {
    start: string;
    act1: string;
    bridge: string;
    act2: string;
    more: string;
    pricing: string;
    privacy: string;
    download: string;
  };
  header: {
    homeLabel: string;
    navLabel: string;
    /** `features` names the «What you can do» page (/features/, queue 300),
     *  `method` the page of the method (/method/, queue 394). */
    nav: { act1: string; act2: string; features: string; method: string; pricing: string; privacy: string };
    cta: string;
  };
  stores: {
    /** Shown above the store's name while no door is open. */
    soon: string;
  };
  /** The first screen (2026-12-04): what Stilera is, as a category and a path
   *  ("from the lecture to the exam, on one canvas"), over a full canvas of the
   *  real app with every way of taking notes in it. */
  hero: {
    /** Kept on one line on a computer; a space follows it in the markup. */
    titleBefore: string;
    titleMark: string;
    titleAfter: string;
    hand: string;
    body: string;
    storesLine: string;
    /** The three stops of the page, under the title: each jumps to its part. */
    path: { label: string; steps: HeroStop[] };
    /** The demo video of the whole round (queue 310): the button under the
     *  stops and the window it opens. The three chapters are the stops above. */
    tour: {
      button: string;
      sub: string;
      /** Title of the window. */
      title: string;
      close: string;
      /** aria-label of the list of chapters. */
      chapters: string;
      /** The video described for screen readers. */
      alt: string;
      /** Name of the subtitles in the player's menu. */
      subtitles: string;
    };
    alt: string;
    caption: string;
    /** Handwritten notes over the clip: each kind of note, the browser beside
     *  the notes, the video lecture going on over the canvas. */
    notes: Record<SceneSpotId, string>;
    /** Under the clip on a phone, where the notes over it would be too small. */
    notesLine: string;
    credits?: Credit[];
  };
  /** 1 · take notes: the seven ways, and what Stilera does with them. */
  take: {
    title: string;
    /** Fragment id of `body`, the hero's second stop («it sorts itself»). */
    cutsId: string;
    body: string;
    clipAlt: string;
    ways: NoteWay[];
  };
  /** 2 · study: the veil, in three steps. */
  veil: {
    id: string;
    hand: string;
    title: string;
    pill: string;
    body: string;
    /** The home's only word about the method: a link to its page (queue 394). */
    method: string;
    clipAlt: string;
    steps: { title: string; body: string }[];
    alsoLabel: string;
    also: AlsoLink[];
  };
  /** 3 · the exam, written and spoken. */
  exam: {
    id: string;
    title: string;
    pill: string;
    body: string;
    written: { title: string; body: string; clipAlt: string };
    oral: { id: string; title: string; body: string; clipAlt: string };
    alsoLabel: string;
    also: AlsoLink[];
  };
  /** The link to the «What you can do» page (/features/, queue 300). */
  allFeatures: string;
  /** Words before the credits of the first clip ("In the demo:"). */
  creditsLabel: string;
  /** 4 · what is free, and the button to /pricing/. Never a figure here. */
  free: { title: string; body: string; button: string };
  privacy: {
    title: string;
    points: { title: string; body: string }[];
  };
  download: {
    hand: string;
    title: string;
    /** While no door of DOWNLOADS (site.ts) is open: the beta goes through the
     *  Discord server. */
    beta: { line: string; button: string };
    /** Once one is: `{os}`, `{place}`, `{version}` and `{size}` are filled by
     *  the page (TwoActHomeGet.astro). */
    open: {
      line: string;
      /** The button of the other pages, which leads here. */
      go: string;
      button: string;
      install: string;
      meta: string;
      /** Under a computer's button: what it needs, and the one warning. */
      needs: Record<"windows" | "macos" | "linux", string>;
      /** What to do with the file, shown the moment it is pressed. */
      after: {
        title: string;
        steps: Record<"windows" | "macos" | "linux", string[]>;
        help: string;
      };
      testFlight: string;
      others: string;
      /** On a phone: the link to oneself, for the computer. */
      send: { line: string; button: string; copied: string };
      ios: string;
      soon: string;
      talk: { before: string; link: string; after: string };
    };
  };
  footer: {
    /** «Stilera» — the old name is not said anywhere on the site since
     *  14/12/2026 («Fluera» is a mark registered in the EU by others). */
    name: string;
    place: string;
    navLabel: string;
    /** «Help» (queue 395): in the footer only, the menu stays short. */
    help: string;
    privacyPolicy: string;
    terms: string;
    language: string;
  };
}
