import { sectionPage } from "@/components/Section";

const section = sectionPage("business", "business", (t) => t.business);
export const generateMetadata = section.generateMetadata;
export default section.Page;
