"use client";

import {
  ListGroup,
  ListGroupFooter,
  ListGroupHeader,
  ListGroupRow,
  ListGroupRows,
  ListGroupTitle,
} from "@cutecode/ui/tactile/list-group";
import type { Icon } from "@solar-icons/react/lib/types";
import { CheckIcon } from "@solar-icons/react/linear/check";
import { MonitorIcon } from "@solar-icons/react/linear/monitor";
import { MoonIcon } from "@solar-icons/react/linear/moon";
import { Sun2Icon } from "@solar-icons/react/linear/sun-2";
import { useState } from "react";

enum Theme {
  Light = "light",
  Dark = "dark",
  Automatic = "automatic",
}

type ThemeOption = {
  theme: Theme;
  title: string;
  icon: Icon;
};

const themeOptions: ThemeOption[] = [
  { theme: Theme.Light, title: "Light", icon: Sun2Icon },
  { theme: Theme.Dark, title: "Dark", icon: MoonIcon },
  { theme: Theme.Automatic, title: "Automatic", icon: MonitorIcon },
];

export function ListGroupAppearance() {
  const [selectedTheme, setSelectedTheme] = useState(Theme.Automatic);

  return (
    <ListGroup>
      <ListGroupHeader>Appearance</ListGroupHeader>
      <ListGroupRows>
        {themeOptions.map((option) => {
          const selected = option.theme === selectedTheme;
          return (
            <ListGroupRow
              icon={option.icon}
              key={option.theme}
              render={
                <button
                  aria-pressed={selected}
                  className="text-start"
                  onClick={() => setSelectedTheme(option.theme)}
                  type="button"
                />
              }
            >
              <ListGroupTitle>{option.title}</ListGroupTitle>
              {selected ? <CheckIcon aria-hidden="true" className="size-4 shrink-0 text-brand" /> : null}
            </ListGroupRow>
          );
        })}
      </ListGroupRows>
      <ListGroupFooter>Automatic follows the light or dark setting on your device.</ListGroupFooter>
    </ListGroup>
  );
}
