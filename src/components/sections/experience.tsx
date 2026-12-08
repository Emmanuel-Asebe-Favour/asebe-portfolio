import { EditorialSection } from "@/components/sections/editorial-section";
import { experience, type ExperienceEntry } from "@/content/experience";
import styles from "@/styles/editorial.module.css";

export function Experience() {
  const entries: readonly ExperienceEntry[] = experience.entries;

  return (
    <EditorialSection id="experience" label={experience.label} heading={experience.heading}>
      <ol className={styles.timeline} role="list">
        {entries.map((entry) => (
          <li className={styles.timelineEntry} key={entry.id}>
            <div>
              {entry.period && <p className={styles.meta}>{entry.period}</p>}
              <h3>{entry.role}</h3>
              <p className={styles.organization}>
                {entry.website ? <a href={entry.website}>{entry.organization}</a> : entry.organization}
              </p>
            </div>
            <ul className={styles.detailList}>
              {entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </EditorialSection>
  );
}
