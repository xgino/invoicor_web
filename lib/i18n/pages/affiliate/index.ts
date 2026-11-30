import type { Locale } from "../../config";
import { da } from "./da";
import { de } from "./de";
import { en, type AffiliateDict } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { nl } from "./nl";
import { pl } from "./pl";
import { pt } from "./pt";
import { sv } from "./sv";

/**
 * The affiliate page (P6) per language, only where it's written (lib/i18n/routes.ts lists the
 * same languages). Italian and Norwegian: parked 2026-11-30, no local affiliate demand.
 */
export const AFFILIATE_TEXT: Partial<Record<Locale, AffiliateDict>> = {
  en,
  de,
  fr,
  es,
  nl,
  pt,
  pl,
  sv,
  da,
};
export type { AffiliateDict };
