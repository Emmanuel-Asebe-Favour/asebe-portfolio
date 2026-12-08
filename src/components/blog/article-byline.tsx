import { formatPublicationDate } from "@/lib/publication-date";
import styles from "@/styles/advanced.module.css";

export function ArticleByline({ category, publishedOn, readingMinutes }: {
  readonly category: string;
  readonly publishedOn: string;
  readonly readingMinutes: number;
}) {
  return (
    <p className={styles.byline}>
      <span>{category}</span>
      <time dateTime={publishedOn}>{formatPublicationDate(publishedOn)}</time>
      <span>{readingMinutes} min read</span>
    </p>
  );
}
