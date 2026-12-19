import type { MetadataRoute } from "next";
import { getIndustries, getMarkets, getPosts, getProjects } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts, industries, markets] = await Promise.all([getProjects(), getPosts(), getIndustries(), getMarkets()]);
  const now = new Date();
  const page = (path: string, priority = 0.7, lastModified: Date = now) => ({ url: `${SITE_URL}${path}`, lastModified, priority });
  return [
    page("/", 1),
    page("/work", 0.9),
    page("/services", 0.9),
    page("/interactive-vr", 0.9),
    page("/industries", 0.8),
    page("/markets", 0.8),
    page("/about", 0.6),
    page("/insights", 0.8),
    page("/get-a-quote", 0.8),
    page("/privacy", 0.2),
    page("/terms", 0.2),
    ...industries.map((i) => page(`/industries/${i.slug}`, 0.8)),
    ...markets.map((m) => page(`/markets/${m.slug}`, 0.8)),
    ...projects.map((p) => page(`/work/${p.slug}`, 0.7)),
    ...posts.map((p) => page(`/insights/${p.slug}`, 0.7, new Date(p.publishedAt))),
  ];
}
