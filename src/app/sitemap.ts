import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/register", "/privacy", "/terms"].map((path) => ({
    url: `${siteUrl}${path || "/"}`,
  }));
}
