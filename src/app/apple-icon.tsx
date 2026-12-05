import { ImageResponse } from "next/og";
import { OG_FONT, ogFonts } from "@/lib/og-fonts";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#141412",
          color: "#F4F0E8",
          fontFamily: OG_FONT.text,
        }}
      >
        <div style={{ fontSize: 84, letterSpacing: 2 }}>MN</div>
        <div style={{ width: 64, height: 2, background: "#B3A28C", marginTop: 6 }} />
      </div>
    ),
    { ...size, fonts: [...ogFonts] },
  );
}
