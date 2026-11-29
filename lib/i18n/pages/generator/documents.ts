import type { Locale } from "../../config";
import { DOC_PAGES_DA } from "./documents-da";
import { DOC_PAGES_DE } from "./documents-de";
import { DOC_PAGES_ES } from "./documents-es";
import { DOC_PAGES_FR } from "./documents-fr";
import { DOC_PAGES_IT } from "./documents-it";
import { DOC_PAGES_NB } from "./documents-nb";
import { DOC_PAGES_NL } from "./documents-nl";
import { DOC_PAGES_PL } from "./documents-pl";
import { DOC_PAGES_SV } from "./documents-sv";
import { DOC_PAGES, type DocPageKey } from "./documents-en";
import type { GeneratorDict } from "./en";

/**
 * The document generator pages' text per language (G2–G10): English for every document, other
 * languages for the documents written there. A local page exists exactly when its text is here
 * and its URL is in ROUTES (tests/unit/generator-docs.test.ts).
 */
export const DOC_TEXT: Partial<Record<Locale, Partial<Record<DocPageKey, GeneratorDict["page"]>>>> =
  {
    en: DOC_PAGES,
    de: DOC_PAGES_DE,
    fr: DOC_PAGES_FR,
    nl: DOC_PAGES_NL,
    es: DOC_PAGES_ES,
    sv: DOC_PAGES_SV,
    da: DOC_PAGES_DA,
    nb: DOC_PAGES_NB,
    it: DOC_PAGES_IT,
    pl: DOC_PAGES_PL,
  };

export const DOC_KEYS = Object.keys(DOC_PAGES) as DocPageKey[];

/** A document page's text in a language, if it's written there. */
export const docText = (l: Locale, k: DocPageKey) => DOC_TEXT[l]?.[k];
