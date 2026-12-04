import { ToastProvider } from "@cutecode/ui/components/toast";
import { Fragment, type ReactNode } from "react";
import { Customizer } from "@/components/customizer";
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
    <DocsShell
      header={
        <SiteHeader
          actions={
            <Fragment>
              <Customizer />
              <MenuTrigger />
            </Fragment>
          }
          layout={HeaderLayout.Docked}
        />
      }
      tree={source.getPageTree()}
    >
      {children}
      <ToastProvider />
    </DocsShell>
  );
}
