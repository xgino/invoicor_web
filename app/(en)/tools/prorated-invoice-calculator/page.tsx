import { ExtraToolPage, extraToolMetadata } from "@/components/tools/ExtraToolRoute";

export const metadata = extraToolMetadata("prorated-invoice-calculator");

export default function Page() {
  return <ExtraToolPage slug="prorated-invoice-calculator" />;
}
