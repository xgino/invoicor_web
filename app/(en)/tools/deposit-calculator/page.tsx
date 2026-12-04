import { ExtraToolPage, extraToolMetadata } from "@/components/tools/ExtraToolRoute";

export const metadata = extraToolMetadata("deposit-calculator");

export default function Page() {
  return <ExtraToolPage slug="deposit-calculator" />;
}
