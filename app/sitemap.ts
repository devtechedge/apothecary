import type { MetadataRoute } from "next";
import { listSupplements, SNAPSHOT_DATE } from "@/lib/data";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://apothecary-phi.vercel.app";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/supplements", "/compare", "/protocol", "/methodology", "/safety"].map((p) => ({
    url: `${base}${p}`,
    lastModified: SNAPSHOT_DATE,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.7,
  }));
  const supplementPages = listSupplements().map((s) => ({
    url: `${base}/supplements/${s.slug}`,
    lastModified: s.lastReviewed,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));
  return [...staticPages, ...supplementPages];
}

