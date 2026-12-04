"use client";

import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from "@cutecode/ui/components/menu";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@cutecode/ui/components/sidebar";
import { FolderIcon } from "@solar-icons/react/linear/folder";
import { MenuDotsIcon } from "@solar-icons/react/linear/menu-dots";
import { PenIcon } from "@solar-icons/react/linear/pen";
import { StarIcon } from "@solar-icons/react/linear/star";
import { TrashBinTrashIcon } from "@solar-icons/react/linear/trash-bin-trash";
import { useState } from "react";

const startingProjects = ["Website redesign", "Spring campaign", "Mobile app launch"];

type ProjectProps = {
  project: string;
  isActive: boolean;
  onSelect: (project: string) => void;
  onDelete: (project: string) => void;
};

function ProjectActions({ project, onDelete }: Pick<ProjectProps, "project" | "onDelete">) {
  return (
    <Menu>
      <MenuTrigger render={<SidebarMenuAction aria-label={`More for ${project}`} />}>
        <MenuDotsIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="start" className="w-48" side="inline-end">
        <MenuItem>
          <PenIcon aria-hidden="true" />
          Rename
        </MenuItem>
        <MenuItem>
          <StarIcon aria-hidden="true" />
          Add to favorites
        </MenuItem>
        <MenuSeparator />
        <MenuItem onClick={() => onDelete(project)} variant="destructive">
          <TrashBinTrashIcon aria-hidden="true" />
          Delete project
        </MenuItem>
      </MenuPopup>
    </Menu>
  );
}

function ProjectItem({ project, isActive, onSelect, onDelete }: ProjectProps) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton isActive={isActive} onClick={() => onSelect(project)}>
        <FolderIcon aria-hidden="true" />
        <span>{project}</span>
      </SidebarMenuButton>
      <ProjectActions onDelete={onDelete} project={project} />
    </SidebarMenuItem>
  );
}

export function SidebarMenuActions() {
  const [projects, setProjects] = useState(startingProjects);
  const [current, setCurrent] = useState("Website redesign");

  function deleteProject(project: string) {
    setProjects((list) => list.filter((item) => item !== project));
  }

  return (
    <div className="h-80 w-full max-w-2xl overflow-hidden rounded-density-surface edge">
      <SidebarProvider className="h-full min-h-0">
        <Sidebar>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Projects</SidebarGroupLabel>
              {projects.length === 0 && (
                <p className="px-2 text-density-subheadline text-muted-foreground">No projects left.</p>
              )}
              <SidebarMenu>
                {projects.map((project) => (
                  <ProjectItem
                    isActive={current === project}
                    key={project}
                    onDelete={deleteProject}
                    onSelect={setCurrent}
                    project={project}
                  />
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <header className="flex min-w-0 items-center gap-2 border-b p-2">
            <SidebarTrigger />
            <span className="truncate text-density-body font-medium">
              {projects.includes(current) ? current : "Pick a project"}
            </span>
          </header>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
