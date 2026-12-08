import Link from "next/link";
import type { FeaturedProject } from "@/content/projects";
import advanced from "@/styles/advanced.module.css";
import styles from "@/styles/editorial.module.css";

export function ProjectCard({ project, flagship = false }: {
  readonly project: FeaturedProject;
  readonly flagship?: boolean;
}) {
  const { id, name, categories, status, collaboration, description, technologies, highlights, highlightsLabel, note, repository } = project;

  return (
    <article id={id} className={flagship ? styles.flagship : styles.projectCard} aria-labelledby={`${id}-title`}>
      <div className={styles.projectSummary}>
        <p className={styles.meta}>{flagship ? "Flagship project" : categories.join(" · ")}</p>
        <h3 id={`${id}-title`}>{name}</h3>
        {flagship && <p className={styles.projectCategory}>{categories.join(" · ")}</p>}
        {status && <p className={styles.projectStatus}>{status}</p>}
        {collaboration && <p className={styles.projectStatus}>{collaboration}</p>}
        <p>{description}</p>
        {note && <p className={styles.projectNote}>{note}</p>}
        <div className={advanced.linkRow}>
          <Link className={styles.sectionLink} href={`/projects/${id}`} prefetch={false} aria-label={`Read case study for ${name}`}>
            Read case study
          </Link>
          {repository && (
            <a className={styles.sectionLink} href={repository} aria-label={`View on GitHub · ${name}`}>
              View on GitHub
            </a>
          )}
        </div>
      </div>
      <div className={styles.projectDetails}>
        <dl>
          <dt>Technologies</dt>
          <dd>
            <ul className={styles.inlineList} role="list">
              {technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </dd>
          {highlights && (
            <>
              <dt>{highlightsLabel ?? "Highlights"}</dt>
              <dd>
                <ul className={styles.detailList}>
                  {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </dd>
            </>
          )}
        </dl>
      </div>
    </article>
  );
}
