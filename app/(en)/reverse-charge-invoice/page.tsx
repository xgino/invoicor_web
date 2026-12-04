import { countryMetadata, CountryPage } from "@/components/sections/content/CountryRoute";

export const metadata = countryMetadata("reverse-charge-invoice");

export default function Page() {
  return <CountryPage slug="reverse-charge-invoice" />;
}
