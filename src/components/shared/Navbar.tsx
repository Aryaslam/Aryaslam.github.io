"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./Navbar.module.css";

export interface NavItem {
  label: string;
  href: string;
  match?: string;
}

export interface NavbarProps {
  items: NavItem[];
  collapsed?: boolean;
}

export default function Navbar({ items, collapsed = false }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className={`${styles.header} ${collapsed ? styles["header--hidden"] : ""}`}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} onClick={() => setOpen(false)}>
          <span className={styles.brandMark}>A</span>
          <span className={styles.brandName}>Arya</span>
        </Link>

        <nav aria-label="Primary navigation" className={styles.nav}>
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                item.match
                  ? `${styles.link} ${styles.linkActive}`
                  : styles.link
              }
              aria-current={item.match ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className={styles.menuButton}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          Menu
        </button>
      </div>

      <div id="mobile-menu" className={`${styles.mobileMenu} ${open ? styles.mobileMenuOpen : styles.mobileMenuHidden}`}>
        <nav aria-label="Mobile navigation" className={styles.mobileNav}>
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.mobileLink}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
