/**
 * The words of «Help» (/help/ and /it/aiuto/, queue 395, 22/12/2026): how to
 * begin, and what to do when something does not work. It is also the support
 * address the two stores ask for.
 *
 * Rules for the words (Lorenco's brief):
 * - short, plain sentences; only what exists today. While every
 *   door of `DOWNLOADS` (`@/lib/site`) is closed the only way in is the beta on
 *   Discord; the first one that opens turns the answers to the site's own;
 * - every answer was checked in the app's code. A name the app shows (a button,
 *   a row of Settings) goes in «…» in Italian and in “…” in English, and nothing
 *   else does: the page prints it in bold and `tools/test-smoke.mjs` looks for it
 *   in the app's own words (`app_it.arb`, `app_en.arb`);
 * - no prices and none of the questions of the plans page: a link to it.
 *
 * `[words](key)` is a link to one of `HelpLink`.
 *
 * What does not work yet is not here: `known-problems.ts`, read again at every release.
 */
import type { Locale } from "@/lib/i18n";

/** Where the page is. The address is in the page's language. */
export const HELP_PATH: Record<Locale, string> = { en: "/help/", it: "/it/aiuto/" };

/** The only places an answer can lead to. */
export type HelpLink = "discord" | "download" | "support" | "pricing" | "knownProblems" | "deleteAccount" | "playSubscriptions" | "appleSubscriptions";

/** A paragraph, or steps to follow in order. */
export type HelpBlock = string | { steps: string[] };

export interface HelpQuestion {
  /** Fragment id, in the page's language: an answer can be linked by itself. */
  id: string;
  q: string;
  a: HelpBlock[];
}

export interface HelpCopy {
  meta: { title: string; description: string };
  title: string;
  hand: string;
  lead: string;
  write: string;
  /** Before `write`, while there are known problems: a link to their group. */
  lookFirst: string;
  start: { title: string; steps: { title: string; line: string }[] };
  groups: { id: string; title: string; questions: HelpQuestion[] }[];
  /** The frame of `known-problems.ts`; `{build}` is the build the list is about. */
  known: { id: string; title: string; about: string; meanwhile: string; report: string };
  plans: string;
  end: { hand: string; title: string; line: string; discord: string; back: string };
}
