import Link from "next/link";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { navigation } from "@/content/navigation";
import { site } from "@/content/site";
import styles from "@/styles/editorial.module.css";

function NavigationLinks() {
  return navigation.map(({ label, href }) => (
    href === "/blog"
      ? <Link key={href} href={href}>{label}</Link>
      : <a key={href} href={href}>{label}</a>
  ));
}

export function SiteHeader() {
  return (
    <header id="top" className={styles.masthead} tabIndex={-1}>
      <div className={styles.mastheadInner}>
        <Link className={styles.wordmark} href="/" aria-label="ASEBE home">{site.brand}</Link>
        <nav className={styles.desktopNav} aria-label="Main navigation">
          <NavigationLinks />
        </nav>
          <MobileNavigation>
            <NavigationLinks />
          </MobileNavigation>
        <ThemeToggle />
      </div>
    </header>
  );
}
