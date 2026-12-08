import Link from "next/link";
import { site } from "@/content/site";
import styles from "@/styles/editorial.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div>
          <Link className={styles.wordmark} href="/" aria-label="ASEBE home">{site.brand}</Link>
          <p>{site.fullName} · {site.professionalTitle} · {site.location}</p>
        </div>
        <nav className={styles.footerLinks} aria-label="Footer navigation">
          <Link className={styles.sectionLink} href="/#projects">Projects</Link>
          <Link className={styles.sectionLink} href="/blog">Blog</Link>
          <Link className={styles.sectionLink} href="/#contact">Contact</Link>
          {site.linkedinUrl && <a className={styles.sectionLink} href={site.linkedinUrl}>LinkedIn</a>}
          <a className={styles.sectionLink} href="#top">Back to top</a>
        </nav>
      </div>
    </footer>
  );
}
