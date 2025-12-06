import { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/constants";

// Remove trailing slash from BASE_URL for sitemap URL
const baseUrl = BASE_URL.replace(/\/$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
