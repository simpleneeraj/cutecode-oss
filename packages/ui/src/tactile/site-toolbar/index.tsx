"use client";

import { useRender } from "@base-ui/react/use-render";
import type { ReactNode } from "react";

import { siteToolbarStyles } from "./style";

type SiteToolbarProps = {
  children: ReactNode;
};

type SiteToolbarActionsProps = {
  children: ReactNode;
};

type SiteToolbarLinkProps = {
  href: string;
  isCurrent?: boolean;
  render?: useRender.RenderProp;
  children: ReactNode;
};

type SiteToolbarBrandProps = {
  href: string;
  render?: useRender.RenderProp;
  children: ReactNode;
};

type SiteToolbarLinksProps = {
  label: string;
  children: ReactNode;
};

const styles = siteToolbarStyles();

function SiteToolbar({ children }: SiteToolbarProps) {
  return (
    <header className={styles.root()} data-slot="toolbar">
      {children}
    </header>
  );
}

function SiteToolbarBrand({ href, render, children }: SiteToolbarBrandProps) {
  return useRender({
    defaultTagName: "a",
    render,
    props: { className: styles.brand(), "data-slot": "toolbar-brand", href, children },
  });
}

function SiteToolbarLinks({ label, children }: SiteToolbarLinksProps) {
  return (
    <nav aria-label={label} className={styles.links()} data-slot="toolbar-links">
      {children}
    </nav>
  );
}

function SiteToolbarLink({ href, isCurrent, render, children }: SiteToolbarLinkProps) {
  const className = styles.link();
  return useRender({
    defaultTagName: "a",
    render,
    props: {
      "aria-current": isCurrent ? "page" : undefined,
      className,
      "data-current": isCurrent ? "" : undefined,
      "data-slot": "toolbar-link",
      href,
      children,
    },
  });
}

function SiteToolbarActions({ children }: SiteToolbarActionsProps) {
  return (
    <div className={styles.actions()} data-slot="toolbar-actions">
      {children}
    </div>
  );
}

export { SiteToolbar, SiteToolbarActions, SiteToolbarBrand, SiteToolbarLink, SiteToolbarLinks };
