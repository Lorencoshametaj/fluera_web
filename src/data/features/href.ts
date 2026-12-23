import type { Locale } from "@/lib/i18n";
import { FEATURES } from "./catalog";
import type { FeaturesCopy } from "./types";

/** A row of the catalogue. One that is gone breaks the build. */
export function featureOf(id: string) {
  const row = FEATURES.find((feature) => feature.id === id);
  if (!row) throw new Error(`no feature «${id}» in src/data/features/catalog.ts`);
  return row;
}

/** The address of a feature's card on «What you can do» (/features/). */
export function featureHref(id: string, locale: Locale, features: FeaturesCopy): string {
  const row = featureOf(id);
  return `${locale === "en" ? "" : `/${locale}`}/features/#${features.sections[row.section].anchor}-${row.id}`;
}
