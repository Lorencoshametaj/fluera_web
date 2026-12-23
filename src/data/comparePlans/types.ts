/**
 * The plan comparison page (/pricing/ and /it/pricing/, queue 248,
 * 16/12/2026): one row for each thing that changes between the four plans.
 *
 * Prices, periods and plan names are NOT here: they come from
 * `src/data/pricing/<locale>.ts`, which `fluera_engine/tool/public_truth_gate.dart`
 * binds to `FlueraPricing` and to the app's plan names. This folder sits
 * outside `pricing/` on purpose: the gate reads every file directly in
 * `pricing/` as a price list.
 *
 * Every row has to be true in the app on main. Where each one comes from:
 * - space, sync, recordings, "when the space runs out", "if you stop paying":
 *   `Fluera/lib/services/cloud_dell_account.dart` (migration 298: the free plan
 *   syncs 500 MB between devices, without recorded lectures) and the app's own
 *   comparison `piani_cf*` in the engine ARB files;
 * - sharing: migration 323 (the owner's Cloud line pays for a shared canvas,
 *   whoever is invited can be on any plan);
 * - Mentor's work on every device: migration 298 (review, study, memory and
 *   canvases travel for every real account; the Cloud line adds the space
 *   and the lectures' audio) and `trattiDellEsameNelCloud`, wired for every
 *   plan (`canUseCloudSync`, `Fluera/lib/main.dart`). Asked by Lorenco on
 *   18/12/2026: the bundle has to say what the two do together;
 * - Mentor rows: `piani_ctxFuoriTesto`, `piani_meQuota`, `piani_meProva`;
 *   the free plan has no AI at all (migration 386).
 */
import type { PricingTierId } from "../types";

/** `true` = included, `false` = not in this plan, a string = what it is. */
export type CellValue = boolean | string;

export interface CompareRow {
  label: string;
  /** A short line under the label. */
  note?: string;
  values: Record<PricingTierId, CellValue>;
}

export interface CompareGroup {
  title: string;
  rows: CompareRow[];
}

export interface ComparePlansCopy {
  /** <title> and meta description of the page. */
  meta: { title: string; description: string };
  kicker: string;
  title: string;
  lead: string;
  /** The handwritten line beside the title. */
  hand: string;
  /** Short plan names, shown inside each cell on a phone (no "Free": the
   *  free plan is called Stilera). */
  short: Record<PricingTierId, string>;
  /** Read out for a check mark and for a dash. */
  yes: string;
  no: string;
  /** The first column's header (read by screen readers only). */
  rowsHeader: string;
  /** What every plan has, the free one included. */
  everyPlan: { title: string; items: string[] };
  /** Extra line under the Mentor period. */
  mentorTrial: string;
  groups: CompareGroup[];
  /** Small line under the table: the euros are the Italian store prices (the
   *  base country, decision of 14/12/2026); every other store converts them
   *  itself, and the app shows the store's own price. */
  priceNote: string;
  /** Small lines under the table. */
  notes: string[];
  faqTitle: string;
  /** Closing block: the beta and the way back home. */
  end: { hand: string; title: string; button: string; back: string };
}

