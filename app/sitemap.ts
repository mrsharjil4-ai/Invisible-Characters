import type { MetadataRoute } from "next";
import { INITIAL_BLOG_POSTS } from "@/lib/blog-data";
import { UNICODE_PAGE_SLUGS } from "@/lib/unicode-pages-data";

const BASE_URL = "https://invisiblecharacters.io";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" }[] = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/free-fire-text", priority: 0.9, changeFrequency: "weekly" },
    { path: "/text-tools", priority: 0.9, changeFrequency: "weekly" },
    { path: "/unicode-text-converter", priority: 0.85, changeFrequency: "weekly" },
    { path: "/text-spacer", priority: 0.85, changeFrequency: "weekly" },
    { path: "/text-repeater", priority: 0.85, changeFrequency: "weekly" },
    { path: "/reverse-text", priority: 0.8, changeFrequency: "monthly" },
    { path: "/upside-down-text", priority: 0.8, changeFrequency: "monthly" },
    { path: "/mirror-text-generator", priority: 0.8, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.85, changeFrequency: "weekly" },
    { path: "/about", priority: 0.6, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.6, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.5, changeFrequency: "monthly" },
    { path: "/terms-and-conditions", priority: 0.5, changeFrequency: "monthly" },
    { path: "/disclaimer", priority: 0.5, changeFrequency: "monthly" },
  ];

  const unicodeRoutes = UNICODE_PAGE_SLUGS.map((slug) => ({
    url: `${BASE_URL}/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const blogRoutes = INITIAL_BLOG_POSTS.filter((post) => post.status === "published").map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.createdAt || now),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${BASE_URL}${route.path === "/" ? "" : route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...unicodeRoutes,
    ...blogRoutes,
  ];
}
