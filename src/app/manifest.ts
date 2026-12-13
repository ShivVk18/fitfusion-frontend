import type { MetadataRoute } from "next";
import { siteDescription, siteName } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteName}: free AI fitness coach`,
    short_name: siteName,
    description: siteDescription,
    id: "/",
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#E9E9E1",
    theme_color: "#E9E9E1",
    lang: "en-IN",
    categories: ["fitness", "health", "food"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
