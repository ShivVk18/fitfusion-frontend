import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Anton for next/og images, which cannot use next/font. */
export async function antonFont() {
  const data = await readFile(join(process.cwd(), "src/assets/Anton-Regular.ttf"));
  return { name: "Anton", data, weight: 400 as const, style: "normal" as const };
}

export const VOLT_GRADIENT = "linear-gradient(135deg, #C6F432, #F0FF8A)";

/** The card look (2px outline, solid offset shadow), scaled up for images. */
export const imageCard = {
  display: "flex",
  border: "5px solid #111",
  borderRadius: 32,
  boxShadow: "12px 12px 0 #111",
} as const;
