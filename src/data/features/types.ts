/**
 * The words of «What you can do» (queue 300). The list itself — order, plan,
 * the switches it is bound to, the pictures — is `./catalog.ts`, shared by the
 * two languages; here only what changes with the language.
 *
 * Rules for the words (the brief of 18/12/2026): one plain line per feature,
 * no jargon, no author names; the AI is «Mentore»/«Funzioni con l’IA», never
 * «assistente», and in Italian always «IA». The oral's grade is «un voto
 * stimato nella scala del tuo paese» (18/12/2026: the scale follows the
 * student's country), never «in trentesimi» or «/30».
 */
import type { Credit } from "../twoActHome/types";
import type { FeatureSectionKey } from "./catalog";

export interface FeatureWords {
  title: string;
  line: string;
  /** The picture described for screen readers. */
  alt: string;
  /** The demo clip of the card (`clip` in ./catalog.ts) described for screen
   *  readers: the label of the video that «Watch» opens. */
  clipAlt?: string;
  /** Someone else's work seen in the picture and in the clip. */
  credits?: Credit[];
}

export interface FeatureSectionWords {
  /** Fragment id (in the page's language). */
  anchor: string;
  /** Short name in the index. */
  nav: string;
  title: string;
  intro: string;
}

export interface FeaturesCopy {
  meta: { title: string; description: string };
  kicker: string;
  title: string;
  hand: string;
  lead: string;
  /** The plan pills. */
  plans: { free: string; mentor: string; anywhere: string };
  /** The legend beside the pills, one line each. */
  legend: { free: string; mentor: string; anywhere: string };
  compare: string;
  indexTitle: string;
  /** "3 things" under an index entry. */
  count: (n: number) => string;
  up: string;
  /** The button under a card's picture, «Watch · 15 s»: the length is the
   *  file's own (`seconds` in ../twoActHome/clips.ts), never written here. */
  watch: string;
  /** The same button while its clip is open. */
  closeClip: string;
  seconds: (n: number) => string;
  creditsLabel: string;
  sections: Record<FeatureSectionKey, FeatureSectionWords>;
  /** The privacy section: words only (there is no screen to photograph). */
  privacyPoints: { title: string; line: string }[];
  features: Record<string, FeatureWords>;
  end: { hand: string; title: string; beta: string; back: string };
}
