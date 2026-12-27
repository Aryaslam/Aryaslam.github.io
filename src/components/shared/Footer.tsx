"use client";

import Link from "next/link";
import styles from "./Footer.module.css";

export interface FooterProps {
  year?: number;
}

const Footer: React.FC<FooterProps> = ({ year = 2026 }) => {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.identity}>
          <span className={styles.name}>Arya</span>
          <span className={styles.sep}>·</span>
          <span className={styles.copyright}>© {year} Arya. All rights reserved.</span>
        </div>
        <nav aria-label="Footer navigation" className={styles.nav}>
          <Link href="#top" className={styles.navLink}>Home</Link>
          <Link href="/blogs" className={styles.navLink}>Blogs</Link>
          <Link href="mailto:hello@arya.dev" className={styles.email}>hello@arya.dev</Link>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;