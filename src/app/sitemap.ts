import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date("2026-12-13"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/plain`,
      lastModified: new Date("2026-12-13"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
