import { shareContentType, shareImage, shareSize } from "@/lib/share-image";

export const size = shareSize;
export const contentType = shareContentType;
export const alt = "VWORLD";

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return shareImage(locale);
}
