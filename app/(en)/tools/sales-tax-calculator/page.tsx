import { ExtraToolPage, extraToolMetadata } from "@/components/tools/ExtraToolRoute";

export const metadata = extraToolMetadata("sales-tax-calculator");

export default function Page() {
  return <ExtraToolPage slug="sales-tax-calculator" />;
}
