import { createEditorialPage } from "@/lib/create-editorial-page";

const page = createEditorialPage("security");

export const generateMetadata = page.generateMetadata;
export default page.Page;
