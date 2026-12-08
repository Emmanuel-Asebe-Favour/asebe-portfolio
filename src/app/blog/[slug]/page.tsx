import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import { ArticleByline } from "@/components/blog/article-byline";
import { DetailPage } from "@/components/layout/detail-page";
import { articles } from "@/content/blog";
import { findArticle, readArticle } from "@/lib/articles";
import { publicUrl } from "@/lib/site-url";
import styles from "@/styles/advanced.module.css";

interface ArticlePageProps {
  readonly params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = findArticle((await params).slug);
  if (!article) notFound();

  const canonical = publicUrl(`/blog/${article.slug}`);

  return {
    alternates: canonical ? { canonical } : undefined,
    title: article.title,
    description: article.description,
    openGraph: {
      url: canonical,
      title: article.title,
      description: article.description,
      type: "article",
      publishedTime: `${article.publishedOn}T00:00:00Z`,
      section: article.category,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const metadata = findArticle((await params).slug);
  if (!metadata) notFound();

  const article = await readArticle(metadata);

  return (
    <DetailPage
      label="Engineering Blog"
      title={article.title}
      description={article.description}
      backHref="/blog"
      backLabel="All articles"
      details={<ArticleByline {...article} />}
    >
      <article className={styles.markdown} aria-label={article.title}>
        <Markdown skipHtml disallowedElements={["img"]} components={{ h1: "h2" }}>
          {article.markdown}
        </Markdown>
      </article>
    </DetailPage>
  );
}
