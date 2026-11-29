import { countryMetadata, CountryPage } from "@/components/sections/content/CountryRoute";

export const metadata = countryMetadata("invoice-generator-switzerland");

export default function Page() {
  return <CountryPage slug="invoice-generator-switzerland" />;
}
