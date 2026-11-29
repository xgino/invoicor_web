import { ExtraToolPage, extraToolMetadata } from "@/components/tools/ExtraToolRoute";

export const metadata = extraToolMetadata("early-payment-discount-calculator");

export default function Page() {
  return <ExtraToolPage slug="early-payment-discount-calculator" />;
}
