import type { MetadataRoute } from "next";\nimport { SITE_URL } from "@/lib/site";

const base = SITE_URL;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: `${base}/sitemap.xml`,
  };
}



