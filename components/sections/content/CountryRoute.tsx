import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HubPage } from "@/components/sections/content/hub";
import { countryVersions, getCountries, getCountry, REGIONS } from "@/lib/content-countries";
import { pageUpdated } from "@/lib/page-dates";
import { buildMetadata } from "@/lib/seo";
import { CountryView } from "./CountryView";

/**
 * The English country pages (CT, task S3) at the site root (/invoice-generator-uk). The root is
 * shared with the language routes, so each page has its own route file:
 *
 *   app/(en)/{slug}/page.tsx
 *     import { countryMetadata, CountryPage } from "@/components/sections/content/CountryRoute";
 *     export const metadata = countryMetadata("{slug}");
 *     export default function Page() { return <CountryPage slug="{slug}" />; }
 *
 * and the hub app/(en)/countries/page.tsx re-exports `countriesHubMetadata` and `CountriesHub`.
 * tests/unit/countries.test.ts fails when an entry and its route file don't go together.
 */
export const HUB = { name: "Invoicing by country", href: "/countries" };

export function countryMetadata(slug: string): Metadata {
  const d = getCountry(slug);
  if (!d) throw new Error(`content/countries.json has no "${slug}"`);
  return buildMetadata({
    title: d.title,
    description: d.meta_description,
    path: `/${d.slug}`,
    languages: countryVersions(d.slug),
  });
}

export function CountryPage({ slug }: { slug: string }) {
  const d = getCountry(slug);
  if (!d) notFound();
  return <CountryView d={d} locale="en" hub={HUB} updated={pageUpdated(`/${d.slug}`)} />;
}

export const countriesHubMetadata: Metadata = buildMetadata({
  title: "Invoice Requirements by Country | Invoicor",
  description:
    "What an invoice must show in each country, with the tax rates and the official sources, plus cross-border invoicing. Then make one free.",
  path: "/countries",
});

export function CountriesHub() {
  const all = getCountries();
  return (
    <HubPage
      path="/countries"
      name={HUB.name}
      eyebrow="By country"
      title="Invoice requirements by country."
      subtitle="What an invoice must show where you or your client are, with the official source for every rule."
      items={[
        ...REGIONS.flatMap((r) => all.filter((c) => c.kind === "country" && c.region === r)),
        ...all.filter((c) => c.kind === "country" && !c.region),
        ...all.filter((c) => c.kind === "topic"),
      ].map((c) => ({
        href: `/${c.slug}`,
        eyebrow: c.country,
        title: c.h1,
        text: c.subtitle,
        group: c.kind === "topic" ? "Cross-border invoicing" : (c.region ?? "Countries"),
      }))}
      cta="See the rules"
      campaign="countries-hub"
      explainer={
        <>
          <h2 className="font-heading text-h3 text-ink">Why the country matters</h2>
          <p>
            Most invoices look alike, but each country decides what makes one valid for tax: which
            numbers must appear, when tax is shown, which notes are required and when a simplified
            invoice is enough. Each page lists those rules with the official source and the date we
            checked it.
          </p>
          <p>
            Some countries require electronic invoices through a government system for some or all
            sales. Where a PDF isn&apos;t enough, the page says so plainly.
          </p>
        </>
      }
    />
  );
}
