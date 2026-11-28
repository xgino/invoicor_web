import { GuidesPage } from "@/components/sections/content/GuidesRoute";

// The guides hub and pages (task S7): the logic is in components/sections/content/GuidesRoute.tsx.
export const dynamicParams = false;
export { generateMetadata, generateStaticParams } from "@/components/sections/content/GuidesRoute";
export default GuidesPage;
