"use client";

import { TabBar, TabBarTab } from "@cutecode/ui/tactile/tab-bar";
import { Home2Icon } from "@solar-icons/react/linear/home-2";
import { SettingsIcon } from "@solar-icons/react/linear/settings";
import Link from "next/link";

export function TabBarLink() {
  return (
    <TabBar label="Sections">
      <TabBarTab href="/docs" icon={Home2Icon} isCurrent render={<Link href="/docs" />}>
        Docs
      </TabBarTab>
      <TabBarTab href="/docs/components" icon={SettingsIcon} render={<Link href="/docs/components" />}>
        Components
      </TabBarTab>
    </TabBar>
  );
}
