import { PortfolioImage } from "@/components/ui/portfolio-image";
import { professionalPortrait } from "@/content/media";
import { site } from "@/content/site";
import styles from "@/styles/editorial.module.css";

export function Hero({ cvHref }: { readonly cvHref?: string }) {
  const [opening, conclusion] = site.headline;

  return (
    <header className={styles.hero}>
      <div className={professionalPortrait ? `${styles.heroInner} ${styles.heroWithPortrait}` : styles.heroInner}>
        <div className={styles.heroCopy}>
          <p className={styles.role}>{site.professionalTitle}</p>
          <h1 className={styles.headline}>
            {opening} <span className={styles.conclusion}>{conclusion}</span>
          </h1>
          <div className={styles.heroDetails}>
            <p className={styles.introduction}>{site.introduction}</p>
            <div className={styles.actions}>
              <a className={styles.primaryAction} href="#projects">Explore My Work</a>
              <a className={styles.secondaryAction} href={`mailto:${site.email}`}>Get In Touch</a>
              {site.githubUrl && <a className={styles.secondaryAction} href={site.githubUrl}>GitHub</a>}
              {site.linkedinUrl && <a className={styles.secondaryAction} href={site.linkedinUrl}>LinkedIn</a>}
              {cvHref && <a className={styles.secondaryAction} href={cvHref}>Download CV</a>}
            </div>
          </div>
        </div>
        {professionalPortrait && (
          <figure className={styles.heroPortrait}>
            <PortfolioImage
              image={professionalPortrait}
              sizes="(min-width: 90rem) 25rem, (min-width: 64rem) 29vw, (min-width: 30rem) 18rem, 88vw"
              eager
            />
          </figure>
        )}
      </div>
    </header>
  );
}
