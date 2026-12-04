import { ExtraToolPage, extraToolMetadata } from "@/components/tools/ExtraToolRoute";

export const metadata = extraToolMetadata("retainage-calculator");

export default function Page() {
  return <ExtraToolPage slug="retainage-calculator" />;
}
