import type { ReactNode } from "react";
import { SectionHeading } from "@/components/sections/section-heading";
import styles from "@/styles/editorial.module.css";

interface EditorialSectionProps {
  readonly id: string;
  readonly label: string;
  readonly heading: string;
  readonly introduction?: string;
  readonly children: ReactNode;
}

export function EditorialSection({ id, label, heading, introduction, children }: EditorialSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} className={styles.editorialSection} aria-labelledby={headingId} tabIndex={-1}>
      <div className={styles.sectionInner}>
        <SectionHeading id={headingId} label={label} heading={heading} introduction={introduction} />
        {children}
      </div>
    </section>
  );
}
