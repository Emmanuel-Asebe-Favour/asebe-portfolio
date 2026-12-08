export interface ArticleMetadata {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly category: string;
  /** ISO calendar date of publication. */
  readonly publishedOn: `${number}-${number}-${number}`;
}

// This index is the publication allowlist. Each entry resolves to posts/<slug>.md.
export const articles: readonly ArticleMetadata[] = [];
