import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/dashboard/",
        "/weebhook/",
        "/login",
        "/register",
      ],
    },
    sitemap: "https://your-domain.com/sitemap.xml",
  };
}