"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@cutecode/ui/components/sidebar";
import { AddSquareIcon } from "@solar-icons/react/linear/add-square";
import { ArchiveIcon } from "@solar-icons/react/linear/archive";
import { DocumentTextIcon } from "@solar-icons/react/linear/document-text";
import { FolderIcon } from "@solar-icons/react/linear/folder";
import { SettingsIcon } from "@solar-icons/react/linear/settings";
import { StarIcon } from "@solar-icons/react/linear/star";
import { useState } from "react";

const library = [
  { name: "All snippets", count: 24, icon: DocumentTextIcon },
  { name: "Starred", count: 3, icon: StarIcon },
  { name: "Archive", count: 0, icon: ArchiveIcon },
];

const folders = ["Landing page", "Release notes"];

type SelectProps = {
  current: string;
  onSelect: (name: string) => void;
};

function LibraryGroup({ current, onSelect }: SelectProps) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Library</SidebarGroupLabel>
      <SidebarMenu>
        {library.map((item) => (
          <SidebarMenuItem key={item.name}>
            <SidebarMenuButton isActive={current === item.name} onClick={() => onSelect(item.name)}>
              <item.icon aria-hidden="true" />
              <span>{item.name}</span>
            </SidebarMenuButton>
            {item.count > 0 && <SidebarMenuBadge>{item.count}</SidebarMenuBadge>}
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}

function FolderGroup({ current, onSelect }: SelectProps) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Folders</SidebarGroupLabel>
      <SidebarGroupAction aria-label="New folder">
        <AddSquareIcon aria-hidden="true" />
      </SidebarGroupAction>
      <SidebarMenu>
        {folders.map((folder) => (
          <SidebarMenuItem key={folder}>
            <SidebarMenuButton isActive={current === folder} onClick={() => onSelect(folder)}>
              <FolderIcon aria-hidden="true" />
              <span>{folder}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}

export function SidebarPreview() {
  const [current, setCurrent] = useState("All snippets");

  return (
    <div className="h-80 w-full max-w-2xl overflow-hidden rounded-density-surface edge">
      <SidebarProvider className="h-full min-h-0">
        <Sidebar>
          <SidebarHeader>
            <span className="px-2 py-1 font-heading text-density-body font-semibold">Snippets</span>
          </SidebarHeader>
          <SidebarContent>
            <LibraryGroup current={current} onSelect={setCurrent} />
            <FolderGroup current={current} onSelect={setCurrent} />
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <SettingsIcon aria-hidden="true" />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <header className="flex items-center gap-2 border-b p-2">
            <SidebarTrigger />
            <span className="text-density-body font-medium">{current}</span>
          </header>
          <p className="p-4 text-density-subheadline text-muted-foreground">Pick a snippet to open it here.</p>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
