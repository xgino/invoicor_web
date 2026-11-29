import type { Metadata } from "next";
import { GeneratorPage } from "@/components/sections/generator/GeneratorPage";
import { DOC_PAGES } from "@/lib/i18n/pages/generator/documents-en";
import { alternatesFor } from "@/lib/i18n/routes";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  ...DOC_PAGES.receipt.meta,
  path: "/free-receipt-generator",
  image: "/og-generator.png",
  locale: "en",
  languages: alternatesFor("receipt"),
});

/** The free receipt generator (G page, task S6 mode "receipt"). English only for now. */
export default function Page() {
  return <GeneratorPage locale="en" doc="receipt" />;
}
