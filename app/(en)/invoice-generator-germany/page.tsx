import { countryMetadata, CountryPage } from "@/components/sections/content/CountryRoute";

export const metadata = countryMetadata("invoice-generator-germany");

export default function Page() {
  return <CountryPage slug="invoice-generator-germany" />;
}
