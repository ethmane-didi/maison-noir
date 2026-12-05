import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { OG_FONT, ogFonts } from "@/lib/og-fonts";

export const alt = "MAISON NOIR — The invisible signature. A fictional fragrance house.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/images/editorial/oud-atomiser-smoke.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#141412", color: "#F4F0E8", fontFamily: OG_FONT.sans }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, width: 620 }}>
          <div style={{ fontSize: 30, letterSpacing: 6, fontFamily: OG_FONT.text }}>MAISON NOIR</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 76, lineHeight: 1, fontFamily: OG_FONT.display }}>The invisible signature.</div>
            <div style={{ fontSize: 24, marginTop: 28, color: "#B3A28C" }}>
              Fragrances for the things words cannot express.
            </div>
          </div>
          <div style={{ fontSize: 18, color: "rgba(244,240,232,0.6)" }}>A fictional fragrance house · portfolio concept</div>
        </div>
        <img src={src} width={580} height={630} style={{ objectFit: "cover" }} alt="" />
      </div>
    ),
    { ...size, fonts: [...ogFonts] },
  );
}
