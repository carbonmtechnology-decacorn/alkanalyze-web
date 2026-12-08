import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { pathways } from "@/data/pathways";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://carbonmfuel.com";
  const routes = [
    "",
    "/technology",
    "/technology/yieldboost",
    "/technology/magnet",
    "/specialty-chemicals",
    "/applications",
    "/outputs",
    "/why-us",
    "/about",
    "/impact",
    "/resources",
    "/news",
    "/contact",
    ...pathways.map((p) => `/pathways/${p.slug}`),
  ];
  return [
    ...routes.map((r) => ({
      url: base + r,
      changeFrequency: "monthly" as const,
      priority: r === "" ? 1 : r === "/specialty-chemicals" || r.startsWith("/pathways/p2jet") ? 0.9 : 0.7,
    })),
    ...blogPosts.map((p) => ({ url: base + "/resources/" + p.slug, changeFrequency: "yearly" as const, priority: 0.4 })),
  ];
}
