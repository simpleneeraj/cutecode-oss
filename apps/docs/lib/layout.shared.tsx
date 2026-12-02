import type { BaseLayoutProps, LinkItemType } from "fumadocs-ui/layouts/shared";
import { PaintRollerIcon } from "@solar-icons/react/linear/paint-roller";
import { SidebarCustomizer } from "@/components/customizer/sidebar-trigger";

export function baseOptions(): BaseLayoutProps {
  return {
    themeSwitch: { enabled: false },
    searchToggle: { enabled: false },
  };
}

export const docsLinks: LinkItemType[] = [
  { text: "Themes", url: "/themes", icon: <PaintRollerIcon aria-hidden="true" /> },
  { type: "custom", children: <SidebarCustomizer /> },
];
