import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VWORLD",
    short_name: "VWORLD",
    description: "VWORLD online casino and sports betting, written for readers in Malaysia. 18+.",
    start_url: "/en",
    display: "browser",
    background_color: "#07090d",
    theme_color: "#07090d",
    icons: [{ src: "/images/brand-icon.png", sizes: "96x96", type: "image/png" }],
    lang: "en",
  };
}
