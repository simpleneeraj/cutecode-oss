"use client";

import { TabBar, TabBarTab } from "@cutecode/ui/tactile/tab-bar";
import { BagIcon } from "@solar-icons/react/linear/bag";
import { HeartIcon } from "@solar-icons/react/linear/heart";
import { Home2Icon } from "@solar-icons/react/linear/home-2";
import { MagnifierIcon } from "@solar-icons/react/linear/magnifier";
import { UserCircleIcon } from "@solar-icons/react/linear/user-circle";
import { useState } from "react";

enum Section {
  Shop = "shop",
  Search = "search",
  Saved = "saved",
  Bag = "bag",
  Account = "account",
}

const sections = [
  { value: Section.Shop, label: "Shop", icon: Home2Icon },
  { value: Section.Search, label: "Search", icon: MagnifierIcon },
  { value: Section.Saved, label: "Saved", icon: HeartIcon },
  { value: Section.Bag, label: "Bag", icon: BagIcon },
  { value: Section.Account, label: "Account", icon: UserCircleIcon },
];

export function TabBarFiveTabs() {
  const [current, setCurrent] = useState(Section.Shop);

  return (
    <TabBar label="Store">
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
