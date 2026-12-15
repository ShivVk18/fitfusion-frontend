import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { LOGO_DATA_URI } from "@/lib/logo-svg";

/** Urbanist for next/og images, which cannot use next/font. */
export async function urbanistFonts() {
  const load = async (file: string, weight: 300 | 500) => ({
    name: "Urbanist",
    data: await readFile(join(process.cwd(), "src/assets", file)),
    weight,
    style: "normal" as const,
  });
  return Promise.all([load("Urbanist-Light.ttf", 300), load("Urbanist-Medium.ttf", 500)]);
}

export const SKY = "linear-gradient(160deg, #C9E8F7, #9FD0EA)";

/** The mark (ring and lime dot), plus the name. */
export function ImageLogo({ size = 64 }: { size?: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: size * 0.3, fontSize: size * 0.66 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={LOGO_DATA_URI} width={size} height={size} alt="" />
      <div style={{ display: "flex" }}>
        <span style={{ fontWeight: 300 }}>fit</span>
        <span style={{ fontWeight: 500 }}>fusion</span>
      </div>
    </div>
  );
}
