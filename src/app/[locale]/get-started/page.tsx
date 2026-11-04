import { createEditorialPage } from "@/lib/create-editorial-page";

const route = createEditorialPage("getStarted");

export const generateMetadata = route.generateMetadata;
export default route.Page;
