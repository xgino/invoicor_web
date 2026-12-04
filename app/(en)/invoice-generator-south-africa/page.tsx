import { countryMetadata, CountryPage } from "@/components/sections/content/CountryRoute";

export const metadata = countryMetadata("invoice-generator-south-africa");

export default function Page() {
  return <CountryPage slug="invoice-generator-south-africa" />;
}
