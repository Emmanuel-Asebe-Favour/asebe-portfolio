import Link from "next/link";
import type { Metadata } from "next";
import { ArticleByline } from "@/components/blog/article-byline";
import { DetailPage } from "@/components/layout/detail-page";
import { articles } from "@/content/blog";
import { readArticle } from "@/lib/articles";
import { publicUrl } from "@/lib/site-url";
import styles from "@/styles/advanced.module.css";

const canonical = publicUrl("/blog");

export const metadata: Metadata = {
  alternates: canonical ? { canonical } : undefined,
  title: "Engineering Blog",
  description: "Engineering notes on software development, backend systems, and artificial intelligence.",
  openGraph: {
    url: canonical,
    title: "Engineering Blog | ASEBE",
    description: "Engineering notes on software development, backend systems, and artificial intelligence.",
    type: "website",
  },
};

export default async function BlogPage() {
  const published = await Promise.all(
    [...articles].sort((a, b) => b.publishedOn.localeCompare(a.publishedOn)).map(readArticle),
  );

  return (
    <DetailPage
      label="Engineering Blog"
      title="Thoughts, lessons and discoveries."
      backHref="/"
      backLabel="Portfolio"
    >
      {published.length > 0 ? (
        <div className={styles.contentGrid}>
          {published.map((article) => (
            <article className={styles.contentCard} key={article.slug}>
              <h2><Link href={`/blog/${article.slug}`}>{article.title}</Link></h2>
              <ArticleByline {...article} />
              <p>{article.description}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className={styles.contentNote}>No articles have been published yet.</p>
      )}
    </DetailPage>
  );
}
