import { countryMetadata, CountryPage } from "@/components/sections/content/CountryRoute";

export const metadata = countryMetadata("invoice-generator-nigeria");

export default function Page() {
  return <CountryPage slug="invoice-generator-nigeria" />;
}
