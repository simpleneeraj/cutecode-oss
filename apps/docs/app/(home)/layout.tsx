import { HomeLayout } from "fumadocs-ui/layouts/home";
import { Fragment, type ReactNode } from "react";

import { Customizer } from "@/components/customizer";
import { HomeTabBar } from "@/components/home/home-tab-bar";
import { SiteHeader } from "@/components/site-header";
import { baseOptions } from "@/lib/layout.shared";

import { homeLayoutStyles } from "./style";

type HomeRootLayoutProps = {
  children: ReactNode;
};

const styles = homeLayoutStyles();

export default function HomeRootLayout({ children }: HomeRootLayoutProps) {
  return (
    <Fragment>
      <SiteHeader actions={<Customizer />} />
      <HomeLayout {...baseOptions()} className={styles.root()} nav={{ enabled: false }}>
        {children}
        <div className={styles.dock()}>
          <HomeTabBar />
        </div>
      </HomeLayout>
    </Fragment>
  );
}
