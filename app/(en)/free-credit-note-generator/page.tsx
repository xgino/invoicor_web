import type { Metadata } from "next";
import { GeneratorPage } from "@/components/sections/generator/GeneratorPage";
import { DOC_PAGES } from "@/lib/i18n/pages/generator/documents-en";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  ...DOC_PAGES.credit_note.meta,
  path: "/free-credit-note-generator",
  image: "/og-generator.png",
  locale: "en",
});

/** The free credit note generator (G page, task S6 mode "credit_note"). English only for now. */
export default function Page() {
  return <GeneratorPage locale="en" doc="credit_note" />;
}
