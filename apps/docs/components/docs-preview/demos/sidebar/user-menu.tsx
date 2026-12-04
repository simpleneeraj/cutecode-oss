"use client";

import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from "@cutecode/ui/components/menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@cutecode/ui/components/sidebar";
import { BellIcon } from "@solar-icons/react/linear/bell";
import { CardIcon } from "@solar-icons/react/linear/card";
import { Chart2Icon } from "@solar-icons/react/linear/chart-2";
import { DocumentTextIcon } from "@solar-icons/react/linear/document-text";
import { Home2Icon } from "@solar-icons/react/linear/home-2";
import { Logout2Icon } from "@solar-icons/react/linear/logout-2";
import { SortVerticalIcon } from "@solar-icons/react/linear/sort-vertical";
import { UserIcon } from "@solar-icons/react/linear/user";
import { Fragment, useState } from "react";

const pages = [
  { name: "Overview", icon: Home2Icon },
  { name: "Invoices", icon: DocumentTextIcon },
  { name: "Reports", icon: Chart2Icon },
];

const accountPages = [
  { name: "Account", icon: UserIcon },
  { name: "Billing", icon: CardIcon },
  { name: "Notifications", icon: BellIcon },
];

type SelectProps = {
  current: string;
  onSelect: (name: string) => void;
};

function PageMenu({ current, onSelect }: SelectProps) {
  return (
    <SidebarMenu>
      {pages.map((page) => (
        <SidebarMenuItem key={page.name}>
          <SidebarMenuButton isActive={current === page.name} onClick={() => onSelect(page.name)}>
            <page.icon aria-hidden="true" />
            <span>{page.name}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}

function UserButtonLabel() {
  return (
    <Fragment>
      <Avatar className="size-7">
        <AvatarFallback>MP</AvatarFallback>
      </Avatar>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate font-medium">Maya Patel</span>
        <span className="truncate text-density-footnote text-muted-foreground">maya.patel@northwind.studio</span>
      </span>
      <SortVerticalIcon aria-hidden="true" />
    </Fragment>
  );
}

function UserMenu({ onSelect }: Pick<SelectProps, "onSelect">) {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <Menu>
          <MenuTrigger render={<SidebarMenuButton className="h-auto py-1.5" />}>
            <UserButtonLabel />
          </MenuTrigger>
          <MenuPopup align="start" className="w-60" side="top">
            {accountPages.map((page) => (
              <MenuItem key={page.name} onClick={() => onSelect(page.name)}>
                <page.icon aria-hidden="true" />
                {page.name}
              </MenuItem>
            ))}
            <MenuSeparator />
            <MenuItem variant="destructive">
              <Logout2Icon aria-hidden="true" />
              Sign out
            </MenuItem>
          </MenuPopup>
        </Menu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

export function SidebarUserMenu() {
  const [current, setCurrent] = useState("Overview");

  return (
    <div className="h-96 w-full max-w-2xl overflow-hidden rounded-density-surface edge">
      <SidebarProvider className="h-full min-h-0">
        <Sidebar>
          <SidebarContent>
            <SidebarGroup>
              <PageMenu current={current} onSelect={setCurrent} />
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <UserMenu onSelect={setCurrent} />
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <header className="flex items-center gap-2 border-b p-2">
            <SidebarTrigger />
            <span className="text-density-body font-medium">{current}</span>
          </header>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
