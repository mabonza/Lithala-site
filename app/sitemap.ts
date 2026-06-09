import type { MetadataRoute } from "next";
import { services, trainingCourses } from "@/lib/data";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.lithala.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: SITE_URL, priority: 1.0, changeFrequency: "weekly" as const },
    { url: `${SITE_URL}/about`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${SITE_URL}/services`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${SITE_URL}/training`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${SITE_URL}/online-courses`, priority: 0.8, changeFrequency: "weekly" as const },
    { url: `${SITE_URL}/blog`, priority: 0.8, changeFrequency: "daily" as const },
    { url: `${SITE_URL}/contact`, priority: 0.7, changeFrequency: "yearly" as const },
  ];

  const servicePages = services.map((s) => ({
    url: `${SITE_URL}/services/${s.slug}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  }));

  const trainingPages = trainingCourses.map((c) => ({
    url: `${SITE_URL}/training/${c.slug}`,
    priority: 0.7,
    changeFrequency: "monthly" as const,
  }));

  return [
    ...staticPages,
    ...servicePages,
    ...trainingPages,
  ].map((page) => ({
    url: page.url,
    lastModified: new Date(),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
