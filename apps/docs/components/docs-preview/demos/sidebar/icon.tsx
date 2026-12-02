"use client";

import {
  Sidebar,
  SidebarCollapsible,
  SidebarContent,
  SidebarGroup,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@cutecode/ui/components/sidebar";
import { ChatRoundIcon } from "@solar-icons/react/linear/chat-round";
import { Home2Icon } from "@solar-icons/react/linear/home-2";
import { InboxIcon } from "@solar-icons/react/linear/inbox";
import { SettingsIcon } from "@solar-icons/react/linear/settings";
import { useState } from "react";

const pages = [
  { name: "Home", icon: Home2Icon },
  { name: "Inbox", icon: InboxIcon },
  { name: "Comments", icon: ChatRoundIcon },
  { name: "Settings", icon: SettingsIcon },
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
          <SidebarMenuButton isActive={current === page.name} onClick={() => onSelect(page.name)} tooltip={page.name}>
            <page.icon aria-hidden="true" />
            <span>{page.name}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}

export function SidebarIcon() {
  const [current, setCurrent] = useState("Home");

  return (
    <div className="h-80 w-full max-w-2xl overflow-hidden rounded-density-surface edge">
      <SidebarProvider className="h-full min-h-0" defaultOpen={false}>
        <Sidebar collapsible={SidebarCollapsible.Icon}>
          <SidebarContent>
            <SidebarGroup>
              <PageMenu current={current} onSelect={setCurrent} />
            </SidebarGroup>
          </SidebarContent>
          <SidebarRail />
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
