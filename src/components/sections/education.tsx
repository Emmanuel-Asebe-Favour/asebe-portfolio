import { EditorialSection } from "@/components/sections/editorial-section";
import { education } from "@/content/education";
import styles from "@/styles/editorial.module.css";

export function Education() {
  return (
    <EditorialSection id="education" label="Education" heading="Academic background.">
      <ul className={styles.educationList} role="list">
        {education.map(({ institution, programme, status, highlights }) => (
          <li className={styles.educationCard} key={institution}>
            <div>
              <p className={styles.meta}>{institution}</p>
              <h3>{programme}</h3>
            </div>
            {status && <p className={styles.academicStatus}>{status}</p>}
            {highlights && (
              <ul className={styles.detailList}>
                {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </EditorialSection>
  );
}
