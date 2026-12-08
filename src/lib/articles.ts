import "server-only";

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { articles, type ArticleMetadata } from "@/content/blog";

export function findArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export async function readArticle(metadata: ArticleMetadata) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(metadata.slug)) {
    throw new Error("Published article slugs must use lowercase letters, digits, and hyphens.");
  }

  const markdown = await readFile(join(process.cwd(), "src/content/blog/posts", `${metadata.slug}.md`), "utf8");
  const words = markdown.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)?.length ?? 0;

  return { ...metadata, markdown, readingMinutes: Math.max(1, Math.ceil(words / 220)) };
}
