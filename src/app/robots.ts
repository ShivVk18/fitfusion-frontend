import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/ai-coach",
        "/dashboard",
        "/nutrition",
        "/offline",
        "/programs",
        "/progress",
        "/recovery",
        "/reminders",
        "/settings",
        "/timer",
        "/workouts",
      ],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
