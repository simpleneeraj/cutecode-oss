"use client";

import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@cutecode/ui/components/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
} from "@cutecode/ui/components/sidebar";
import { AltArrowDownIcon } from "@solar-icons/react/linear/alt-arrow-down";
import { CalendarIcon } from "@solar-icons/react/linear/calendar";
import { ChecklistMinimalisticIcon } from "@solar-icons/react/linear/checklist-minimalistic";
import { InboxIcon } from "@solar-icons/react/linear/inbox";
import { UsersGroupRoundedIcon } from "@solar-icons/react/linear/users-group-rounded";
import { useState } from "react";

const workspacePages = [
  { name: "Inbox", count: 4, icon: InboxIcon },
  { name: "My issues", count: 0, icon: ChecklistMinimalisticIcon },
  { name: "Cycles", count: 0, icon: CalendarIcon },
];

const teams = [
  { name: "Design", pages: ["Issues", "Projects", "Views"] },
  { name: "Engineering", pages: ["Issues", "Projects", "Views"] },
];

type Location = {
  section: string;
  page: string;
};

type LocationProps = {
  current: Location;
  onSelect: (location: Location) => void;
};

function WorkspaceGroup({ current, onSelect }: LocationProps) {
  return (
    <SidebarGroup>
      <SidebarMenu>
        {workspacePages.map((page) => (
          <SidebarMenuItem key={page.name}>
            <SidebarMenuButton
              isActive={current.section === "Workspace" && current.page === page.name}
              onClick={() => onSelect({ section: "Workspace", page: page.name })}
            >
              <page.icon aria-hidden="true" />
              <span>{page.name}</span>
            </SidebarMenuButton>
            {page.count > 0 && <SidebarMenuBadge>{page.count}</SidebarMenuBadge>}
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}

type TeamProps = LocationProps & {
  team: (typeof teams)[number];
};

function TeamItem({ team, current, onSelect }: TeamProps) {
  return (
    <Collapsible defaultOpen={team.name === "Design"} render={<SidebarMenuItem />}>
      <CollapsibleTrigger
        className="data-panel-open:[&>svg:last-child]:rotate-180"
        render={<SidebarMenuButton />}
      >
        <UsersGroupRoundedIcon aria-hidden="true" />
        <span className="truncate">{team.name}</span>
        <AltArrowDownIcon aria-hidden="true" className="ms-auto" />
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <SidebarMenuSub>
          {team.pages.map((page) => (
            <SidebarMenuSubItem key={page}>
              <SidebarMenuSubButton
                isActive={current.section === team.name && current.page === page}
                onClick={() => onSelect({ section: team.name, page })}
                render={<button type="button" />}
              >
                <span>{page}</span>
              </SidebarMenuSubButton>
            </SidebarMenuSubItem>
          ))}
        </SidebarMenuSub>
      </CollapsiblePanel>
    </Collapsible>
  );
}

function TeamsGroup({ current, onSelect }: LocationProps) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Your teams</SidebarGroupLabel>
      <SidebarMenu>
        {teams.map((team) => (
          <TeamItem current={current} key={team.name} onSelect={onSelect} team={team} />
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}

export function SidebarAppShell() {
  const [current, setCurrent] = useState<Location>({ section: "Design", page: "Issues" });

  return (
    <div className="h-96 w-full max-w-2xl overflow-hidden rounded-density-surface edge">
      <SidebarProvider className="h-full min-h-0">
        <Sidebar>
          <SidebarHeader>
            <span className="truncate px-2 py-1 font-heading text-density-body font-semibold">Northwind</span>
          </SidebarHeader>
          <SidebarContent>
            <WorkspaceGroup current={current} onSelect={setCurrent} />
            <TeamsGroup current={current} onSelect={setCurrent} />
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <header className="flex min-w-0 items-center gap-2 border-b p-2">
            <SidebarTrigger />
            <span className="truncate text-density-body text-muted-foreground">{current.section}</span>
            <span aria-hidden="true" className="text-density-body text-muted-foreground">/</span>
            <span className="truncate text-density-body font-medium">{current.page}</span>
          </header>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
