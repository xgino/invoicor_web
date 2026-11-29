import type { Locale } from "../../config";
import { extraUiDe } from "./extra-ui-de";
import { extraUiEn, type ExtraUi } from "./extra-ui-en";
import { extraUiFr } from "./extra-ui-fr";

/** The TL tools' calculator labels per language: English, and every language with local tools. */
export const EXTRA_UI: Partial<Record<Locale, ExtraUi>> = {
  en: extraUiEn,
  de: extraUiDe,
  fr: extraUiFr,
};

export type { ExtraUi };
