import { countryMetadata, CountryPage } from "@/components/sections/content/CountryRoute";

export const metadata = countryMetadata("invoice-generator-new-zealand");

export default function Page() {
  return <CountryPage slug="invoice-generator-new-zealand" />;
}
