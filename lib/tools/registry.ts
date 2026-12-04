import type { Locale } from "@/lib/i18n/config";
import { TOOLS_TEXT } from "@/lib/i18n/pages/tools";
import { ROUTES } from "@/lib/i18n/routes";
import { type ExtraTool, TOOL_ICON_NAMES, getLocalTools, toolPath } from "./extra";

/**
 * Every free tool (ROADMAP T1, HL2), in the order the /tools hub shows them. Used by the hub, the
 * tool pages, the sitemap and llms.txt, so a new tool needs an entry here, a route in
 * lib/i18n/routes.ts, its text in lib/i18n/pages/tools and a page.
 */
export type ToolKey = "generator" | "vat" | "hours" | "rate";

export interface Tool {
  /** A translated tool's key, or a TL tool's key from content/tools.json. */
  key: ToolKey | string;
  href: string;
  name: string;
  short: string;
  icon: "FileText" | "Percent" | "Clock" | "TrendingUp" | (typeof TOOL_ICON_NAMES)[number];
  featured?: boolean;
  /** The hub section (TL tools); the translated tools come first, without one. */
  group?: ExtraTool["group"];
}

const LIST: Array<{ key: ToolKey; icon: Tool["icon"]; featured?: boolean }> = [
  { key: "generator", icon: "FileText", featured: true },
  { key: "vat", icon: "Percent" },
  { key: "hours", icon: "Clock" },
  { key: "rate", icon: "TrendingUp" },
];

/**
 * The tools that exist in this language, with their local URL, name and description: the
 * translated ones, then the TL tools written in this language (content/{locale}/tools.json).
 */
export function toolsFor(locale: Locale): Tool[] {
  const core = LIST.flatMap((t) => {
    const href = ROUTES[t.key][locale];
    return href ? [{ ...t, href, ...TOOLS_TEXT[locale].tools[t.key] }] : [];
  });
  return [
    ...core,
    ...getLocalTools(locale).map((t) => ({
      key: t.key,
      href: toolPath(locale, t),
      name: t.name,
      short: t.short,
      icon: t.icon,
      group: t.group,
    })),
  ];
}

/** The English tools (sitemap, llms.txt). */
export const TOOLS: Tool[] = toolsFor("en");
