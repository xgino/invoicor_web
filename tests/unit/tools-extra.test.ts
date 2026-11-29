import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { EXTRA_CALCULATORS } from "@/components/tools/extra";
import { relatedTools } from "@/components/tools/ToolPage";
import { PREFIXED_LOCALES } from "@/lib/i18n/config";
import { EXTRA_UI } from "@/lib/i18n/pages/tools/extra-ui";
import { getExtraTools, getLocalTools } from "@/lib/tools/extra";
import { toolsFor } from "@/lib/tools/registry";

/**
 * The TL tools (content/tools.json): each needs a calculator in components/tools/extra/index.tsx
 * and a route file app/(en)/tools/{slug}/page.tsx with
 *   import { ExtraToolPage, extraToolMetadata } from "@/components/tools/ExtraToolRoute";
 *   export const metadata = extraToolMetadata("{slug}");
 *   export default function Page() { return <ExtraToolPage slug="{slug}" />; }
 */
const DIR = "app/(en)/tools";
const routeFile = (slug: string) => join(DIR, slug, "page.tsx");
const CORE = new Set(["vat-calculator", "hours-calculator", "hourly-rate-calculator"]);

describe("TL tools", () => {
  it("gives every tool a calculator and a route file, and no calculator or route without one", () => {
    const tools = getExtraTools();
    expect(tools.filter((t) => !EXTRA_CALCULATORS[t.key]).map((t) => t.key)).toEqual([]);
    const keys = new Set(tools.map((t) => t.key));
    expect(Object.keys(EXTRA_CALCULATORS).filter((k) => !keys.has(k))).toEqual([]);
    const missing = tools
      .map((t) => routeFile(t.slug))
      .filter(
        (f, i) => !existsSync(f) || !readFileSync(f, "utf8").includes(`slug="${tools[i]!.slug}"`),
      );
    expect(missing).toEqual([]);
    const slugs = new Set(tools.map((t) => t.slug));
    const orphans = readdirSync(DIR).filter(
      (d) => existsSync(routeFile(d)) && !CORE.has(d) && !slugs.has(d),
    );
    expect(orphans).toEqual([]);
  });

  it("lists the TL tools after the translated ones, in each language only where they're written", () => {
    const en = toolsFor("en");
    expect(en.slice(0, 4).map((t) => t.key)).toEqual(["generator", "vat", "hours", "rate"]);
    expect(en.length).toBe(4 + getExtraTools().length);
    for (const l of PREFIXED_LOCALES) {
      const keys = toolsFor(l)
        .filter((t) => t.group)
        .map((t) => t.key)
        .sort();
      expect(keys).toEqual(
        getLocalTools(l)
          .map((t) => t.key)
          .sort(),
      );
      // Each local tool has its calculator and the language's labels.
      if (keys.length) expect(EXTRA_UI[l]).toBeDefined();
    }
  });

  it("suggests at most four related tools, its own section first", () => {
    const all = toolsFor("en");
    for (const me of all) {
      const r = relatedTools(all, me);
      expect(r.length).toBeLessThanOrEqual(4);
      expect(r.some((o) => o.key === me.key)).toBe(false);
      const same = all.filter((o) => o.key !== me.key && o.group === me.group).length;
      expect(r.slice(0, Math.min(same, 4)).every((o) => o.group === me.group)).toBe(true);
    }
  });
});
