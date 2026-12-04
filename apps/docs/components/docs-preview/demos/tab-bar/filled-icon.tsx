"use client";

import { TabBar, TabBarTab } from "@cutecode/ui/tactile/tab-bar";
import { GalleryIcon as GalleryBoldIcon } from "@solar-icons/react/bold/gallery";
import { HeartIcon as HeartBoldIcon } from "@solar-icons/react/bold/heart";
import { FolderIcon as FolderBoldIcon } from "@solar-icons/react/bold/folder";
import { StarsIcon as StarsBoldIcon } from "@solar-icons/react/bold/stars";
import { FolderIcon } from "@solar-icons/react/linear/folder";
import { GalleryIcon } from "@solar-icons/react/linear/gallery";
import { HeartIcon } from "@solar-icons/react/linear/heart";
import { StarsIcon } from "@solar-icons/react/linear/stars";
import { useState } from "react";

enum Section {
  Library = "library",
  Memories = "memories",
  Albums = "albums",
  Favorites = "favorites",
}

const sections = [
  { value: Section.Library, label: "Library", icon: GalleryIcon, currentIcon: GalleryBoldIcon },
  { value: Section.Memories, label: "Memories", icon: StarsIcon, currentIcon: StarsBoldIcon },
  { value: Section.Albums, label: "Albums", icon: FolderIcon, currentIcon: FolderBoldIcon },
  { value: Section.Favorites, label: "Favorites", icon: HeartIcon, currentIcon: HeartBoldIcon },
];

export function TabBarFilledIcon() {
  const [current, setCurrent] = useState(Section.Library);

  return (
    <TabBar label="Photos">
      {sections.map((section) => {
        const isCurrent = current === section.value;
        return (
          <TabBarTab
            icon={isCurrent ? section.currentIcon : section.icon}
            isCurrent={isCurrent}
            key={section.value}
            render={<button onClick={() => setCurrent(section.value)} type="button" />}
          >
            {section.label}
          </TabBarTab>
        );
      })}
    </TabBar>
  );
}
