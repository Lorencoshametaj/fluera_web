/**
 * «What you can do» (/features/, /it/features/, queue 300, 18/12/2026): the
 * list of what the app does TODAY, one row per feature, in the order of a
 * student's day. The words live in `./it.ts` and `./en.ts`, keyed by `id`.
 *
 * ⚠️ This file is bound to the app's code by `fluera_engine/tool/public_truth_gate.dart`
 * (predicate P4), like the prices are bound to `FlueraPricing`:
 *   - every name in `gates` must be a switch that is ON in
 *     `fluera_engine/lib/src/config/v1_feature_gate.dart`
 *     (`static const bool <name> = true`, or a test getter defaulting to true),
 *     and not one of the switches Lorenco turned off by decision
 *     (`funzioni_spente_per_decisione` in `tool/public_truth_baseline.json`);
 *   - every name in `mentor` must be a value of `FunzioneDiMentore`
 *     (`fluera_engine/lib/src/paywall/richiesta_di_mentore.dart`), the gestures
 *     that open the Mentor sheet. A feature whose gesture is Mentor-only must
 *     say `plan: "mentor"`; a `plan: "mentor"` row must name its gesture;
 *   - every name in `cloud` must be a `GatedFeature` that
 *     `TierGateController.canUseFeature` opens only with `_tier.hasCloud`
 *     (Anywhere). A `plan: "anywhere"` row must name one, the others none;
 *   - `it.ts` and `en.ts` must both have the row's words.
 * So: a row for a feature that is off, or with the wrong plan, turns the gate red.
 *
 * Keep `id:` only on feature rows (the gate splits the file on it): sections
 * use `key:`.
 *
 * When a queue job adds or switches on something the student sees, it adds
 * or updates its row here and in both languages — only if it is on, and with
 * the right plan.
 */

import type { ClipId } from "../twoActHome/clips";

/** The plan a feature needs: the pill beside it. */
export type FeaturePlan = "free" | "mentor" | "anywhere";

export type FeatureSectionKey =
  | "lesson"
  | "transcript"
  | "web"
  | "study"
  | "exam"
  | "subjects"
  | "pdf"
  | "classmates"
  | "devices"
  | "privacy";

export interface FeatureImage {
  /** Under `public/`: a still of the real app, never a drawing. */
  src: string;
  width: number;
  height: number;
  /** "wide" fills the 16:10 frame; "tall" (a phone screen) and "fit" are shown whole. */
  shape: "wide" | "tall" | "fit";
  /** The same still with the app in Italian, when there is one. */
  it?: string;
}

export interface FeatureRow {
  id: string;
  section: FeatureSectionKey;
  plan: FeaturePlan;
  /** Switches of `V1FeatureGate` the feature needs (empty = the core canvas). */
  gates: string[];
  /** `FunzioneDiMentore` values the feature uses. */
  mentor: string[];
  /** `GatedFeature` values that need Anywhere. */
  cloud: string[];
  image: FeatureImage;
  /** The demo clip the card opens with its «Watch» button (queue 392). */
  clip?: ClipId;
}

/** The sections, in the order of the day. Privacy has no feature rows: its
 *  points are words (there is no screen to photograph). */
export const SECTION_ORDER: FeatureSectionKey[] = [
  "lesson",
  "transcript",
  "web",
  "study",
  "exam",
  "subjects",
  "pdf",
  "classmates",
  "devices",
  "privacy",
];

const wide = (name: string): FeatureImage => ({ src: `/img/features/${name}.webp`, width: 960, height: 600, shape: "wide" });
const tall = (name: string, width: number): FeatureImage => ({ src: `/img/features/${name}.webp`, width, height: 600, shape: "tall" });
const fit = (name: string, width: number, height: number): FeatureImage => ({ src: `/img/features/${name}.webp`, width, height, shape: "fit" });

export const FEATURES: FeatureRow[] = [
  // ── 1 · in class
  { id: "pen", section: "lesson", plan: "free", gates: [], mentor: [], cloud: [], image: wide("pen"), clip: "pen" },
  { id: "keyboard", section: "lesson", plan: "free", gates: [], mentor: [], cloud: [], image: wide("keyboard"), clip: "keyboard" },
  { id: "board", section: "lesson", plan: "free", gates: ["lavagnaDallaFoto"], mentor: ["lavagna"], cloud: [], image: tall("board", 284), clip: "whiteboard" },
  { id: "slides", section: "lesson", plan: "free", gates: ["officeImport"], mentor: [], cloud: [], image: wide("slides"), clip: "slides" },
  { id: "drag-in", section: "lesson", plan: "free", gates: [], mentor: [], cloud: [], image: wide("drag-in") },
  { id: "cuts", section: "lesson", plan: "free", gates: [], mentor: ["titoli"], cloud: [], image: wide("cuts"), clip: "conceptCuts" },

  // ── 2 · the transcript
  { id: "transcript", section: "transcript", plan: "free", gates: [], mentor: ["sbobine"], cloud: [], image: { src: "/img/home/transcript.webp", width: 720, height: 450, shape: "wide" } },
  { id: "exam-asks", section: "transcript", plan: "free", gates: ["imageReconstruction", "imageRiteRegion"], mentor: [], cloud: [], image: wide("exam-asks") },
  { id: "hear-again", section: "transcript", plan: "free", gates: ["studyBlocks"], mentor: [], cloud: [], image: tall("hear-again", 277) },

  // ── 3 · the web, with Stilonda
  { id: "web", section: "web", plan: "free", gates: ["inAppBrowser"], mentor: [], cloud: [], image: wide("web"), clip: "web" },
  { id: "lens", section: "web", plan: "free", gates: ["inAppBrowser", "multiview"], mentor: [], cloud: [], image: { ...wide("lens"), it: "/img/features/lens-it.webp" } },
  { id: "video-corner", section: "web", plan: "free", gates: ["inAppBrowser"], mentor: [], cloud: [], image: wide("video-corner"), clip: "videoLecture" },
  { id: "lecture-ear", section: "web", plan: "free", gates: ["inAppBrowser"], mentor: ["sbobine"], cloud: [], image: wide("lecture-ear") },

  // ── 4 · when you study
  { id: "veil", section: "study", plan: "free", gates: ["studyBlocks"], mentor: [], cloud: [], image: wide("veil"), clip: "veil" },
  { id: "boxes", section: "study", plan: "free", gates: ["imageReconstruction", "imageRiteRegion"], mentor: [], cloud: [], image: wide("boxes"), clip: "boxes" },
  { id: "rewrite", section: "study", plan: "free", gates: ["senzaLaTela", "ripassoNelPercorso"], mentor: [], cloud: [], image: wide("rewrite"), clip: "rewriteCourse" },
  { id: "where", section: "study", plan: "free", gates: ["doveLAvevi", "giocoDelDove"], mentor: [], cloud: [], image: wide("where"), clip: "whereWasIt" },
  { id: "next-day", section: "study", plan: "free", gates: ["invitoDelGiornoDopo"], mentor: [], cloud: [], image: tall("next-day", 284), clip: "nextDay" },
  { id: "tutor", section: "study", plan: "mentor", gates: [], mentor: ["socratico"], cloud: [], image: wide("tutor"), clip: "tutor" },

  // ── 5 · exams and orals
  { id: "exam", section: "exam", plan: "mentor", gates: ["examSession"], mentor: ["esame"], cloud: [], image: wide("exam"), clip: "exam" },
  { id: "oral", section: "exam", plan: "mentor", gates: ["examSession"], mentor: ["esameOrale"], cloud: [], image: tall("oral", 284), clip: "oral" },
  { id: "solve", section: "exam", plan: "mentor", gates: ["guidedSolveTutor"], mentor: ["risolvi"], cloud: [], image: wide("solve"), clip: "solveWithMe" },
  { id: "past-exams", section: "exam", plan: "free", gates: [], mentor: [], cloud: [], image: tall("past-exams", 277) },

  // ── 6 · maths and chemistry
  { id: "formulas", section: "subjects", plan: "mentor", gates: [], mentor: ["formula"], cloud: [], image: wide("formulas"), clip: "formulas" },
  { id: "graphs", section: "subjects", plan: "free", gates: ["graficoDallaFormulaScritta", "graphAnimate"], mentor: [], cloud: [], image: fit("graphs", 720, 560) },
  { id: "graphs-3d", section: "subjects", plan: "free", gates: ["fieldSpace3d"], mentor: [], cloud: [], image: fit("graphs-3d", 661, 600) },
  { id: "molecules", section: "subjects", plan: "free", gates: ["chemistry"], mentor: ["molecola"], cloud: [], image: fit("molecules", 474, 600) },
  { id: "periodic-table", section: "subjects", plan: "free", gates: ["periodicTable"], mentor: [], cloud: [], image: tall("periodic-table", 277) },

  // ── 7 · PDFs and documents
  { id: "pdf", section: "pdf", plan: "free", gates: [], mentor: [], cloud: [], image: wide("pdf"), clip: "pdf" },
  { id: "lasso", section: "pdf", plan: "free", gates: [], mentor: [], cloud: [], image: wide("lasso"), clip: "lasso" },
  { id: "export", section: "pdf", plan: "free", gates: [], mentor: [], cloud: [], image: wide("export") },
  { id: "timelapse", section: "pdf", plan: "free", gates: ["timelapseEndCard"], mentor: [], cloud: [], image: wide("timelapse"), clip: "timelapse" },

  // ── 8 · with classmates
  { id: "together", section: "classmates", plan: "anywhere", gates: ["collaboration"], mentor: [], cloud: ["collaboration"], image: { ...wide("together"), it: "/img/features/together-it.webp" } },
  { id: "for-classmates", section: "classmates", plan: "free", gates: [], mentor: [], cloud: [], image: tall("for-classmates", 277) },

  // ── 9 · on every device
  { id: "devices", section: "devices", plan: "free", gates: [], mentor: [], cloud: [], image: wide("devices"), clip: "devices" },
];

/** The rows of one section, in order. */
export const featuresOf = (section: FeatureSectionKey): FeatureRow[] =>
  FEATURES.filter((f) => f.section === section);

