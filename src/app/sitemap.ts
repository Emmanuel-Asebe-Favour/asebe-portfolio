import type { MetadataRoute } from "next";
import { articles } from "@/content/blog";
import { projectCatalog } from "@/content/projects";
import { siteOrigin } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];

  const routes = [
    "/",
    "/blog",
    ...projectCatalog.map(({ id }) => `/projects/${id}`),
    ...articles.map(({ slug }) => `/blog/${slug}`),
  ];

  return routes.map((route) => ({ url: new URL(route, siteOrigin).href }));
}
