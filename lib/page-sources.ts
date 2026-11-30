import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { getComparisons, getGuides, getIndustries, getTemplates } from "@/lib/content";
import { getCountries, getLocalPages } from "@/lib/content-countries";
import {
  contentPath,
  getLocalIndustries,
  getLocalTemplates,
  hubVersions,
} from "@/lib/content-i18n";
import { LOCALES, PREFIXED_LOCALES, type Locale } from "@/lib/i18n/config";
import { getLocalGuides, guideHubPath, guidePath } from "@/lib/content-guides";
import { GUIDE_TEXT } from "@/lib/i18n/pages/content/guides";
import { ANDROID } from "@/lib/i18n/pages/android";
import { CONTENT_TEXT } from "@/lib/i18n/pages/content";
import { GENERATOR } from "@/lib/i18n/pages/generator";
import { DOC_PAGES } from "@/lib/i18n/pages/generator/documents-en";
import { HELP } from "@/lib/i18n/pages/help";
import { HOME } from "@/lib/i18n/pages/home";
import { TOOLS_TEXT } from "@/lib/i18n/pages/tools";
import { ROUTES } from "@/lib/i18n/routes";
import { DOC_KEYS, docText } from "@/lib/i18n/pages/generator/documents";
import type { DocPageKey } from "@/lib/i18n/pages/generator/documents-en";
import { getExtraTools, getLocalTools, toolPath } from "@/lib/tools/extra";
import { AFFILIATE_TEXT } from "@/lib/i18n/pages/affiliate";
import { TRUST } from "@/lib/i18n/pages/trust";
import { COMPANY } from "@/lib/config";
import { IMPRESSUM } from "@/lib/i18n/pages/impressum";
import { type PageKey, pageForPath } from "@/lib/i18n/routes";
import type { PageDates } from "@/lib/page-dates";
import { sitemapEntries, SITEMAP_TYPES } from "@/lib/sitemap";

/**
 * What makes up each page's own text, per sitemap URL (for content/page-dates.json): the page's
 * entry or dictionary, not the shared header, footer or layout. A change in it gives the page a new
 * date; a change elsewhere (a button style, the footer) doesn't. Node only (tests and `npm run dates`).
 */
const card = (e: {
  slug: string;
  niche?: string;
  industry?: string;
  subtitle?: string;
  h1?: string;
}) => [e.slug, e.niche ?? e.industry ?? e.h1, e.subtitle];

function fromRoute(key: PageKey, l: Locale): unknown {
  // The document generator pages in other languages (G2–G10): their own text.
  if ((DOC_KEYS as string[]).includes(key)) return docText(l, key as DocPageKey);
  switch (key) {
    case "home":
      return HOME[l];
    case "generator":
      return GENERATOR[l];
    case "help":
      return HELP[l];
    case "android":
      return ANDROID[l];
    case "tools":
      return TOOLS_TEXT[l].hub;
    case "vat":
    case "hours":
    case "rate":
      return TOOLS_TEXT[l][key];
    case "about":
      return [TRUST[l].about, TRUST[l].company, TRUST[l].country];
    case "contact":
      return [TRUST[l].contact, TRUST[l].company];
    case "affiliate":
      return AFFILIATE_TEXT[l];
    case "impressum":
      // The details are the page: a new address or KvK number moves its date too.
      return [IMPRESSUM, COMPANY];
  }
}

export function pageSources(root = process.cwd()): Record<string, unknown> {
  const sources: Record<string, unknown> = {};
  for (const t of getTemplates()) sources[`/templates/${t.slug}`] = t;
  for (const i of getIndustries()) sources[`/industries/${i.slug}`] = i;
  for (const c of getComparisons()) sources[`/compare/${c.slug}`] = c;
  sources["/compare"] = getComparisons().map((c) => [c.slug, c.h1, c.subtitle]);
  // Guides (task S7) and the document generator pages (G2–G5): their own text, not the route file.
  for (const g of getGuides()) sources[`/guides/${g.slug}`] = g;
  if (getGuides().length) sources["/guides"] = getGuides().map(card);
  // Guides in other languages, with their hubs.
  for (const l of PREFIXED_LOCALES) {
    const hub = guideHubPath(l);
    if (!hub) continue;
    for (const g of getLocalGuides(l)) sources[guidePath(l, g.slug)] = g;
    sources[hub] = [GUIDE_TEXT[l]!.hub, getLocalGuides(l).map(card)];
  }
  // Country pages (task S3): the English ones with their hub, and the local pages.
  for (const c of getCountries()) sources[`/${c.slug}`] = c;
  if (getCountries().length) sources["/countries"] = getCountries().map(card);
  for (const l of LOCALES) for (const p of getLocalPages(l)) sources[`/${l}/${p.slug}`] = p;
  // The TL tools (English): their own text; the hub changes with their cards.
  for (const t of getExtraTools()) sources[`/tools/${t.slug}`] = t;
  for (const l of LOCALES)
    if (l !== "en" && getLocalTools(l).length) {
      for (const t of getLocalTools(l)) sources[toolPath(l, t)] = t;
      sources[ROUTES.tools[l]!] = [TOOLS_TEXT[l].hub, getLocalTools(l).map(card)];
    }
  if (getExtraTools().length) sources["/tools"] = [TOOLS_TEXT.en.hub, getExtraTools().map(card)];
  sources["/free-receipt-generator"] = DOC_PAGES.receipt;
  sources["/free-estimate-generator"] = DOC_PAGES.estimate;
  sources["/free-proforma-invoice-generator"] = DOC_PAGES.proforma;
  sources["/free-credit-note-generator"] = DOC_PAGES.credit_note;
  sources["/free-purchase-order-generator"] = DOC_PAGES.purchase_order;
  sources["/free-delivery-note-generator"] = DOC_PAGES.delivery_note;
  sources["/free-statement-of-account-generator"] = DOC_PAGES.statement;
  sources["/free-work-order-generator"] = DOC_PAGES.work_order;
  for (const l of LOCALES) {
    for (const e of getLocalTemplates(l)) sources[contentPath("templates", l, e.slug)] = e;
    for (const e of getLocalIndustries(l)) sources[contentPath("industries", l, e.slug)] = e;
  }
  for (const kind of ["templates", "industries"] as const) {
    for (const [l, path] of Object.entries(hubVersions(kind)) as [Locale, string][]) {
      const entries =
        l === "en"
          ? kind === "templates"
            ? getTemplates()
            : getIndustries()
          : kind === "templates"
            ? getLocalTemplates(l)
            : getLocalIndustries(l);
      const text = kind === "templates" ? CONTENT_TEXT[l].templateHub : CONTENT_TEXT[l].industryHub;
      sources[path] = [text, entries.map(card)];
    }
  }
  const all = sitemapEntries();
  for (const type of SITEMAP_TYPES) {
    for (const { path } of all[type]) {
      if (path in sources) continue;
      const { key, locale } = pageForPath(path);
      if (key) {
        sources[path] = fromRoute(key, locale);
        continue;
      }
      // An English page with its text in its own file (terms, privacy).
      const file = join(root, "app/(en)", path, "page.tsx");
      if (!existsSync(file))
        throw new Error(`no text source known for ${path}: add it to lib/page-sources.ts`);
      sources[path] = readFileSync(file, "utf8");
    }
  }
  return sources;
}

/** JSON with sorted keys, functions as their source, so the same text always gives the same hash. */
function stable(v: unknown): string {
  return JSON.stringify(v, (_k, x: unknown) => {
    if (typeof x === "function") return x.toString();
    if (x && typeof x === "object" && !Array.isArray(x))
      return Object.fromEntries(Object.entries(x).sort(([a], [b]) => a.localeCompare(b)));
    return x;
  });
}

export const fingerprint = (v: unknown) =>
  createHash("sha256").update(stable(v)).digest("hex").slice(0, 16);

/**
 * The ledger after today's changes: a page whose fingerprint changed, or a new page, gets `date`
 * (or its `seed` date, for the first fill); pages no longer in the sitemap are dropped.
 */
export function updateDates(
  prev: PageDates,
  sources: Record<string, unknown>,
  date: string,
  seed: Record<string, string> = {},
): { next: PageDates; changed: string[]; added: string[]; removed: string[] } {
  const next: PageDates = {};
  const changed: string[] = [];
  const added: string[] = [];
  for (const path of Object.keys(sources).sort()) {
    const hash = fingerprint(sources[path]);
    const old = prev[path];
    if (!old) {
      added.push(path);
      next[path] = { updated: seed[path] ?? date, hash };
    } else if (old.hash !== hash) {
      changed.push(path);
      next[path] = { updated: date, hash };
    } else next[path] = old;
  }
  const removed = Object.keys(prev).filter((p) => !(p in sources));
  return { next, changed, added, removed };
}
