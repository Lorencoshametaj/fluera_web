/**
 * The home "in two acts" (Claude Design canvas v41, 2026-11-29), shown in
 * English and Italian. The other 14 locales keep `PremiumHome` until they are
 * translated in a round of their own.
 *
 * Prices and plan names are NOT here: they come from `src/data/pricing/<locale>.ts`,
 * which `fluera_engine/tool/public_truth_gate.dart` binds to `FlueraPricing`
 * and to the app's plan names. This file only carries words.
 */
import type { ClipId, SceneSpotId, StillId } from "./clips";
import type { PricingTierId } from "../types";

/** "before → after" in handwriting under a step. No numbers: time saved is
 *  not measured yet, so the line only names the chore and what replaces it. */
export interface ChoreLine {
  before: string;
  after: string;
}

export interface ActStep {
  /** Fragment id of the step (language-neutral, stable). */
  id: string;
  /** Label in the rail beside the steps. */
  nav: string;
  title: string;
  body: string;
  /** The demo clip of the step, or — until it is recorded — a still photo. */
  clip?: ClipId;
  still?: StillId;
  /** The clip (aria-label of the video) or the still (alt) described for screen readers. */
  alt: string;
  chore?: ChoreLine;
  /** Someone else's work seen in the clip (a video, a page): who made it and its licence. */
  credits?: Credit[];
}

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

export interface Act1Step extends ActStep {
  /** Handwritten line above the title ("if you write by hand"). */
  note: string;
}

export interface Act2Step extends ActStep {
  plan: "free" | "mentor";
  /** Small print under the body. */
  extra?: string;
}

export interface MoreStep {
  plan: "free" | "mentor" | "anywhere";
  title: string;
  body: string;
  clip: ClipId;
  alt: string;
  /** Handwritten caption under the clip. */
  caption: string;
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
    /** `features` names the «What you can do» page (/features/, queue 300). */
    nav: { act1: string; act2: string; features: string; pricing: string; privacy: string };
    cta: string;
  };
  stores: {
    /** Shown above the store name while its link is not public yet. */
    soon: string;
    getItOn: string;
    downloadOn: string;
  };
  /** The computer installers from the site (queue 149): one button for the
   *  visitor's own system, a line with the others. `{os}`, `{version}` and
   *  `{mb}` are filled by the page. */
  desktop: {
    button: string;
    meta: string;
    /** Before the other systems, under the button. */
    also: string;
    /** Before the list when there is no button (phone, or no file for this system). */
    other: string;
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
  act1: {
    kicker: string;
    title: string;
    body: string;
    railLabel: string;
    stageLabel: string;
    steps: Act1Step[];
  };
  bridge: { title: string; titleMark: string; chips: string[]; body: string };
  act2: {
    hand: string;
    kicker: string;
    title: string;
    body: string;
    railLabel: string;
    stageLabel: string;
    pills: { free: string; mentor: string };
    closingHand: string;
    steps: Act2Step[];
  };
  /** Caption under every clip in the two acts. */
  stageCaption: string;
  /** Caption under a still photo in the two acts. */
  stillCaption: string;
  /** The link to the «What you can do» page (/features/, queue 300) at the
   *  end of act 1, act 2 and «and then, there's this too». */
  allFeatures: string;
  /** Words before a step's credits ("In the demo:"). */
  creditsLabel: string;
  /** aria-label of the "→" between the chore and what replaces it. */
  becomes: string;
  more: {
    hand: string;
    kicker: string;
    title: string;
    body: string;
    pills: { free: string; mentor: string; anywhere: string };
    steps: MoreStep[];
  };
  pricing: {
    kicker: string;
    title: string;
    body: string;
    /** One line per plan, in words; price, period and name come from the pricing data. */
    what: Record<PricingTierId, string>;
    /** Extra line under the Mentor period. */
    mentorTrial: string;
    /** Small line under the plans: the euros are the Italian store prices
     *  (the base country, decision of 14/12/2026); every other store converts
     *  them itself, and the app shows the store's own price. */
    priceNote: string;
    /** The link to the plan comparison page (/pricing/, queue 248). */
    compare: string;
  };
  privacy: {
    title: string;
    points: { title: string; body: string }[];
  };
  download: {
    hand: string;
    title: string;
    /** The open beta goes through the Discord server (Lorenco, 15/12/2026):
     *  the channel of each device carries the install link. */
    beta: { line: string; button: string };
  };
  footer: {
    /** «Stilera» — the old name is not said anywhere on the site since
     *  14/12/2026 («Fluera» is a mark registered in the EU by others). */
    name: string;
    place: string;
    navLabel: string;
    privacyPolicy: string;
    terms: string;
    language: string;
  };
}
