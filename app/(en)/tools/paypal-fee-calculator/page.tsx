import { ExtraToolPage, extraToolMetadata } from "@/components/tools/ExtraToolRoute";

export const metadata = extraToolMetadata("paypal-fee-calculator");

export default function Page() {
  return <ExtraToolPage slug="paypal-fee-calculator" />;
}
