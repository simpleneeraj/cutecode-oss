"use client";

import { TabBar, TabBarTab } from "@cutecode/ui/tactile/tab-bar";
import { GalleryIcon } from "@solar-icons/react/linear/gallery";
import { Home2Icon } from "@solar-icons/react/linear/home-2";
import { SettingsIcon } from "@solar-icons/react/linear/settings";
import { useState } from "react";

enum Section {
  Home = "home",
  Gallery = "gallery",
  Settings = "settings",
}

const sections = [
  { value: Section.Home, label: "Home", icon: Home2Icon },
  { value: Section.Gallery, label: "Gallery", icon: GalleryIcon },
  { value: Section.Settings, label: "Settings", icon: SettingsIcon },
];

export function TabBarPreview() {
  const [current, setCurrent] = useState(Section.Home);

  return (
    <TabBar label="Sections">
      {sections.map((section) => (
        <TabBarTab
          icon={section.icon}
          isCurrent={current === section.value}
          key={section.value}
          render={<button onClick={() => setCurrent(section.value)} type="button" />}
        >
          {section.label}
        </TabBarTab>
      ))}
    </TabBar>
  );
}
