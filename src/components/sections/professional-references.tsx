import { SectionHeading } from "@/components/sections/section-heading";
import { references } from "@/content/references";
import styles from "@/styles/editorial.module.css";

export function ProfessionalReferences() {
  return (
    <section id="references" className={styles.editorialSection} aria-labelledby="references-heading">
      <div className={styles.sectionInner}>
        <SectionHeading
          id="references-heading"
          label={references.label}
          heading={references.heading}
        />
        <div className={styles.referenceCard}>
          <p>{references.statement}</p>
          <a className={styles.sectionLink} href={references.contactHref}>
            {references.contactLabel} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
