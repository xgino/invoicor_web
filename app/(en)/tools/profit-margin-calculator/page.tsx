import { ExtraToolPage, extraToolMetadata } from "@/components/tools/ExtraToolRoute";

export const metadata = extraToolMetadata("profit-margin-calculator");

export default function Page() {
  return <ExtraToolPage slug="profit-margin-calculator" />;
}
