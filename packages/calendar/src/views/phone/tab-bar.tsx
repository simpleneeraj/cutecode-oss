"use client";

import { tabBarStyles } from "@cutecode/ui/tactile/tab-bar/style";
import { CalendarIcon } from "@solar-icons/react/bold-duotone/calendar";
import { CalendarMarkIcon } from "@solar-icons/react/bold-duotone/calendar-mark";
import { ListIcon } from "@solar-icons/react/bold-duotone/list";
import type { Icon } from "@solar-icons/react/lib/types";

import type { ViewChoice } from "../../parts/calendar-toolbar/view-options";
import type { ViewKey } from "../../plugins/view-key";
import { ViewKind } from "../../types";

type PhoneTabBarProps = {
  choices: ViewChoice[];
  current: ViewKey;
  onSelect: (key: ViewKey) => void;
};

const tabIcons: Partial<Record<ViewKey, Icon>> = {
  [ViewKind.Day]: CalendarIcon,
  [ViewKind.Month]: CalendarMarkIcon,
  [ViewKind.Agenda]: ListIcon,
};

const tabCopy = {
  label: "Views",
};

const styles = tabBarStyles();

function PhoneTabBar({ choices, current, onSelect }: PhoneTabBarProps) {
  return (
    <nav aria-label={tabCopy.label} className={styles.root()} data-slot="phone-tab-bar">
      {choices.map((option) => {
        const Glyph = tabIcons[option.key] ?? option.icon;
        const isCurrent = option.key === current;
        return (
          <button
            key={option.key}
            aria-current={isCurrent ? "page" : undefined}
            className={styles.tab()}
            data-current={isCurrent ? "" : undefined}
            onClick={() => onSelect(option.key)}
            type="button"
          >
            <Glyph aria-hidden="true" className={styles.icon()} />
            <span className={styles.label()}>{option.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export { PhoneTabBar };
