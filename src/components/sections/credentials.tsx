import { EditorialSection } from "@/components/sections/editorial-section";
import { PortfolioImage } from "@/components/ui/portfolio-image";
import { credentials, type Credential } from "@/content/credentials";
import { formatPublicationDate } from "@/lib/publication-date";
import editorial from "@/styles/editorial.module.css";
import styles from "@/styles/advanced.module.css";

function CredentialCard({ credential }: { readonly credential: Credential }) {
  return (
    <article className={styles.contentCard}>
      <p className={editorial.meta}>{credential.kind}</p>
      <h3>{credential.title}</h3>
      <p>{credential.issuer}</p>
      {credential.issuedOn && (
        <p><time dateTime={credential.issuedOn}>{formatPublicationDate(credential.issuedOn)}</time></p>
      )}
      {credential.credentialId && <p>Credential ID {credential.credentialId}</p>}
      {credential.image && <PortfolioImage image={credential.image} sizes="(min-width: 48rem) 45vw, 95vw" />}
      {credential.verificationUrl && (
        <a className={editorial.sectionLink} href={credential.verificationUrl}>
          Verify {credential.title}
        </a>
      )}
    </article>
  );
}

export function Credentials() {
  return (
    <EditorialSection
      id="certifications"
      label="Certifications & Achievements"
      heading="Continuous learning, continuous growth."
    >
      {credentials.length > 0 ? (
        <div className={styles.contentGrid}>
          {credentials.map((credential) => <CredentialCard key={credential.id} credential={credential} />)}
        </div>
      ) : (
        <p className={styles.contentNote}>No credentials or achievements have been published yet.</p>
      )}
    </EditorialSection>
  );
}
