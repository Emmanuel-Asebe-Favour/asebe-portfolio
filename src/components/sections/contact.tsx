import { SectionHeading } from "@/components/sections/section-heading";
import { site } from "@/content/site";
import styles from "@/styles/editorial.module.css";

export function Contact() {
  return (
    <section
      id="contact"
      className={styles.editorialSection}
      aria-labelledby="contact-heading"
      tabIndex={-1}
    >
      <div className={styles.sectionInner}>
        <SectionHeading
          id="contact-heading"
          label="Contact"
          heading="Open to meaningful conversations."
          introduction="I’m open to software engineering roles, internships, professional networking, and conversations about backend engineering, AI, and creative technology."
        />
        <div className={styles.contactLinks}>
          <a className={styles.sectionLink} href={`mailto:${site.email}`}>Email me</a>
          {site.githubUrl && <a className={styles.sectionLink} href={site.githubUrl}>GitHub</a>}
          {site.linkedinUrl && <a className={styles.sectionLink} href={site.linkedinUrl}>LinkedIn</a>}
        </div>
      </div>
    </section>
  );
}
