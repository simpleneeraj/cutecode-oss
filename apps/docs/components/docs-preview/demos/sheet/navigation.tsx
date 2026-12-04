"use client";

import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { Badge } from "@cutecode/ui/components/badge";
import { Button } from "@cutecode/ui/components/button";
import {
  Sheet,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from "@cutecode/ui/components/sheet";
import { ChartIcon } from "@solar-icons/react/linear/chart";
import { Folder2Icon } from "@solar-icons/react/linear/folder-2";
import { HamburgerMenuIcon } from "@solar-icons/react/linear/hamburger-menu";
import { Home2Icon } from "@solar-icons/react/linear/home-2";
import { InboxIcon } from "@solar-icons/react/linear/inbox";
import { Logout2Icon } from "@solar-icons/react/linear/logout-2";
import { SettingsIcon } from "@solar-icons/react/linear/settings";
import { UsersGroupRoundedIcon } from "@solar-icons/react/linear/users-group-rounded";
import { useState } from "react";
import { sheetNavigationStyles } from "./navigation.style";

const styles = sheetNavigationStyles();

enum Page {
  Home = "home",
  Inbox = "inbox",
  Projects = "projects",
  Team = "team",
  Reports = "reports",
  Settings = "settings",
}

const pages = [
  { page: Page.Home, label: "Home", Icon: Home2Icon, count: 0 },
  { page: Page.Inbox, label: "Inbox", Icon: InboxIcon, count: 4 },
  { page: Page.Projects, label: "Projects", Icon: Folder2Icon, count: 0 },
  { page: Page.Team, label: "Team", Icon: UsersGroupRoundedIcon, count: 0 },
  { page: Page.Reports, label: "Reports", Icon: ChartIcon, count: 0 },
  { page: Page.Settings, label: "Settings", Icon: SettingsIcon, count: 0 },
];

function readLabel(page: Page) {
  return pages.find((item) => item.page === page)?.label ?? "";
}

export function SheetNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(Page.Home);

  function openPage(page: Page) {
    setCurrentPage(page);
    setIsOpen(false);
  }

  return (
    <div className={styles.root()}>
      <Sheet onOpenChange={setIsOpen} open={isOpen}>
        <SheetTrigger render={<Button aria-label="Open menu" size="icon" variant="gray" />}>
          <HamburgerMenuIcon aria-hidden="true" />
        </SheetTrigger>
        <SheetPopup side="left">
          <SheetHeader>
            <SheetTitle>Northwind</SheetTitle>
            <SheetDescription>Design team workspace</SheetDescription>
          </SheetHeader>
          <SheetPanel render={<nav aria-label="Main" />}>
            <ul className={styles.list()}>
              {pages.map((item) => (
                <li key={item.page}>
                  <button
                    aria-current={item.page === currentPage ? "page" : undefined}
                    className={styles.item()}
                    onClick={() => openPage(item.page)}
                    type="button"
                  >
                    <item.Icon aria-hidden="true" />
                    <span className={styles.label()}>{item.label}</span>
                    {item.count > 0 && <Badge variant="info">{item.count}</Badge>}
                  </button>
                </li>
              ))}
            </ul>
          </SheetPanel>
          <SheetFooter className={styles.footer()}>
            <div className={styles.account()}>
              <Avatar>
                <AvatarFallback>MP</AvatarFallback>
              </Avatar>
              <div className={styles.person()}>
                <span className={styles.name()}>Maya Patel</span>
                <span className={styles.email()}>maya@northwind.studio</span>
              </div>
            </div>
            <Button aria-label="Sign out" size="icon" variant="ghost">
              <Logout2Icon aria-hidden="true" />
            </Button>
          </SheetFooter>
        </SheetPopup>
      </Sheet>
      <span className={styles.current()}>{readLabel(currentPage)}</span>
    </div>
  );
}
