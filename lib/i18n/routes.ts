import { impressumReady } from "@/lib/config";
import { DEFAULT_LOCALE, LOCALES, type Locale } from "./config";

/**
 * Every page that exists in more than one language, with its URL per language (ROADMAP 36c).
 * A language only appears here once that page is really translated: no English filler under a
 * German URL. Slugs use each country's own search words (for the generator: what people type,
 * e.g. "rechnung erstellen" in German), not word-for-word translations.
 *
 * Client-safe (no server imports): the language switcher reads this table in the browser.
 */
export type PageKey =
  | "home"
  | "generator"
  | "android"
  | "tools"
  | "vat"
  | "hours"
  | "rate"
  | "help"
  | "about"
  | "contact"
  | "affiliate"
  // The German Impressum (H7): German only, and only once the company details are filled.
  | "impressum"
  // The document generator pages (G2–G10), English at /free-…-generator, local where written.
  | "receipt"
  | "estimate"
  | "proforma"
  | "credit_note"
  | "purchase_order"
  | "delivery_note"
  | "statement"
  | "work_order";

export const ROUTES: Record<PageKey, Partial<Record<Locale, string>>> = {
  receipt: {
    en: "/free-receipt-generator",
    de: "/de/quittung-erstellen",
    fr: "/fr/creer-un-recu",
    nl: "/nl/kwitantie-maken",
    es: "/es/hacer-recibo",
    sv: "/sv/skapa-kvitto",
    da: "/da/lav-kvittering",
    pl: "/pl/pokwitowanie",
  },
  estimate: {
    en: "/free-estimate-generator",
    de: "/de/kostenvoranschlag-erstellen",
    fr: "/fr/faire-un-devis",
    nl: "/nl/offerte-maken",
    es: "/es/hacer-presupuesto",
    sv: "/sv/skriva-offert",
    da: "/da/lav-tilbud",
    nb: "/nb/lage-tilbud",
    it: "/it/preventivo",
    pl: "/pl/kosztorys",
  },
  proforma: {
    en: "/free-proforma-invoice-generator",
    de: "/de/proforma-rechnung-erstellen",
    fr: "/fr/facture-proforma",
    nl: "/nl/proforma-factuur-maken",
    es: "/es/factura-proforma",
    nb: "/nb/proformafaktura",
    it: "/it/fattura-proforma",
    pl: "/pl/faktura-proforma",
    da: "/da/proformafaktura",
  },
  credit_note: {
    en: "/free-credit-note-generator",
    de: "/de/gutschrift-erstellen",
    fr: "/fr/facture-d-avoir",
    nl: "/nl/creditnota-maken",
    sv: "/sv/kreditfaktura",
    da: "/da/lav-kreditnota",
    nb: "/nb/lage-kreditnota",
  },
  purchase_order: {
    en: "/free-purchase-order-generator",
    fr: "/fr/bon-de-commande",
    it: "/it/ordine-di-acquisto",
    pl: "/pl/zamowienie",
  },
  delivery_note: {
    en: "/free-delivery-note-generator",
    de: "/de/lieferschein-erstellen",
    fr: "/fr/bon-de-livraison",
    nl: "/nl/pakbon-maken",
    es: "/es/hacer-albaran",
    it: "/it/documento-di-trasporto",
    pl: "/pl/dowod-dostawy",
  },
  statement: { en: "/free-statement-of-account-generator" },
  work_order: {
    en: "/free-work-order-generator",
    de: "/de/arbeitsauftrag-erstellen",
    fr: "/fr/bon-d-intervention",
    sv: "/sv/arbetsorder",
  },
  home: {
    en: "/",
    nl: "/nl",
    de: "/de",
    fr: "/fr",
    es: "/es",
    it: "/it",
    pt: "/pt",
    pl: "/pl",
    sv: "/sv",
    da: "/da",
    nb: "/nb",
  },
  generator: {
    en: "/free-invoice-generator",
    nl: "/nl/gratis-factuur-maken",
    de: "/de/rechnung-erstellen",
    fr: "/fr/creer-une-facture",
    es: "/es/crear-factura",
    it: "/it/crea-fattura",
    pt: "/pt/criar-fatura",
    pl: "/pl/wystaw-fakture",
    sv: "/sv/skapa-faktura",
    da: "/da/lav-faktura",
    nb: "/nb/lag-faktura",
  },
  help: {
    en: "/help",
    nl: "/nl/help",
    de: "/de/hilfe",
    fr: "/fr/aide",
    es: "/es/ayuda",
    it: "/it/aiuto",
    pt: "/pt/ajuda",
    pl: "/pl/pomoc",
    sv: "/sv/hjalp",
    da: "/da/hjaelp",
    nb: "/nb/hjelp",
  },
  android: {
    en: "/android",
    nl: "/nl/android",
    de: "/de/android",
    fr: "/fr/android",
    es: "/es/android",
    it: "/it/android",
    pt: "/pt/android",
    pl: "/pl/android",
    sv: "/sv/android",
    da: "/da/android",
    nb: "/nb/android",
  },
  tools: {
    en: "/tools",
    nl: "/nl/tools",
    de: "/de/tools",
    fr: "/fr/outils",
    es: "/es/herramientas",
    it: "/it/strumenti",
    pt: "/pt/ferramentas",
    pl: "/pl/narzedzia",
    sv: "/sv/verktyg",
    da: "/da/vaerktoejer",
    nb: "/nb/verktoy",
  },
  vat: {
    en: "/tools/vat-calculator",
    nl: "/nl/tools/btw-berekenen",
    de: "/de/tools/mehrwertsteuer-rechner",
    fr: "/fr/outils/calcul-tva",
    es: "/es/herramientas/calculadora-iva",
    it: "/it/strumenti/calcolo-iva",
    pt: "/pt/ferramentas/calcular-iva",
    pl: "/pl/narzedzia/kalkulator-vat",
    sv: "/sv/verktyg/momsraknare",
    da: "/da/vaerktoejer/momsberegner",
    nb: "/nb/verktoy/mva-kalkulator",
  },
  hours: {
    en: "/tools/hours-calculator",
    nl: "/nl/tools/uren-berekenen",
    de: "/de/tools/stundenrechner",
    fr: "/fr/outils/calcul-heures",
    es: "/es/herramientas/calculadora-horas",
    it: "/it/strumenti/calcolo-ore",
    pt: "/pt/ferramentas/calculadora-horas",
    pl: "/pl/narzedzia/kalkulator-godzin",
    sv: "/sv/verktyg/timraknare",
    da: "/da/vaerktoejer/timeberegner",
    nb: "/nb/verktoy/timekalkulator",
  },
  rate: {
    en: "/tools/hourly-rate-calculator",
    nl: "/nl/tools/uurtarief-berekenen",
    de: "/de/tools/stundensatz-rechner",
    fr: "/fr/outils/calcul-taux-horaire",
    es: "/es/herramientas/calcular-precio-hora",
    it: "/it/strumenti/calcolo-tariffa-oraria",
    pt: "/pt/ferramentas/calcular-preco-hora",
    pl: "/pl/narzedzia/kalkulator-stawki-godzinowej",
    sv: "/sv/verktyg/rakna-ut-timpris",
    da: "/da/vaerktoejer/beregn-timepris",
    nb: "/nb/verktoy/beregn-timepris",
  },
  about: {
    en: "/about",
    nl: "/nl/over-ons",
    de: "/de/ueber-uns",
    fr: "/fr/a-propos",
    es: "/es/sobre-nosotros",
    it: "/it/chi-siamo",
    pt: "/pt/sobre-nos",
    pl: "/pl/o-nas",
    sv: "/sv/om-oss",
    da: "/da/om-os",
    nb: "/nb/om-oss",
  },
  // The affiliate program (P6): the languages where local creators look for one (search check
  // 2026-11-30); Italian and Norwegian parked (no local affiliate demand).
  affiliate: {
    en: "/affiliate",
    de: "/de/partnerprogramm",
    fr: "/fr/affiliation",
    es: "/es/programa-de-afiliados",
    nl: "/nl/affiliate-programma",
    pt: "/pt/programa-de-afiliados",
    pl: "/pl/program-partnerski",
    sv: "/sv/affiliateprogram",
    da: "/da/affiliateprogram",
  },
  // German only: an Impressum is a German legal requirement. Not built until lib/config.ts COMPANY
  // has every detail it needs (impressumReady), so no empty Impressum ever goes online.
  impressum: impressumReady() ? { de: "/de/impressum" } : {},
  contact: {
    en: "/contact",
    nl: "/nl/contact",
    de: "/de/kontakt",
    fr: "/fr/contact",
    es: "/es/contacto",
    it: "/it/contatti",
    pt: "/pt/contacto",
    pl: "/pl/kontakt",
    sv: "/sv/kontakt",
    da: "/da/kontakt",
    nb: "/nb/kontakt",
  },
};

/**
 * Where the template and industry pages live in each language (task S1): the hub, and the pages
 * below it with their own local slug (/de/vorlagen/anzahlungsrechnung). The words are the ones the
 * menus use (lib/i18n/chrome.ts). A language's hub and pages only exist once it has at least one
 * translated page in content/{locale}/templates.json or industries.json.
 */
export const CONTENT_BASES: Record<"templates" | "industries", Record<Locale, string>> = {
  templates: {
    en: "/templates",
    nl: "/nl/templates",
    de: "/de/vorlagen",
    fr: "/fr/modeles",
    es: "/es/plantillas",
    it: "/it/modelli",
    pt: "/pt/modelos",
    pl: "/pl/wzory",
    sv: "/sv/mallar",
    da: "/da/skabeloner",
    nb: "/nb/maler",
  },
  industries: {
    en: "/industries",
    nl: "/nl/branches",
    de: "/de/branchen",
    fr: "/fr/metiers",
    es: "/es/sectores",
    it: "/it/settori",
    pt: "/pt/setores",
    pl: "/pl/branze",
    sv: "/sv/branscher",
    da: "/da/brancher",
    nb: "/nb/bransjer",
  },
};

export function pathFor(key: PageKey, locale: Locale): string | undefined {
  return ROUTES[key][locale];
}

/** The page's URL in every language it exists in (for hreflang, the switcher, the sitemap). */
export function alternatesFor(key: PageKey): Partial<Record<Locale, string>> {
  return ROUTES[key];
}

/** Which page and language a path belongs to; English pages outside the table → `null` key. */
export function pageForPath(pathname: string): { key: PageKey | null; locale: Locale } {
  const clean = pathname.replace(/\/+$/, "") || "/";
  for (const key of Object.keys(ROUTES) as PageKey[]) {
    for (const [locale, path] of Object.entries(ROUTES[key]) as [Locale, string][]) {
      if (path === clean) return { key, locale };
    }
  }
  const first = clean.split("/")[1];
  const locale = LOCALES.find((l) => l !== DEFAULT_LOCALE && l === first) ?? DEFAULT_LOCALE;
  return { key: null, locale };
}

/** The URL path segments of every translated page in one language (for generateStaticParams). */
export function localizedPaths(locale: Locale): { key: PageKey; segments: string[] }[] {
  return (Object.keys(ROUTES) as PageKey[]).flatMap((key) => {
    const path = ROUTES[key][locale];
    if (!path || locale === DEFAULT_LOCALE) return [];
    return [{ key, segments: path.split("/").filter(Boolean).slice(1) }];
  });
}

/**
 * The guides hub per language (task S7 in other languages, batch 5 of seo/LANGUAGE-WORKLIST.csv):
 * a guide is {base}/{slug}. A language's hub exists only once it has a guide (lib/content-guides.ts).
 */
export const GUIDE_BASES: Record<Locale, string> = {
  en: "/guides",
  nl: "/nl/gidsen",
  de: "/de/ratgeber",
  fr: "/fr/guides",
  es: "/es/guias",
  it: "/it/guide",
  pt: "/pt/guias",
  pl: "/pl/poradniki",
  sv: "/sv/guider",
  da: "/da/guides",
  nb: "/nb/guider",
};
