/**
 * The TL tools (seo/pages/TL-tools.csv): English calculators at /tools/{slug}, each with its page
 * text in content/tools.json and its calculator in components/tools/extra/. A new tool needs an
 * entry there, a calculator in components/tools/extra/index.tsx and a route file
 * app/(en)/tools/{slug}/page.tsx (tests/unit/tools-extra.test.ts checks that they go together).
 * The first four tools (generator, VAT, hours, rate) are translated and live in registry.ts.
 */
import { z } from "zod";
import toolsJson from "@/content/tools.json";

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

function parse(): ExtraTool[] {
  const result = z.array(extraToolSchema).safeParse(toolsJson);
  if (!result.success)
    throw new Error(`content/tools.json is invalid:\n${z.prettifyError(result.error)}`);
  const seen = new Set<string>();
  for (const t of result.data) {
    for (const k of [t.key, t.slug]) {
      if (seen.has(k)) throw new Error(`content/tools.json: duplicate ${k}`);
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
