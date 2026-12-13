/** Public address of the site, used for canonical links, the sitemap and share images. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_APP_URL ||
  process.env.CLIENT_URL ||
  "http://localhost:3000"
).replace(/\/$/, "");

export const siteName = "FitFusion";
export const siteTagline = "Train smarter on mess food, for free";
export const siteDescription =
  "A free AI fitness coach for hostel, PG and shared-flat life. It plans your workouts, turns the mess menu into protein and counts your reps out loud.";

/** Shown as "Contact" in the footer. The link stays hidden until this is set. */
export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
