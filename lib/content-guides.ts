/**
 * The guides in the other languages (task S7 in other languages; batch 5 of
 * seo/LANGUAGE-WORKLIST.csv): content/{locale}/guides.json. Each entry is written for that country
 * (seo/RULES.md §4), not translated word for word, and names the English guide it's a version of
 * (`translation_of`, the English slug). Validated when the module loads, like lib/content.ts, so a
 * broken entry fails the build. A language's guides hub only exists when it has a guide.
 */
import { z } from "zod";
import daGuides from "@/content/da/guides.json";
import deGuides from "@/content/de/guides.json";
import esGuides from "@/content/es/guides.json";
import frGuides from "@/content/fr/guides.json";
import itGuides from "@/content/it/guides.json";
import nbGuides from "@/content/nb/guides.json";
import nlGuides from "@/content/nl/guides.json";
import plGuides from "@/content/pl/guides.json";
import ptGuides from "@/content/pt/guides.json";
import svGuides from "@/content/sv/guides.json";
import { getGuide, getGuides, guideSchema } from "@/lib/content";
import { getLocalTemplate } from "@/lib/content-i18n";
import { DEFAULT_LOCALE, LOCALES, type Locale } from "@/lib/i18n/config";
import { GUIDE_BASES } from "@/lib/i18n/routes";
import { toolsFor } from "@/lib/tools/registry";

type Prefixed = Exclude<Locale, "en">;

/**
 * A guide in another language. `templates` are slugs of that language's template pages
 * (content/{locale}/templates.json), `tools` hrefs of its tools, `related` its own guides.
 */
export const localGuideSchema = guideSchema.extend({
  /** The English guide this is a version of (its slug in content/guides.json). */
  translation_of: z.string().min(1),
});
export type LocalGuide = z.infer<typeof localGuideSchema>;

const RAW: Record<Prefixed, unknown> = {
  nl: nlGuides,
  de: deGuides,
  fr: frGuides,
  es: esGuides,
  it: itGuides,
  pt: ptGuides,
  pl: plGuides,
  sv: svGuides,
  da: daGuides,
  nb: nbGuides,
};

function load(l: Prefixed): LocalGuide[] {
  const file = `content/${l}/guides.json`;
  const result = z.array(localGuideSchema).safeParse(RAW[l]);
  if (!result.success) throw new Error(`${file} is invalid:\n${z.prettifyError(result.error)}`);
  const guides = result.data;
  const slugs = new Set<string>();
  const sources = new Set<string>();
  const tools = new Set(toolsFor(l).map((t) => t.href));
  for (const g of guides) {
    if (slugs.has(g.slug)) throw new Error(`${file}: duplicate slug ${g.slug}`);
    if (sources.has(g.translation_of))
      throw new Error(`${file}: two versions of ${g.translation_of}`);
    if (!getGuide(g.translation_of))
      throw new Error(
        `${file} ${g.slug}: translation_of "${g.translation_of}" isn't an English guide`,
      );
    for (const t of g.templates)
      if (!getLocalTemplate(l, t))
        throw new Error(`${file} ${g.slug}: template "${t}" isn't in content/${l}/templates.json`);
    for (const href of g.tools)
      if (!tools.has(href))
        throw new Error(`${file} ${g.slug}: tool "${href}" doesn't exist in ${l}`);
    slugs.add(g.slug);
    sources.add(g.translation_of);
  }
  // Links to guides that don't exist in this language yet are left out, like in English.
  return guides.map((g) => ({ ...g, related: g.related.filter((r) => slugs.has(r.slug)) }));
}

const DATA = Object.fromEntries(
  (Object.keys(RAW) as Prefixed[]).map((l) => [l, load(l)]),
) as Record<Prefixed, LocalGuide[]>;

export const getLocalGuides = (l: Locale): LocalGuide[] =>
  l === DEFAULT_LOCALE ? [] : DATA[l as Prefixed];
export const getLocalGuide = (l: Locale, slug: string) =>
  getLocalGuides(l).find((g) => g.slug === slug);

/** A guide's URL in a language: /guides/net-30, /de/ratgeber/zahlungsziel … */
export const guidePath = (l: Locale, slug: string) => `${GUIDE_BASES[l]}/${slug}`;

/** A language's guides hub, only when it has guides. */
export function guideHubPath(l: Locale): string | undefined {
  if (l === DEFAULT_LOCALE) return getGuides().length ? GUIDE_BASES.en : undefined;
  return getLocalGuides(l).length ? GUIDE_BASES[l] : undefined;
}

/** The hub in every language it exists in (hreflang). */
export function guideHubVersions(): Partial<Record<Locale, string>> {
  return Object.fromEntries(
    LOCALES.flatMap((l) => {
      const p = guideHubPath(l);
      return p ? [[l, p]] : [];
    }),
  );
}

/** An English guide's URL in every language it exists in (hreflang, the sitemap, the switcher). */
export function guideVersions(englishSlug: string): Partial<Record<Locale, string>> {
  const out: Partial<Record<Locale, string>> = { en: guidePath(DEFAULT_LOCALE, englishSlug) };
  for (const l of LOCALES) {
    if (l === DEFAULT_LOCALE) continue;
    const v = getLocalGuides(l).find((g) => g.translation_of === englishSlug);
    if (v) out[l] = guidePath(l, v.slug);
  }
  return out;
}
