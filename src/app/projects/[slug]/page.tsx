import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/layout/detail-page";
import { PortfolioImage } from "@/components/ui/portfolio-image";
import { caseStudies, caseStudyTopics } from "@/content/case-studies";
import { projectCatalog, findProject, flagshipProject } from "@/content/projects";
import { publicUrl } from "@/lib/site-url";
import styles from "@/styles/advanced.module.css";

interface ProjectPageProps {
  readonly params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projectCatalog.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) notFound();

  const { summary } = caseStudies[project.id];
  const title = `${project.name} Case Study`;

  const canonical = publicUrl(`/projects/${project.id}`);

  return {
    alternates: canonical ? { canonical } : undefined,
    title,
    description: summary,
    openGraph: { title, url: canonical, description: summary, siteName: "ASEBE", type: "article" },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = findProject((await params).slug);
  if (!project) notFound();

  const { summary, status, sections, sources, screenshots, demo } = caseStudies[project.id];
  const projectStatus = project.status ?? status;
  const topics = caseStudyTopics.filter(([key]) => sections[key]?.length);
  const next = projectCatalog[(projectCatalog.indexOf(project) + 1) % projectCatalog.length];

  return (
    <DetailPage
      label={project.id === flagshipProject.id ? "Flagship Case Study" : "Project Case Study"}
      title={project.name}
      description={summary}
      backHref="/#projects"
      backLabel="Featured projects"
      details={
        <div className={styles.detailFacts}>
          <p>{project.categories.join(" · ")}</p>
          {projectStatus && <p>{projectStatus}</p>}
          {project.collaboration && <p>{project.collaboration}</p>}
          {(project.repository || demo) && (
            <div className={styles.linkRow}>
              {project.repository && <a href={project.repository}>GitHub repository</a>}
              {demo && <a href={demo}>Live demonstration</a>}
            </div>
          )}
        </div>
      }
    >
      <nav className={styles.contents} aria-label="Case study contents">
        <a href="#overview">Overview</a>
        <a href="#technology-stack">Technology stack</a>
        {topics.map(([key, label]) => <a key={key} href={`#${key}`}>{label}</a>)}
        {!!screenshots?.length && <a href="#screenshots">Screenshots</a>}
        {!!sources?.length && <a href="#project-sources">Project sources</a>}
      </nav>
      <div className={styles.caseStudy}>
        <section aria-labelledby="overview" className={styles.detailSection}>
          <h2 id="overview" tabIndex={-1}>Overview</h2>
          <p>{project.description}</p>
          {project.note && <p>{project.note}</p>}
        </section>
        <section aria-labelledby="technology-stack" className={styles.detailSection}>
          <h2 id="technology-stack" tabIndex={-1}>Technology stack</h2>
          <ul className={styles.tags} role="list">
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </section>
        {topics.map(([key, label]) => (
          <section key={key} aria-labelledby={key} className={styles.detailSection}>
            <h2 id={key} tabIndex={-1}>{label}</h2>
            {sections[key]?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
        {!!screenshots?.length && (
          <section aria-labelledby="screenshots" className={styles.detailSection}>
            <h2 id="screenshots" tabIndex={-1}>Screenshots</h2>
            <div className={styles.contentGrid}>
              {screenshots.map((screenshot) => (
                <figure key={screenshot.src}>
                  <PortfolioImage image={screenshot} sizes="(min-width: 48rem) 42vw, 95vw" />
                  {screenshot.caption && <figcaption>{screenshot.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </section>
        )}
        {!!sources?.length && (
          <section aria-labelledby="project-sources" className={styles.detailSection}>
            <h2 id="project-sources" tabIndex={-1}>Project sources</h2>
            <ul className={styles.sourceList}>
              {sources.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}
            </ul>
          </section>
        )}
        <nav aria-label="More project case studies" className={styles.detailFooter}>
          <Link href="/#projects">All featured projects</Link>
          <Link href={`/projects/${next.id}`}>Read about {next.name}</Link>
        </nav>
      </div>
    </DetailPage>
  );
}
