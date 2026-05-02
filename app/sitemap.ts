import type { MetadataRoute } from "next";
import { tasks } from "@/lib/data";

const BASE = "https://reverseturk.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/tasks`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE}/post`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/agents`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    ...tasks.map((t) => ({
      url: `${BASE}/tasks/${t.slug}`,
      lastModified: new Date(t.createdAt),
      changeFrequency: "daily" as const,
      priority: 0.6,
    })),
  ];
}
