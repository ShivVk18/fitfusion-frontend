import { ImageResponse } from "next/og";
import { VOLT_GRADIENT, antonFont } from "@/lib/share-image";

export const alt = "FitFusion. Eat mess. Lift heavy. Pay ₹0.";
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
          justifyContent: "center",
          padding: "0 80px",
          background: "#E9E9E1",
          color: "#111",
          fontFamily: "Anton",
          fontSize: 148,
          lineHeight: 1.08,
        }}
      >
        <div>EAT MESS.</div>
        <div>LIFT HEAVY.</div>
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            marginTop: 20,
            padding: "4px 32px",
            background: VOLT_GRADIENT,
            border: "6px solid #111",
            transform: "rotate(-2deg)",
          }}
        >
          PAY ₹0.
        </div>
        <div style={{ position: "absolute", right: 80, bottom: 60, fontSize: 44 }}>FITFUSION</div>
      </div>
    ),
    { ...size, fonts: [await antonFont()] }
  );
}
