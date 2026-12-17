import type { MetadataRoute } from "next";
import { getSiteBaseUrl } from "@/lib/supabase/env";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteBaseUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/about",
          "/services",
          "/pmu",
          "/mayon-elara",
          "/map-academy",
          "/contact",
          "/privacy-policy",
        ],
        disallow: ["/admin", "/admin/", "/adminlogin", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
