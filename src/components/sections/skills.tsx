import { EditorialSection } from "@/components/sections/editorial-section";
import { currentLearning, skillGroups } from "@/content/skills";
import styles from "@/styles/editorial.module.css";

interface SkillListProps {
  readonly skills: readonly string[];
}

function SkillList({ skills }: SkillListProps) {
  return (
    <ul className={styles.inlineList} role="list">
      {skills.map((skill) => <li key={skill}>{skill}</li>)}
    </ul>
  );
}

export function Skills() {
  return (
    <EditorialSection id="skills" label="Skills" heading="The tools I build with.">
      <div className={styles.skillsGrid}>
        {skillGroups.map((group) => (
          <div className={styles.skillGroup} key={group.name}>
            <h3>{group.name}</h3>
            <SkillList skills={group.skills} />
          </div>
        ))}
      </div>
      <div className={styles.learning}>
        <h3>{currentLearning.name}</h3>
        <SkillList skills={currentLearning.skills} />
      </div>
    </EditorialSection>
  );
}
