import Image, { type ImageProps } from "next/image";

// Keep precompressed assets off the Worker image transformation endpoint.
export function StaticImage({ alt, ...props }: ImageProps) {
  return <Image {...props} alt={alt} unoptimized />;
}
