import type { Metadata } from "next";
import { GeneratorPage } from "@/components/sections/generator/GeneratorPage";
import { DOC_PAGES } from "@/lib/i18n/pages/generator/documents-en";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  ...DOC_PAGES.statement.meta,
  path: "/free-statement-of-account-generator",
  image: "/og-generator.png",
  locale: "en",
});

/** The free statement generator (G page, task S8 mode "statement"). English only for now. */
export default function Page() {
  return <GeneratorPage locale="en" doc="statement" />;
}
