import { ExtraToolPage, extraToolMetadata } from "@/components/tools/ExtraToolRoute";

export const metadata = extraToolMetadata("markup-calculator");

export default function Page() {
  return <ExtraToolPage slug="markup-calculator" />;
}
