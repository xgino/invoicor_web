/**
 * The TL tools (seo/pages/TL-tools.csv): English calculators at /tools/{slug}, each with its page
 * text in content/tools.json and its calculator in components/tools/extra/. A new tool needs an
 * entry there, a calculator in components/tools/extra/index.tsx and a route file
 * app/(en)/tools/{slug}/page.tsx (tests/unit/tools-extra.test.ts checks that they go together).
 * The first four tools (generator, VAT, hours, rate) are translated and live in registry.ts.
 */
import { z } from "zod";
import daTools from "@/content/da/tools.json";
import deTools from "@/content/de/tools.json";
import esTools from "@/content/es/tools.json";
import frTools from "@/content/fr/tools.json";
import itTools from "@/content/it/tools.json";
import nbTools from "@/content/nb/tools.json";
import nlTools from "@/content/nl/tools.json";
import plTools from "@/content/pl/tools.json";
import ptTools from "@/content/pt/tools.json";
import svTools from "@/content/sv/tools.json";
import toolsJson from "@/content/tools.json";
import type { Locale } from "@/lib/i18n/config";
import { ROUTES } from "@/lib/i18n/routes";

const kebab = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** The /tools hub sections, in order (the translated tools come first, without a section). */
export const TOOL_GROUPS = ["Invoice basics", "Pricing and discounts", "Getting paid"] as const;

export const TOOL_ICON_NAMES = [
  "Landmark",
  "AlarmClock",
  "CalendarDays",
  "Hash",
  "BadgePercent",
  "Tag",
  "PiggyBank",
  "HandCoins",
  "HardHat",
  "Receipt",
  "CreditCard",
  "Wallet",
  "Timer",
  "CalendarRange",
  "QrCode",
  "ScanLine",
] as const;

const extraToolSchema = z.object({
  /** The calculator's key in components/tools/extra/index.tsx. */
  key: z.string().regex(/^[a-z_]+$/),
  slug: z.string().regex(kebab),
  /** "IBAN checker": the hub card, breadcrumbs and "more tools". */
  name: z.string().min(1),
  /** One line for the hub card. */
  short: z.string().min(1).max(140),
  group: z.enum(TOOL_GROUPS),
  icon: z.enum(TOOL_ICON_NAMES),
  /** The <title> (ends with " | Invoicor") and the meta description. */
  title: z.string().min(1),
  meta_description: z.string().min(1),
  h1: z.string().min(1),
  subtitle: z.string().min(1),
  sections: z
    .array(z.object({ title: z.string().min(1), paragraphs: z.array(z.string().min(1)) }))
    .min(1),
  faqs: z.array(z.object({ question: z.string().min(1), answer: z.string().min(1) })).min(1),
  /** Where a rate, fee or rule comes from, with the date it was checked (re-check every 6 months). */
  sources: z
    .array(
      z.object({
        title: z.string().min(1),
        url: z.string().url().startsWith("https://"),
        checked: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      }),
    )
    .default([]),
});

export type ExtraTool = z.infer<typeof extraToolSchema>;

function parse(raw: unknown = toolsJson, file = "content/tools.json"): ExtraTool[] {
  const result = z.array(extraToolSchema).safeParse(raw);
  if (!result.success) throw new Error(`${file} is invalid:\n${z.prettifyError(result.error)}`);
  const seen = new Set<string>();
  for (const t of result.data) {
    for (const k of [t.key, t.slug]) {
      if (seen.has(k)) throw new Error(`${file}: duplicate ${k}`);
      seen.add(k);
    }
  }
  return result.data;
}

const tools = parse();

/** Every TL tool, in the order of content/tools.json within its hub section. */
export const getExtraTools = () => tools;
export const getExtraTool = (slug: string) => tools.find((t) => t.slug === slug);
export const extraPath = (t: Pick<ExtraTool, "slug">) => `/tools/${t.slug}`;

/**
 * The TL tools in other languages (content/{locale}/tools.json): the same format, written for that
 * country. An entry's `key` is its English tool's key, which pairs the two pages (hreflang) and
 * picks the calculator. Its URL: the language's tools hub + its own slug (/de/tools/skonto-rechner).
 */
const LOCAL: Record<Exclude<Locale, "en">, ExtraTool[]> = {
  de: parse(deTools, "content/de/tools.json"),
  es: parse(esTools, "content/es/tools.json"),
  fr: parse(frTools, "content/fr/tools.json"),
  nl: parse(nlTools, "content/nl/tools.json"),
  sv: parse(svTools, "content/sv/tools.json"),
  da: parse(daTools, "content/da/tools.json"),
  nb: parse(nbTools, "content/nb/tools.json"),
  it: parse(itTools, "content/it/tools.json"),
  pt: parse(ptTools, "content/pt/tools.json"),
  pl: parse(plTools, "content/pl/tools.json"),
};
for (const [l, list] of Object.entries(LOCAL))
  for (const t of list)
    if (!tools.some((e) => e.key === t.key))
      throw new Error(`content/${l}/tools.json ${t.slug}: key "${t.key}" isn't an English tool`);

export const getLocalTools = (l: Locale): ExtraTool[] =>
  l === "en" ? tools : (LOCAL[l as Exclude<Locale, "en">] ?? []);
export const getLocalTool = (l: Locale, slug: string) =>
  getLocalTools(l).find((t) => t.slug === slug);

/** A TL tool's URL in a language. */
export const toolPath = (l: Locale, t: Pick<ExtraTool, "slug">) =>
  l === "en" ? extraPath(t) : `${ROUTES.tools[l]}/${t.slug}`;

/** A TL tool in every language it exists in, by its English key (hreflang, sitemap, switcher). */
export function extraToolVersions(key: string): Partial<Record<Locale, string>> {
  const out: Partial<Record<Locale, string>> = {};
  for (const l of ["en", ...Object.keys(LOCAL)] as Locale[]) {
    const t = getLocalTools(l).find((x) => x.key === key);
    if (t) out[l] = toolPath(l, t);
  }
  return out;
}
