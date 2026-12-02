"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { readNavigationLinks } from "./navigation";
import { siteHeaderStyles } from "./style";

const styles = siteHeaderStyles();

export function HeaderLinks() {
  const links = readNavigationLinks(usePathname());

  return (
    <nav aria-label="Main" className={styles.links()}>
      {links.map((link) => (
        <Link
          aria-current={link.isCurrent ? "true" : undefined}
          className={styles.link()}
          data-current={link.isCurrent ? "" : undefined}
          href={link.href}
          key={link.label}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
