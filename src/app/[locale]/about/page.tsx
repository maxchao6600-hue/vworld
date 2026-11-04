import { createEditorialPage } from "@/lib/create-editorial-page";

const route = createEditorialPage("about");

export const generateMetadata = route.generateMetadata;
export default route.Page;
