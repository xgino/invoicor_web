import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { contentRoutes } from "@/components/sections/content/localized";
import {
  countrySchema,
  countryVersions,
  getCountries,
  getLocalPages,
  localVersions,
  presetHref,
} from "@/lib/content-countries";
import { PREFIXED_LOCALES } from "@/lib/i18n/config";
import { localizedPaths } from "@/lib/i18n/routes";

/**
 * The country page type (task S3). English country pages live at the site root, which the language
 * routes share, so each has its own route file; components/sections/content/CountryRoute.tsx shows
 * what goes in it.
 */
const EN = "app/(en)";
const routeFile = (slug: string) => join(EN, slug, "page.tsx");

describe("country pages", () => {
  it("has a route file for every English country page, and no route file without one", () => {
    const missing = getCountries()
      .filter(
        (c) =>
          !existsSync(routeFile(c.slug)) ||
          !readFileSync(routeFile(c.slug), "utf8").includes(`slug="${c.slug}"`),
      )
      .map((c) => routeFile(c.slug));
    expect(missing).toEqual([]);
    const slugs = new Set(getCountries().map((c) => c.slug));
    const orphans = readdirSync(EN).filter((dir) => {
      const file = routeFile(dir);
      return (
        existsSync(file) &&
        readFileSync(file, "utf8").includes("CountryRoute") &&
        !slugs.has(dir) &&
        dir !== "countries"
      );
    });
    expect(orphans).toEqual([]);
  });

  it("has the /countries hub exactly when there are English country pages", () => {
    expect(existsSync(join(EN, "countries", "page.tsx"))).toBe(getCountries().length > 0);
  });

  it("gives local pages slugs that no other page in their language uses", () => {
    const clashes = PREFIXED_LOCALES.flatMap((l) => {
      const taken = new Set([
        ...localizedPaths(l).map((p) => p.segments.join("/")),
        ...contentRoutes(l)
          .filter((r) => r.route.kind !== "local")
          .map((r) => r.segments[0]),
      ]);
      return getLocalPages(l)
        .filter((p) => taken.has(p.slug))
        .map((p) => `/${l}/${p.slug}`);
    });
    expect(clashes).toEqual([]);
  });

  it("pairs a local page and its English country page both ways (hreflang)", () => {
    for (const l of PREFIXED_LOCALES)
      for (const p of getLocalPages(l)) {
        const v = localVersions(l, p.slug);
        expect(v[l]).toBe(`/${l}/${p.slug}`);
        if (p.translation_of) {
          expect(v.en).toBe(`/${p.translation_of}`);
          expect(countryVersions(p.translation_of)[l]).toBe(`/${l}/${p.slug}`);
        } else expect(v.en).toBeUndefined();
      }
  });

  it("opens the generator with the country's currency and tax rate", () => {
    const e = { preset: { currency: "GBP", tax_rate: 20, label: "Standard VAT 20%" } };
    expect(presetHref("/free-invoice-generator", e as never)).toBe(
      "/free-invoice-generator?currency=GBP&tax=20",
    );
    expect(presetHref("/de/rechnungsgenerator", {} as never)).toBe("/de/rechnungsgenerator");
  });

  it("requires a dated official source for every page", () => {
    const page = {
      slug: "invoice-generator-uk",
      title: "UK VAT Invoice Requirements | Invoicor",
      meta_description: "What a UK VAT invoice must show.",
      h1: "UK VAT invoice requirements",
      subtitle: "What HMRC expects on an invoice.",
      kind: "country",
      country: "United Kingdom",
      answer: "A VAT invoice must show …",
      checklist: [{ title: "Your VAT number", text: "If you're registered." }],
      sources: [
        { title: "HMRC VAT Notice 700/21", url: "https://www.gov.uk/x", checked: "2026-11-28" },
      ],
    };
    expect(countrySchema.safeParse(page).success).toBe(true);
    expect(countrySchema.safeParse({ ...page, sources: [] }).success).toBe(false);
    expect(
      countrySchema.safeParse({ ...page, sources: [{ ...page.sources[0], checked: "Nov 2026" }] })
        .success,
    ).toBe(false);
  });
});
