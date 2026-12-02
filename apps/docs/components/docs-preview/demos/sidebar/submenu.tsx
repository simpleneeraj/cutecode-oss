"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
} from "@cutecode/ui/components/sidebar";
import { FolderIcon } from "@solar-icons/react/linear/folder";
import { useState } from "react";

const guides = ["Install", "Theming", "Dark mode"];

type SelectProps = {
  current: string;
  onSelect: (name: string) => void;
};

function GuidesItem({ current, onSelect }: SelectProps) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton>
        <FolderIcon aria-hidden="true" />
        <span>Guides</span>
      </SidebarMenuButton>
      <SidebarMenuSub>
        {guides.map((guide) => (
          <SidebarMenuSubItem key={guide}>
            <SidebarMenuSubButton
              isActive={current === guide}
              onClick={() => onSelect(guide)}
              render={<button type="button" />}
            >
              <span>{guide}</span>
            </SidebarMenuSubButton>
          </SidebarMenuSubItem>
        ))}
      </SidebarMenuSub>
    </SidebarMenuItem>
  );
}

function RecentGroup() {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Recent</SidebarGroupLabel>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuSkeleton showIcon />
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuSkeleton showIcon />
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  );
}

export function SidebarSubmenu() {
  const [current, setCurrent] = useState("Install");

  return (
    <div className="h-80 w-full max-w-2xl overflow-hidden rounded-density-surface edge">
      <SidebarProvider className="h-full min-h-0">
        <Sidebar>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Docs</SidebarGroupLabel>
              <SidebarMenu>
                <GuidesItem current={current} onSelect={setCurrent} />
              </SidebarMenu>
            </SidebarGroup>
            <RecentGroup />
          </SidebarContent>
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
