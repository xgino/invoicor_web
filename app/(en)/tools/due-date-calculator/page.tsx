import { ExtraToolPage, extraToolMetadata } from "@/components/tools/ExtraToolRoute";

export const metadata = extraToolMetadata("due-date-calculator");

export default function Page() {
  return <ExtraToolPage slug="due-date-calculator" />;
}
