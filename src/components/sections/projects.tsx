import { ProjectCard } from "@/components/projects/project-card";
import { ProjectFilters } from "@/components/projects/project-filters";
import { EditorialSection } from "@/components/sections/editorial-section";
import { additionalProjects, flagshipProject, projectCatalog } from "@/content/projects";
import { site } from "@/content/site";
import styles from "@/styles/editorial.module.css";

export function Projects() {
  return (
    <>
      <EditorialSection id="projects" label="Featured Projects" heading="Things I've built.">
        <ProjectFilters
          entries={projectCatalog.map((project) => ({
            id: project.id,
            categories: project.categories,
            technologies: project.technologies,
            flagship: project.id === flagshipProject.id,
            card: <ProjectCard project={project} flagship={project.id === flagshipProject.id} />,
          }))}
        />
      </EditorialSection>
      <EditorialSection id="additional-projects" label="Additional Projects" heading="Beyond my featured projects.">
        <ul className={styles.archiveList} role="list">
          {additionalProjects.map(({ name, repository }) => (
            <li key={name}>
              <a href={repository} aria-label={`View ${name} on GitHub`}>{name}</a>
            </li>
          ))}
        </ul>
        {site.githubUrl && (
          <a className={styles.browseProjects} href={site.githubUrl}>
            Explore more of my projects, experiments, and engineering journey on GitHub.
          </a>
        )}
      </EditorialSection>
    </>
  );
}
