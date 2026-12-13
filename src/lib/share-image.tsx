import { readFile } from "node:fs/promises";
import { join } from "node:path";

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

/** The black square with a lime dot, plus the name. */
export function ImageLogo({ size = 64 }: { size?: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: size * 0.3, fontSize: size * 0.66, fontWeight: 500 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: size,
          height: size,
          borderRadius: size * 0.32,
          background: "#0F1720",
        }}
      >
        <div style={{ display: "flex", width: size * 0.34, height: size * 0.34, borderRadius: 99, background: "#D9F36B" }} />
      </div>
      fitfusion
    </div>
  );
}
