"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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

function isItemActive(pathname: string, item: NavItem): boolean {
  if (item.href.startsWith("/#") || item.href.startsWith("#")) {
    return false;
  }
  const target = item.match ?? item.href;
  if (target === "/") {
    return pathname === "/";
  }
  return pathname === target || pathname.startsWith(`${target}/`);
}

export default function Navbar({ items, collapsed = false }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() ?? "/";

  return (
    <header
      className={`${styles.header} ${collapsed ? styles.headerHidden : ""}`}
      aria-hidden={collapsed && !open ? true : undefined}
    >
      <div className={styles.inner}>
        <Link
          href="/"
          className={styles.brand}
          onClick={() => setOpen(false)}
          tabIndex={collapsed ? -1 : undefined}
        >
          arya
        </Link>

        <nav aria-label="Primary navigation" className={styles.nav}>
          {items.map((item) => {
            const active = isItemActive(pathname, item);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? `${styles.link} ${styles.linkActive}` : styles.link}
                aria-current={active ? "page" : undefined}
                tabIndex={collapsed ? -1 : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className={styles.menuButton}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          tabIndex={collapsed ? -1 : undefined}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`${styles.mobileMenu} ${open ? styles.mobileMenuOpen : ""}`}
        hidden={!open}
      >
        <nav aria-label="Mobile navigation" className={styles.mobileNav}>
          {items.map((item) => {
            const active = isItemActive(pathname, item);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  active ? `${styles.mobileLink} ${styles.mobileLinkActive}` : styles.mobileLink
                }
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
