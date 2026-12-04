"use client";

import { Badge } from "@cutecode/ui/components/badge";
import { TabBar, TabBarTab } from "@cutecode/ui/tactile/tab-bar";
import { ChatRoundDotsIcon } from "@solar-icons/react/linear/chat-round-dots";
import { PhoneIcon } from "@solar-icons/react/linear/phone";
import { SettingsIcon } from "@solar-icons/react/linear/settings";
import { UsersGroupRoundedIcon } from "@solar-icons/react/linear/users-group-rounded";
import { useState } from "react";

enum Section {
  Chats = "chats",
  Calls = "calls",
  Groups = "groups",
  Settings = "settings",
}

const sections = [
  { value: Section.Chats, label: "Chats", icon: ChatRoundDotsIcon },
  { value: Section.Calls, label: "Calls", icon: PhoneIcon },
  { value: Section.Groups, label: "Groups", icon: UsersGroupRoundedIcon },
  { value: Section.Settings, label: "Settings", icon: SettingsIcon },
];

const startingCounts = {
  [Section.Chats]: 0,
  [Section.Calls]: 2,
  [Section.Groups]: 12,
  [Section.Settings]: 0,
};

export function TabBarUnreadCounts() {
  const [current, setCurrent] = useState(Section.Chats);
  const [counts, setCounts] = useState(startingCounts);

  function openSection(section: Section) {
    setCurrent(section);
    setCounts((previous) => ({ ...previous, [section]: 0 }));
  }

  return (
    <TabBar label="Messages">
      {sections.map((section) => {
        const count = counts[section.value];
        const hasUnread = count > 0;
        return (
          <TabBarTab
            icon={section.icon}
            isCurrent={current === section.value}
            key={section.value}
            render={<button onClick={() => openSection(section.value)} type="button" />}
          >
            {section.label}
            {hasUnread && (
              <Badge className="absolute end-2 top-0.5" size="sm" variant="destructive">
                <span className="sr-only">, </span>
                {count}
                <span className="sr-only"> new</span>
              </Badge>
            )}
          </TabBarTab>
        );
      })}
    </TabBar>
  );
}
