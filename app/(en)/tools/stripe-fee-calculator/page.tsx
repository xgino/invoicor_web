import { ExtraToolPage, extraToolMetadata } from "@/components/tools/ExtraToolRoute";

export const metadata = extraToolMetadata("stripe-fee-calculator");

export default function Page() {
  return <ExtraToolPage slug="stripe-fee-calculator" />;
}
