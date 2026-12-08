import { EditorialSection } from "@/components/sections/editorial-section";
import type { getApprovedDocumentLinks } from "@/lib/documents";
import styles from "@/styles/editorial.module.css";

export function DocumentDownloads({ links }: {
  readonly links: Awaited<ReturnType<typeof getApprovedDocumentLinks>>;
}) {
  if (links.length === 0) return null;

  return (
    <EditorialSection id="documents" label="Professional Documents" heading="CV and résumé.">
      <div className={styles.contactLinks}>
        {links.map((document) => (
          <div key={document.id} className={styles.contactLinks}>
            {document.preview && (
              <a className={styles.sectionLink} href={`${document.href}?preview=1`}>Preview {document.label}</a>
            )}
            <a className={styles.sectionLink} href={document.href}>Download {document.label}</a>
          </div>
        ))}
      </div>
    </EditorialSection>
  );
}
