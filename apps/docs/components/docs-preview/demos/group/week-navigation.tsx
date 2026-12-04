"use client";

import { Button } from "@cutecode/ui/components/button";
import { Group, GroupText } from "@cutecode/ui/components/group";
import { AltArrowLeftIcon } from "@solar-icons/react/linear/alt-arrow-left";
import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import { useState } from "react";

import { groupWeekNavigationStyles } from "./week-navigation.style";

const styles = groupWeekNavigationStyles();

const dayFormat = new Intl.DateTimeFormat("en-US", { day: "numeric", month: "short" });

function formatWeek(weekOffset: number) {
  const start = new Date(2026, 10, 30 + weekOffset * 7);
  const end = new Date(2026, 10, 36 + weekOffset * 7);
  return `${dayFormat.format(start)} to ${dayFormat.format(end)}`;
}

export function GroupWeekNavigation() {
  const [weekOffset, setWeekOffset] = useState(0);

  return (
    <Group aria-label="Calendar week">
      <Group>
        <Button aria-disabled={weekOffset === 0} onClick={() => setWeekOffset(0)} variant="outline">
          Today
        </Button>
      </Group>
      <Group>
        <Button
          aria-label="Previous week"
          onClick={() => setWeekOffset(weekOffset - 1)}
          size="icon"
          variant="outline"
        >
          <AltArrowLeftIcon aria-hidden="true" />
        </Button>
        <GroupText aria-live="polite" className={styles.range()}>
          {formatWeek(weekOffset)}
        </GroupText>
        <Button aria-label="Next week" onClick={() => setWeekOffset(weekOffset + 1)} size="icon" variant="outline">
          <AltArrowRightIcon aria-hidden="true" />
        </Button>
      </Group>
    </Group>
  );
}
