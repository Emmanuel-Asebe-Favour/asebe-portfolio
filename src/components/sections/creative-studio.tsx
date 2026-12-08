import { EditorialSection } from "@/components/sections/editorial-section";
import { PortfolioImage } from "@/components/ui/portfolio-image";
import { creativeProjects, type CreativeProject } from "@/content/studio";
import editorial from "@/styles/editorial.module.css";
import styles from "@/styles/advanced.module.css";

function CreativeProjectCard({ project }: { readonly project: CreativeProject }) {
  const { media } = project;

  return (
    <article className={styles.contentCard}>
      <p className={editorial.meta}>{project.discipline}</p>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      {media?.kind === "image" && <PortfolioImage image={media.image} sizes="(min-width: 48rem) 45vw, 95vw" />}
      {media?.kind === "video" && (
        <video className={styles.image} src={media.src} poster={media.poster} controls preload="none" aria-label={project.title}>
          <track kind="captions" src={media.captions} srcLang={media.captionLanguage} label={media.captionLabel} default />
        </video>
      )}
      {project.externalUrl && (
        <a className={editorial.sectionLink} href={project.externalUrl}>View {project.title}</a>
      )}
    </article>
  );
}

export function CreativeStudio() {
  return (
    <EditorialSection
      id="studio"
      label="Creative Studio"
      heading="Where technology meets creativity."
      introduction="Video production, editing, digital storytelling, content creation, and AI-assisted creative workflows."
    >
      {creativeProjects.length > 0 ? (
        <div className={styles.contentGrid}>
          {creativeProjects.map((project) => <CreativeProjectCard key={project.id} project={project} />)}
        </div>
      ) : (
        <p className={styles.contentNote}>Selected creative work will appear here when it is available for public viewing.</p>
      )}
    </EditorialSection>
  );
}
