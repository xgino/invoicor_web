import type { Metadata } from "next";
import { GeneratorPage } from "@/components/sections/generator/GeneratorPage";
import { DOC_PAGES } from "@/lib/i18n/pages/generator/documents-en";
import { alternatesFor } from "@/lib/i18n/routes";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  ...DOC_PAGES.proforma.meta,
  path: "/free-proforma-invoice-generator",
  image: "/og-generator.png",
  locale: "en",
  languages: alternatesFor("proforma"),
});

/** The free proforma generator (G page, task S6 mode "proforma"). English only for now. */
export default function Page() {
  return <GeneratorPage locale="en" doc="proforma" />;
}
