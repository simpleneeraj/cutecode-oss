"use client";

import { Card, CardDescription, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { ToggleGroup, ToggleGroupItem } from "@cutecode/ui/components/toggle-group";
import { useState } from "react";
import { toggleGroupRepeatDaysStyles } from "./repeat-days.style";

enum Weekday {
  Monday = "monday",
  Tuesday = "tuesday",
  Wednesday = "wednesday",
  Thursday = "thursday",
  Friday = "friday",
  Saturday = "saturday",
  Sunday = "sunday",
}

const weekdays = [
  { value: Weekday.Monday, letter: "M", name: "Monday", short: "Mon" },
  { value: Weekday.Tuesday, letter: "T", name: "Tuesday", short: "Tue" },
  { value: Weekday.Wednesday, letter: "W", name: "Wednesday", short: "Wed" },
  { value: Weekday.Thursday, letter: "T", name: "Thursday", short: "Thu" },
  { value: Weekday.Friday, letter: "F", name: "Friday", short: "Fri" },
  { value: Weekday.Saturday, letter: "S", name: "Saturday", short: "Sat" },
  { value: Weekday.Sunday, letter: "S", name: "Sunday", short: "Sun" },
];

const dayList = new Intl.ListFormat("en", { style: "long", type: "conjunction" });

const styles = toggleGroupRepeatDaysStyles();

function describeRepeat(days: string[]) {
  const picked = weekdays.filter((weekday) => days.includes(weekday.value)).map((weekday) => weekday.short);
  if (picked.length === 0) {
    return "Pick at least one day.";
  }
  if (picked.length === weekdays.length) {
    return "Repeats every day at 9:00 AM.";
  }
  return `Repeats on ${dayList.format(picked)} at 9:00 AM.`;
}

export function ToggleGroupRepeatDays() {
  const [days, setDays] = useState<string[]>([Weekday.Monday, Weekday.Wednesday, Weekday.Friday]);

  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Standup reminder</CardTitle>
        <CardDescription>Choose the days your team gets a nudge.</CardDescription>
      </CardHeader>
      <CardPanel className={styles.panel()}>
        <ToggleGroup aria-label="Repeat on" multiple onValueChange={setDays} value={days}>
          {weekdays.map((weekday) => (
            <ToggleGroupItem aria-label={weekday.name} key={weekday.value} value={weekday.value}>
              {weekday.letter}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <p className={styles.summary()}>{describeRepeat(days)}</p>
      </CardPanel>
    </Card>
  );
}
