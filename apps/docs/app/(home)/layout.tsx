import { HomeLayout } from "fumadocs-ui/layouts/home";
import type { ReactNode } from "react";

import { Customizer } from "@/components/customizer";
import { HomeTabBar } from "@/components/home/home-tab-bar";
import { SiteHeader } from "@/components/site-header";
import { homeLinks } from "@/components/site-header/navigation";
import { baseOptions } from "@/lib/layout.shared";

import { homeLayoutStyles } from "./style";

type HomeRootLayoutProps = {
  children: ReactNode;
};

const styles = homeLayoutStyles();

export default function HomeRootLayout({ children }: HomeRootLayoutProps) {
  return (
    <HomeLayout
      {...baseOptions()}
      className={styles.root()}
      links={[...homeLinks, { type: "custom", children: <Customizer /> }]}
      slots={{ header: SiteHeader }}
    >
      {children}
      <div className={styles.dock()}>
        <HomeTabBar />
      </div>
    </HomeLayout>
  );
}
