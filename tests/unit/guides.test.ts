import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getGuides, guideSchema } from "@/lib/content";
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
    expect(guides.length).toBe(getGuides().length ? getGuides().length + 1 : 0);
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
});
