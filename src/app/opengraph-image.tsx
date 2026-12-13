import { ImageResponse } from "next/og";
import { ImageLogo, SKY, urbanistFonts } from "@/lib/share-image";

export const alt = "FitFusion. Train smarter on mess food. Pay nothing. Ever.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: SKY,
          color: "#0F1720",
          fontFamily: "Urbanist",
          fontWeight: 300,
        }}
      >
        <ImageLogo size={72} />
        <div style={{ display: "flex", flexDirection: "column", fontSize: 88, lineHeight: 1.1, letterSpacing: -3 }}>
          <div>Train smarter on mess food.</div>
          <div>Pay nothing. Ever.</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 30, fontWeight: 500 }}>
          <div style={{ display: "flex", padding: "14px 30px", borderRadius: 99, background: "#D9F36B" }}>Free forever</div>
          <div style={{ display: "flex", padding: "14px 30px", borderRadius: 99, background: "rgba(255,255,255,0.72)" }}>
            Free AI fitness coach for hostel, PG and shared-flat life
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: await urbanistFonts() }
  );
}
