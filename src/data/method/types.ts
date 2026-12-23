/**
 * The words of «The method» (/method/ and /it/metodo/, queue 394, 22/12/2026):
 * six ideas about memory, one drawing each, and where they are in the app.
 *
 * Rules for the words (Lorenco's brief):
 * - for a student who knows nothing about psychology: one plain sentence per
 *   idea, no jargon and no author names in the page itself. Authors only in
 *   `sources`, which is closed until it is opened;
 * - «FSRS» once, small, with its explanation;
 * - never a percentage of improvement, never a claim that science has proven
 *   Stilera. The method of loci has been studied; that a canvas works like a
 *   memory palace has not: «takes the idea from», never «is a memory palace»;
 * - every study in `sources` was opened and read before it was written here
 *   (22/12/2026). One that cannot be found does not go in;
 * - days are never typed: `{d0}`…`{d3}` and `{n}` are filled from
 *   `./reviews.json`, which the app's own scheduler writes
 *   (`fluera_engine/tool/method_page_numbers.dart`, checked by
 *   `public_truth_gate`, predicate P6).
 */
import type { Locale } from "@/lib/i18n";

export type MethodChapterKey = "forget" | "recall" | "palace" | "when" | "sure" | "rehearsal";

export const METHOD_ORDER: MethodChapterKey[] = ["forget", "recall", "palace", "when", "sure", "rehearsal"];

/** Where the page is. The address is in the page's language. */
export const METHOD_PATH: Record<Locale, string> = { en: "/method/", it: "/it/metodo/" };

/** The card of «What you can do» each chapter leads to. The plan on the pill is
 *  that card's plan (`../features/catalog.ts`, bound to the app by the gate). */
export const METHOD_FEATURE: Record<MethodChapterKey, string> = {
  forget: "next-day",
  recall: "rewrite",
  palace: "where",
  when: "veil",
  sure: "exam",
  rehearsal: "oral",
};

export interface MethodChapter {
  /** Fragment id, in the page's language. */
  anchor: string;
  /** Two words under the small drawing in the index. */
  short: string;
  title: string;
  say: string;
  small?: string;
  /** What happens in the three steps of the drawing. */
  steps: [string, string, string];
  /** What the drawing does not say, or where it comes from. */
  note?: string;
  /** Where it is in the app. */
  app: string;
  /** The whole drawing told to someone who cannot see it. */
  alt: string;
  /** The picture of the app (its interface is in English in both languages). */
  appAlt: string;
}

export interface MethodSource {
  /** Which drawing it is behind: «1», «2, 6»… */
  figs: string;
  /** What it says, in one plain sentence. */
  says: string;
  /** What it does not say. */
  limit?: string;
  /** Author, year, title, journal: the only place where names appear. */
  ref: string;
  href: string;
}

interface Note {
  title: string;
  line: string;
}

export interface MethodCopy {
  meta: { title: string; description: string };
  kicker: string;
  title: string;
  hand: string;
  lead: string;
  /** The note that runs through the six drawings. `→` is drawn, not typed: the
   *  handwriting font has no arrow. */
  note: Note & { caption: string };
  indexLabel: string;
  inApp: string;
  /** The pill: from which plan it is there. */
  withPlan: { free: string; mentor: string };
  more: string;
  controls: { stop: string; replay: string; play: string };
  chapters: Record<MethodChapterKey, MethodChapter>;
  fig: {
    curve: { top: string; coin: string; today: string; mid: string; end: string; review: string; without: string; withReviews: string };
    notes: { glycolysis: Note; krebs: Note & { kept: string }; chain: { title: string }; fermentation: { title: string } };
    recall: { ask: string; missed: string };
    palace: { rooms: [string, string, string, string]; walk: string; stop: string; where: string; here: string };
    when: {
      unit: string;
      next: string;
      after: string;
      tomorrow: string;
      date: string;
      ask: string;
      again: string;
      no: string;
      part: string;
      yes: string;
    };
    sure: {
      question: string;
      wrong: string;
      howSure: string;
      sure: string;
      think: string;
      guess: string;
      mark: string;
      were: string;
      rewrite: string;
      right: string;
    };
    rehearsal: {
      written: string;
      left: string;
      q1: string;
      oral: string;
      q2: string;
      a2: string;
      report: string;
      knew: string;
      missing: string;
    };
  };
  honest: { title: string; body: string };
  sources: { summary: string; intro: string; figLabel: string; list: MethodSource[] };
  end: { hand: string; title: string; beta: string; features: string; back: string };
}
