import { ImageResponse } from "next/og";
import { isLocale } from "@/i18n/locales";

export const shareSize = { width: 1200, height: 630 };
export const shareContentType = "image/png";

export function shareImage(locale: string) {
  const language = isLocale(locale) && locale === "zh" ? "ZH" : "EN";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#07090d",
          color: "#f6f3ec",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, letterSpacing: 6 }}>
          <span style={{ color: "#e2b657" }}>VWORLD</span>
          <span>{language}</span>
        </div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.05, maxWidth: 900 }}>Slots, live casino, and sports</div>
        <div style={{ display: "flex", gap: 28, fontSize: 28, color: "#a8b1c2" }}>
          <span>Slots</span>
          <span>Live</span>
          <span>Sports</span>
        </div>
      </div>
    ),
    { ...shareSize },
  );
}
