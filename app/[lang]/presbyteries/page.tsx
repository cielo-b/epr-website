import { sectionPage } from "@/components/Section";

const section = sectionPage("presbytery", "presbyteries", (t) => t.presbyteries);
export const generateMetadata = section.generateMetadata;
export default section.Page;
