import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/about", "/programs", "/features", "/privacy", "/terms"],
      disallow: ["/dashboard", "/workouts", "/nutrition", "/progress", "/recovery", "/ai-coach", "/settings", "/api/"],
    },
  };
}
