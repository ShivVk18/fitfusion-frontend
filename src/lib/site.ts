/** Public address of the site, used for canonical links, the sitemap and share images. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_APP_URL ||
  process.env.CLIENT_URL ||
  "http://localhost:3000"
).replace(/\/$/, "");

export const siteName = "FitFusion";
export const siteTagline = "Free AI fitness coach for hostel and PG life";
export const siteDescription =
  "Turn your mess menu into a protein plan, get your reps counted out loud and eat well on a hostel budget. Free forever, no ads.";
