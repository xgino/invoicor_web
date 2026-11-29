import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getGuides, guideSchema } from "@/lib/content";
import { getLocalGuides, guideHubPath, guidePath, guideVersions } from "@/lib/content-guides";
import { LOCALES } from "@/lib/i18n/config";
import { GUIDE_TEXT } from "@/lib/i18n/pages/content/guides";
import { renderIndex, sitemapEntries } from "@/lib/sitemap";

/**
 * The guide page type (task S7). Static export refuses a route that builds no page, so the route
 * file is added with the first guide (components/sections/content/GuidesRoute.tsx explains).
 */
const ROUTE = "app/(en)/guides/[[...slug]]/page.tsx";

describe("guides", () => {
  it("has the route file exactly when there are guides", () => {
    // With the first guide, add ROUTE: import GuidesPage and re-export generateMetadata and
    // generateStaticParams from @/components/sections/content/GuidesRoute, plus
    // `export const dynamicParams = false;` and `export default GuidesPage;`.
    expect(existsSync(ROUTE)).toBe(getGuides().length > 0);
  });

  it("lists guides in their own sitemap, left out of the index while there are none", () => {
    const guides = sitemapEntries().guides;
    // Every language with guides adds its hub and its guides.
    const local = LOCALES.filter((l) => l !== "en").reduce(
      (n, l) => n + (getLocalGuides(l).length ? getLocalGuides(l).length + 1 : 0),
      0,
    );
    expect(guides.length).toBe(getGuides().length ? getGuides().length + 1 + local : 0);
    expect(renderIndex().includes("/sitemaps/guides.xml")).toBe(getGuides().length > 0);
  });

  it("accepts a complete guide and rejects one without sections", () => {
    const guide = {
      slug: "how-to-send-an-invoice",
      title: "How to Send an Invoice | Invoicor",
      meta_description: "How to send an invoice by email.",
      h1: "How to send an invoice",
      subtitle: "By email, as a PDF.",
      answer: "Attach the PDF to an email with a clear subject line.",
      sections: [
        {
          id: "by-email",
          heading: "By email",
          paragraphs: ["Attach the PDF."],
          table: [
            ["Way", "When"],
            ["Email", "Most clients"],
          ],
        },
      ],
      example: { title: "An invoice email", intro: "For a new client.", body: "Hi Sam, …" },
      faqs: [{ question: "Should the invoice be in the email body?", answer: "Attach it." }],
      templates: ["plumbing"],
    };
    expect(guideSchema.safeParse(guide).success).toBe(true);
    expect(guideSchema.safeParse({ ...guide, sections: [] }).success).toBe(false);
  });

  it("gives every language with guides its labels and a hub", () => {
    for (const l of LOCALES) {
      if (l === "en" || !getLocalGuides(l).length) continue;
      expect(GUIDE_TEXT[l], l).toBeDefined();
      expect(guideHubPath(l), l).toBeDefined();
    }
  });

  it("pairs each local guide with its English guide both ways (hreflang)", () => {
    for (const l of LOCALES) {
      if (l === "en") continue;
      for (const g of getLocalGuides(l)) {
        const versions = guideVersions(g.translation_of);
        expect(versions[l]).toBe(guidePath(l, g.slug));
        expect(versions.en).toBe(`/guides/${g.translation_of}`);
      }
    }
  });
});
