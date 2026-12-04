import { ExtraToolPage, extraToolMetadata } from "@/components/tools/ExtraToolRoute";

export const metadata = extraToolMetadata("invoice-number-generator");

export default function Page() {
  return <ExtraToolPage slug="invoice-number-generator" />;
}
