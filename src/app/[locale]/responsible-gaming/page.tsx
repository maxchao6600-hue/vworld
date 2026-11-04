import { createEditorialPage } from "@/lib/create-editorial-page";

const route = createEditorialPage("responsible");

export const generateMetadata = route.generateMetadata;
export default route.Page;
