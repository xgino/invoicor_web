import type { Locale } from "../../config";
import { extraUiDe } from "./extra-ui-de";
import { extraUiEn, type ExtraUi } from "./extra-ui-en";
import { extraUiEs } from "./extra-ui-es";
import { extraUiFr } from "./extra-ui-fr";
import { extraUiIt } from "./extra-ui-it";
import { extraUiDa } from "./extra-ui-da";
import { extraUiNb } from "./extra-ui-nb";
import { extraUiNl } from "./extra-ui-nl";
import { extraUiPl } from "./extra-ui-pl";
import { extraUiPt } from "./extra-ui-pt";
import { extraUiSv } from "./extra-ui-sv";

/** The TL tools' calculator labels per language: English, and every language with local tools. */
export const EXTRA_UI: Partial<Record<Locale, ExtraUi>> = {
  en: extraUiEn,
  de: extraUiDe,
  fr: extraUiFr,
  es: extraUiEs,
  nl: extraUiNl,
  sv: extraUiSv,
  da: extraUiDa,
  nb: extraUiNb,
  it: extraUiIt,
  pt: extraUiPt,
  pl: extraUiPl,
};

export type { ExtraUi };
