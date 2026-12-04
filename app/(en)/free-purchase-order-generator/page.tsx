import type { Metadata } from "next";
import { GeneratorPage } from "@/components/sections/generator/GeneratorPage";
import { DOC_PAGES } from "@/lib/i18n/pages/generator/documents-en";
import { alternatesFor } from "@/lib/i18n/routes";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  ...DOC_PAGES.purchase_order.meta,
  path: "/free-purchase-order-generator",
  image: "/og-generator.png",
  locale: "en",
  languages: alternatesFor("purchase_order"),
});

/** The free purchase order generator (G page, task S8 mode "purchase_order"). English only for now. */
export default function Page() {
  return <GeneratorPage locale="en" doc="purchase_order" />;
}
