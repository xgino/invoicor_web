/**
 * Country pages (task S3): what an invoice must show in one country, with a generator preset.
 * Two kinds share one format (seo/RULES.md §5 CT and LO):
 * - English country pages (CT) in content/countries.json, at the site root (/invoice-generator-uk,
 *   /reverse-charge-invoice). Each needs its own small route file (static export, and the root is
 *   shared with the language routes): tests/unit/countries.test.ts lists what to add.
 * - Local pages (LO) in content/{locale}/local.json, written in that language, at /{locale}/{slug}
 *   through the language route: a country's rules ("country") or a local topic ("topic").
 * Every rule needs a source with the date it was checked (`sources`).
 */
import { z } from "zod";
import daLocal from "@/content/da/local.json";
import deLocal from "@/content/de/local.json";
import esLocal from "@/content/es/local.json";
import frLocal from "@/content/fr/local.json";
import itLocal from "@/content/it/local.json";
import nbLocal from "@/content/nb/local.json";
import nlLocal from "@/content/nl/local.json";
import plLocal from "@/content/pl/local.json";
import ptLocal from "@/content/pt/local.json";
import svLocal from "@/content/sv/local.json";
import countriesJson from "@/content/countries.json";
import type { Locale } from "@/lib/i18n/config";

/** The sections of the /countries hub, in order. */
export const REGIONS = ["Europe", "Asia-Pacific", "Middle East and Africa", "Americas"] as const;

const kebab = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const titled = z.object({ title: z.string().min(1), text: z.string().min(1) });

export const countrySchema = z.looseObject({
  slug: z.string().regex(kebab),
  title: z.string().min(1),
  meta_description: z.string().min(1),
  h1: z.string().min(1),
  subtitle: z.string().min(1),
  /** "country": a country's invoice rules; "topic": a cross-border or local topic. */
  kind: z.enum(["country", "topic"]),
  /** The country or area, in the page's language ("United Kingdom", "EU"), for the hub card. */
  country: z.string().min(1),
  /** English country pages: the hub section the page is listed under. */
  region: z.enum(REGIONS).optional(),
  /** The short answer at the top, 2–3 sentences. */
  answer: z.string().min(1),
  /** The free generator opened for this country: its currency and standard tax rate. */
  preset: z
    .object({
      currency: z.string().regex(/^[A-Z]{3}$/),
      tax_rate: z.number().min(0).max(100),
      /** "Standard VAT rate: 20%", in the page's language. */
      label: z.string().min(1),
    })
    .optional(),
  /** What must be on the invoice: one item per rule. */
  checklist: z.array(titled).min(1),
  sections: z
    .array(
      z.object({
        id: z.string().regex(kebab),
        heading: z.string().min(1),
        paragraphs: z.array(z.string().min(1)).default([]),
        points: z.array(titled).default([]),
        table: z.array(z.array(z.string())).optional(),
      }),
    )
    .default([]),
  sample: z
    .object({ title: z.string().min(1), intro: z.string().min(1), body: z.string().min(1) })
    .optional(),
  /** The official sources, each with the date it was checked (re-check every 6 months). */
  sources: z
    .array(
      z.object({
        title: z.string().min(1),
        url: z.string().url().startsWith("https://"),
        checked: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      }),
    )
    .min(1),
  faqs: z.array(z.object({ question: z.string().min(1), answer: z.string().min(1) })).default([]),
  /** Pages on this site to link (templates, tools, guides, other country pages). */
  links: z
    .array(z.object({ title: z.string().min(1), href: z.string().regex(/^\/[a-z0-9/-]*$/) }))
    .default([]),
  /**
   * A local page only: the English country page with the same rules (its slug), e.g.
   * "invoice-generator-germany" for /de/rechnung-pflichtangaben. The two list each other as
   * language versions (hreflang, the sitemap, the language switcher).
   */
  translation_of: z.string().regex(kebab).optional(),
  /** Headings in the page's language; English pages may leave them out. */
  labels: z
    .object({
      eyebrow: z.string(),
      short: z.string(),
      checklist: z.string(),
      sample: z.string(),
      faq: z.string(),
      sources: z.string(),
      checked: z.string(),
      links: z.string(),
      cta: z.string(),
      hub: z.string(),
    })
    .optional(),
});

export type CountryEntry = z.infer<typeof countrySchema>;

export const ENGLISH_LABELS: NonNullable<CountryEntry["labels"]> = {
  eyebrow: "Invoice rules",
  short: "In short",
  checklist: "What the invoice must show",
  sample: "Sample invoice",
  faq: "Frequently asked questions",
  sources: "Sources",
  checked: "checked",
  links: "Related",
  cta: "Make the invoice",
  hub: "Invoicing by country",
};

function parse(name: string, raw: unknown, needLabels: boolean): CountryEntry[] {
  const result = z.array(countrySchema).safeParse(raw);
  if (!result.success)
    throw new Error(`content/${name} is invalid:\n${z.prettifyError(result.error)}`);
  const seen = new Set<string>();
  for (const e of result.data) {
    if (seen.has(e.slug)) throw new Error(`content/${name}: duplicate slug ${e.slug}`);
    seen.add(e.slug);
    if (needLabels && !e.labels) throw new Error(`content/${name} ${e.slug}: needs its labels`);
    if (!needLabels && e.translation_of)
      throw new Error(`content/${name} ${e.slug}: only a local page names its English page`);
  }
  return result.data;
}

const countries = parse("countries.json", countriesJson, false);

const LOCAL: Record<Exclude<Locale, "en">, CountryEntry[]> = {
  de: parse("de/local.json", deLocal, true),
  es: parse("es/local.json", esLocal, true),
  fr: parse("fr/local.json", frLocal, true),
  nl: parse("nl/local.json", nlLocal, true),
  sv: parse("sv/local.json", svLocal, true),
  da: parse("da/local.json", daLocal, true),
  nb: parse("nb/local.json", nbLocal, true),
  it: parse("it/local.json", itLocal, true),
  pt: parse("pt/local.json", ptLocal, true),
  pl: parse("pl/local.json", plLocal, true),
};

/** English country pages, at /{slug}. */
export const getCountries = () => countries;
export const getCountry = (slug: string) => countries.find((c) => c.slug === slug);

/** A language's local pages, at /{locale}/{slug}. */
export const getLocalPages = (l: Locale): CountryEntry[] =>
  l === "en" ? [] : (LOCAL[l as Exclude<Locale, "en">] ?? []);
export const getLocalPage = (l: Locale, slug: string) =>
  getLocalPages(l).find((c) => c.slug === slug);

/**
 * An English country page's URL in every language it has a local page in (hreflang, the
 * sitemap). Only pages that exist: a local page naming a missing English page fails the build.
 */
export function countryVersions(englishSlug: string): Partial<Record<Locale, string>> {
  const out: Partial<Record<Locale, string>> = { en: `/${englishSlug}` };
  for (const [l, pages] of Object.entries(LOCAL) as Array<[Locale, CountryEntry[]]>) {
    const p = pages.find((e) => e.translation_of === englishSlug);
    if (p) out[l] = `/${l}/${p.slug}`;
  }
  return out;
}

/** A local page's language versions: its English page's, or just itself without one. */
export function localVersions(l: Locale, slug: string): Partial<Record<Locale, string>> {
  const p = getLocalPage(l, slug);
  return p?.translation_of ? countryVersions(p.translation_of) : { [l]: `/${l}/${slug}` };
}

for (const [l, pages] of Object.entries(LOCAL)) {
  const named = new Set<string>();
  for (const p of pages) {
    if (!p.translation_of) continue;
    if (!getCountry(p.translation_of))
      throw new Error(
        `content/${l}/local.json ${p.slug}: translation_of "${p.translation_of}" isn't an English country page`,
      );
    if (named.has(p.translation_of))
      throw new Error(`content/${l}/local.json: two pages name ${p.translation_of}`);
    named.add(p.translation_of);
  }
}

/** The free generator, opened with this page's preset (?currency=&tax=). */
export function presetHref(generatorPath: string, e: CountryEntry): string {
  if (!e.preset) return generatorPath;
  const q = new URLSearchParams({ currency: e.preset.currency, tax: String(e.preset.tax_rate) });
  return `${generatorPath}${generatorPath.includes("?") ? "&" : "?"}${q.toString()}`;
}
