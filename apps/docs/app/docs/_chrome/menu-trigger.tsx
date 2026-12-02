"use client";

import { BookMinimalisticIcon } from "@solar-icons/react/linear/book-minimalistic";
import { SidebarTrigger } from "fumadocs-ui/layouts/docs/slots/sidebar";

import { chromeStyles } from "./style";

const styles = chromeStyles();

export function MenuTrigger() {
  return (
    <SidebarTrigger aria-label="Docs pages" className={styles.menuTrigger()}>
      <BookMinimalisticIcon aria-hidden="true" className={styles.icon()} />
    </SidebarTrigger>
  );
}
