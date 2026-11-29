import type { Locale } from "../../config";
import { extraUiDe } from "./extra-ui-de";
import { extraUiEn, type ExtraUi } from "./extra-ui-en";

/** The TL tools' calculator labels per language: English, and every language with local tools. */
export const EXTRA_UI: Partial<Record<Locale, ExtraUi>> = {
  en: extraUiEn,
  de: extraUiDe,
};

export type { ExtraUi };
