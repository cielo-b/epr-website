import { sectionPage } from "@/components/Section";

const section = sectionPage("department", "departments", (t) => t.departments);
export const generateMetadata = section.generateMetadata;
export default section.Page;
