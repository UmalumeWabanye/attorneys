import type { MetadataRoute } from "next";

import { attorneys } from "@/data/attorneys";
import { articles } from "@/data/articles";
import { firm } from "@/data/firm";
import { practiceAreas } from "@/data/practice-areas";

const BASE_URL = firm.siteUrl;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/practice-areas",
    "/attorneys",
    "/case-results",
    "/insights",
    "/about",
    "/contact",
    "/contact/confirmation",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const attorneyRoutes = attorneys.map((item) => `/attorneys/${item.slug}`);
  const practiceRoutes = practiceAreas.map((item) => `/practice-areas/${item.slug}`);
  const insightRoutes = articles.map((item) => `/insights/${item.slug}`);

  return [...staticRoutes, ...attorneyRoutes, ...practiceRoutes, ...insightRoutes].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
