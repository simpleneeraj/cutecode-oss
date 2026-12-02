"use client";

import { Button } from "@cutecode/ui/components/button";
import { HamburgerMenuIcon } from "@solar-icons/react/linear/hamburger-menu";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { Fragment, useRef, useState } from "react";

import { readNavigationLinks } from "./navigation";
import { siteHeaderStyles } from "./style";

const NavDrawer = dynamic(() => import("./nav-drawer").then((module) => module.NavDrawer), { ssr: false });

const styles = siteHeaderStyles();

export function PhoneMenu() {
  const links = readNavigationLinks(usePathname());
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <Fragment>
      <span className={styles.narrow()}>
        <Button
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          aria-label="Open menu"
          onClick={() => setIsOpen(true)}
          ref={triggerRef}
          size="icon"
          variant="ghost"
        >
          <HamburgerMenuIcon aria-hidden="true" />
        </Button>
      </span>
      <NavDrawer isOpen={isOpen} links={links} onOpenChange={setIsOpen} triggerRef={triggerRef} />
    </Fragment>
  );
}
