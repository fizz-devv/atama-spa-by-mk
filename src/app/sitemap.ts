import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/spa";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/soins", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/bons-cadeaux", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/acces-contact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/mentions-legales", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: new Date("2026-12-17"),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
