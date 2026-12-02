"use client";

import { TabBar, TabBarTab } from "@cutecode/ui/tactile/tab-bar";
import { Home2Icon } from "@solar-icons/react/linear/home-2";
import { SettingsIcon } from "@solar-icons/react/linear/settings";
import { useState } from "react";

enum Section {
  Home = "home",
  Settings = "settings",
}

export function TabBarUsage() {
  const [current, setCurrent] = useState(Section.Home);

  return (
    <TabBar label="Sections">
      <TabBarTab
        icon={Home2Icon}
        isCurrent={current === Section.Home}
        render={<button onClick={() => setCurrent(Section.Home)} type="button" />}
      >
        Home
      </TabBarTab>
      <TabBarTab
        icon={SettingsIcon}
        isCurrent={current === Section.Settings}
        render={<button onClick={() => setCurrent(Section.Settings)} type="button" />}
      >
        Settings
      </TabBarTab>
    </TabBar>
  );
}
