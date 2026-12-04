import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideView } from "@/components/sections/content/GuideView";
import { HubPage } from "@/components/sections/content/hub";
import { getGuide, getGuides } from "@/lib/content";
import { guideHubVersions, guideVersions } from "@/lib/content-guides";
import { pageUpdated } from "@/lib/page-dates";
import { buildMetadata } from "@/lib/seo";

/**
 * The guides (category GU, task S7): /guides is the hub, /guides/{slug} a guide, served by one
 * optional catch-all route. Static export refuses a route that builds no page, so the route file
 * (app/(en)/guides/[[...slug]]/page.tsx, a few lines re-exporting this module) is added with the
 * first guide; tests/unit/guides.test.ts fails if guides and the route file don't go together.
 */
export function generateStaticParams() {
  const guides = getGuides();
  if (guides.length === 0) return [];
  return [{ slug: [] }, ...guides.map((g) => ({ slug: [g.slug] }))];
}

const HUB = {
  title: "Invoicing Guides: How to Invoice and Get Paid | Invoicor",
  description:
    "Plain answers to invoicing questions: how to write and send an invoice, payment terms, invoices vs receipts and quotes, and what to do when a client doesn't pay.",
};

type Props = { params: Promise<{ slug?: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug = [] } = await params;
  if (slug.length === 0)
    return buildMetadata({ ...HUB, path: "/guides", languages: guideHubVersions() });
  const d = getGuide(slug[0]!);
  if (!d) return {};
  return buildMetadata({
    title: d.title,
    description: d.meta_description,
    path: `/guides/${d.slug}`,
    languages: guideVersions(d.slug),
  });
}

export async function GuidesPage({ params }: Props) {
  const { slug = [] } = await params;
  if (slug.length === 0) {
    const guides = getGuides();
    if (guides.length === 0) notFound();
    return (
      <HubPage
        path="/guides"
        name="Guides"
        eyebrow="Guides"
        title="Invoicing, explained plainly."
        subtitle="Short, honest answers to the questions small businesses ask about invoices: what to put on them, how to send them and how to get paid."
        items={guides.map((g) => ({
          href: `/guides/${g.slug}`,
          eyebrow: "Guide",
          title: g.h1,
          text: g.subtitle,
        }))}
        cta="Read the guide"
        campaign="guides-hub"
        explainer={
          <>
            <h2 className="font-heading text-h3 text-ink">From quote to payment</h2>
            <p>
              An invoice is one step in a short chain: you agree the work and the price, do the job,
              send the invoice with clear payment terms, and follow up if it isn&apos;t paid on
              time. Each guide covers one step, with a worked example and the mistakes that slow
              payment down.
            </p>
            <p>
              Where a rule depends on your country, the guide says so and links the source. For a
              ready-made layout, every guide links the templates and free tools that go with it.
            </p>
          </>
        }
      />
    );
  }
  const d = slug.length === 1 ? getGuide(slug[0]!) : undefined;
  if (!d) notFound();
  return <GuideView d={d} updated={pageUpdated(`/guides/${d.slug}`)} />;
}
