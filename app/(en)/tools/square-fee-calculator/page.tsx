import { ExtraToolPage, extraToolMetadata } from "@/components/tools/ExtraToolRoute";

export const metadata = extraToolMetadata("square-fee-calculator");

export default function Page() {
  return <ExtraToolPage slug="square-fee-calculator" />;
}
