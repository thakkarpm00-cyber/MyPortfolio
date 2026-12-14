import type { MetadataRoute } from "next";
import { portfolioConfig } from "@/config/portfolio";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = portfolioConfig.seo.siteUrl.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/messages"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
