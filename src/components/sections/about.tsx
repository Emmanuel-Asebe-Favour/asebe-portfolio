import { EditorialSection } from "@/components/sections/editorial-section";
import { about } from "@/content/about";
import styles from "@/styles/editorial.module.css";

export function About() {
  return (
    <EditorialSection id="about" label="About" heading={about.heading}>
      <div className={styles.aboutLayout}>
        <div className={styles.prose}>
          {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <p className={styles.philosophy}>{about.philosophy}</p>
      </div>
    </EditorialSection>
  );
}
