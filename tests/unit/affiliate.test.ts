import { describe, expect, it } from "vitest";
import { affiliateMeta, affiliateVars } from "@/components/sections/affiliate/AffiliatePage";
import { LOCALES, type Locale } from "@/lib/i18n/config";
import { AFFILIATE_TEXT } from "@/lib/i18n/pages/affiliate";
import { ROUTES } from "@/lib/i18n/routes";

const KNOWN = new Set([...Object.keys(affiliateVars("en")), "plan", "price", "k", "i"]);
const placeholders = (o: unknown): string[] =>
  typeof o === "string"
    ? [...o.matchAll(/\{(\w+)\}/g)].map((m) => m[1]!)
    : o && typeof o === "object"
      ? Object.values(o).flatMap(placeholders)
      : [];

describe("affiliate page (P6)", () => {
  it("has text in exactly the languages that have a route", () => {
    const routed = LOCALES.filter((l) => ROUTES.affiliate[l]);
    const written = LOCALES.filter((l) => AFFILIATE_TEXT[l]);
    expect(written).toEqual(routed);
    expect(routed).not.toContain("it");
    expect(routed).not.toContain("nb");
  });

  it("only uses placeholders the page fills", () => {
    for (const l of Object.keys(AFFILIATE_TEXT) as Locale[])
      for (const p of placeholders(AFFILIATE_TEXT[l])) expect(KNOWN, `${l}: {${p}}`).toContain(p);
  });

  it("keeps the facts in every language: commission, payout minimum, lengths", () => {
    for (const l of Object.keys(AFFILIATE_TEXT) as Locale[]) {
      const m = affiliateMeta(l);
      expect(m.title).toContain("20");
      expect(m.title.length).toBeLessThanOrEqual(62);
      expect(m.description.length).toBeLessThanOrEqual(160);
      expect(m.title + m.description).not.toMatch(/\{\w+\}/);
      if (l !== "en") expect(JSON.stringify(AFFILIATE_TEXT[l])).toContain("GoMarketMe");
    }
    expect(affiliateVars("de").min).toBe("25 €");
    expect(affiliateVars("en").proM).toBe("$1.60");
  });
});
