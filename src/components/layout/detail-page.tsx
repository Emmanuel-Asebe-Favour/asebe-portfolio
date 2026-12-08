import Link from "next/link";
import type { ReactNode } from "react";
import styles from "@/styles/advanced.module.css";

interface DetailPageProps {
  readonly label: string;
  readonly title: string;
  readonly description?: string;
  readonly backHref: string;
  readonly backLabel: string;
  readonly details?: ReactNode;
  readonly children: ReactNode;
}

export function DetailPage({
  label, title, description, backHref, backLabel, details, children,
}: DetailPageProps) {
  return (
    <div className={styles.detailPage}>
      <header className={styles.detailHeader}>
        <Link className={styles.backLink} href={backHref}>{backLabel}</Link>
        <p className={styles.kicker}>{label}</p>
        <h1>{title}</h1>
        {description && <p className={styles.detailIntro}>{description}</p>}
        {details}
      </header>
      <div className={styles.detailBody}>{children}</div>
    </div>
  );
}
