import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { HeaderLayout } from "@/components/site-header/style";
import { source } from "@/lib/source";

import { DocsShell } from "./_chrome/docs-shell";
import { MenuTrigger } from "./_chrome/menu-trigger";

type DocsRootLayoutProps = {
  children: ReactNode;
};

export default function DocsRootLayout({ children }: DocsRootLayoutProps) {
  return (
    <DocsShell header={<SiteHeader actions={<MenuTrigger />} layout={HeaderLayout.Docked} />} tree={source.getPageTree()}>
      {children}
    </DocsShell>
  );
}
