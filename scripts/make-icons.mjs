// Renders the app icons from the logo mark. Run with: node scripts/make-icons.mjs
import sharp from "sharp";

const ring = (scale = 1) =>
  `<g transform="translate(256 256) scale(${scale}) translate(-256 -256)">` +
  '<circle cx="256" cy="256" r="140" fill="none" stroke="#A9D8F0" stroke-width="50" stroke-linecap="round" stroke-dasharray="660 880" transform="rotate(-90 256 256)"/>' +
  '<circle cx="157" cy="157" r="44" fill="#D9F36B"/></g>';

const svg = (body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${body}</svg>`);
const rounded = svg('<rect width="512" height="512" rx="160" fill="#0F1720"/>' + ring());
// Full bleed for iOS and maskable icons: the OS applies its own mask. Mark kept inside the 80% safe zone.
const square = svg('<rect width="512" height="512" fill="#0F1720"/>' + ring(0.8));

await sharp(rounded).resize(192).png().toFile("public/icons/icon-192.png");
await sharp(rounded).resize(512).png().toFile("public/icons/icon-512.png");
await sharp(square).resize(512).flatten({ background: "#0F1720" }).png().toFile("public/icons/icon-maskable-512.png");
await sharp(square).resize(180).flatten({ background: "#0F1720" }).png().toFile("src/app/apple-icon.png");
console.log("icons written");
