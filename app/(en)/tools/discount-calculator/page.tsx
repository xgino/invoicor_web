import { ExtraToolPage, extraToolMetadata } from "@/components/tools/ExtraToolRoute";

export const metadata = extraToolMetadata("discount-calculator");

export default function Page() {
  return <ExtraToolPage slug="discount-calculator" />;
}
