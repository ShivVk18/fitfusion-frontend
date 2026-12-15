/**
 * The FitFusion mark: a black rounded square holding a sky-blue progress ring that is
 * three-quarters done, with a lime dot in the gap: the last rep that closes it.
 * Keep in step with src/app/icon.svg and scripts/make-icons.mjs.
 */
export const LOGO_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">' +
  '<rect width="512" height="512" rx="160" fill="#0F1720"/>' +
  '<circle cx="256" cy="256" r="140" fill="none" stroke="#A9D8F0" stroke-width="50" stroke-linecap="round" stroke-dasharray="660 880" transform="rotate(-90 256 256)"/>' +
  '<circle cx="157" cy="157" r="44" fill="#D9F36B"/>' +
  "</svg>";

export const LOGO_DATA_URI = `data:image/svg+xml;base64,${Buffer.from(LOGO_SVG).toString("base64")}`;
