import type { MetadataRoute } from "next";
import { cachedPosts } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/services"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/about"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.7 },
    { url: absoluteUrl("/blog"), changeFrequency: "weekly", priority: 0.6 },
    { url: absoluteUrl("/terms"), changeFrequency: "yearly", priority: 0.3 },
  ];
  // only Booki's own articles; mirrored Dev.to posts are noindex
  const posts: MetadataRoute.Sitemap = cachedPosts
    .filter((p) => p.local)
    .map((p) => ({ url: absoluteUrl(`/blog/${p.id}`), changeFrequency: "yearly", priority: 0.5 }));
  return [...pages, ...posts];
}
