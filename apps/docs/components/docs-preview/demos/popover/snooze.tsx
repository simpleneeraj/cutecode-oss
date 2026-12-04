"use client";

import { Button } from "@cutecode/ui/components/button";
import { Label } from "@cutecode/ui/components/label";
import { Popover, PopoverClose, PopoverPopup, PopoverTitle, PopoverTrigger } from "@cutecode/ui/components/popover";
import { Radio, RadioGroup } from "@cutecode/ui/components/radio-group";
import { AlarmSleepIcon } from "@solar-icons/react/linear/alarm-sleep";
import { useState } from "react";

import { popoverSnoozeStyles } from "./snooze.style";

enum SnoozeTime {
  LaterToday = "later-today",
  Tomorrow = "tomorrow",
  NextWeek = "next-week",
}

type SnoozeOption = {
  value: SnoozeTime;
  label: string;
  time: string;
};

const snoozeOptions: SnoozeOption[] = [
  { value: SnoozeTime.LaterToday, label: "Later today", time: "6:00 PM" },
  { value: SnoozeTime.Tomorrow, label: "Tomorrow", time: "9:00 AM" },
  { value: SnoozeTime.NextWeek, label: "Next week", time: "Mon, 9:00 AM" },
];

const styles = popoverSnoozeStyles();

function describeSnooze(value: SnoozeTime) {
  const option = snoozeOptions.find((snoozeOption) => snoozeOption.value === value);
  if (!option) {
    return "";
  }
  return `Snoozed until ${option.label.toLowerCase()}, ${option.time}`;
}

export function PopoverSnooze() {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState(SnoozeTime.Tomorrow);
  const [snoozedUntil, setSnoozedUntil] = useState<SnoozeTime | null>(null);

  function pickChoice(value: unknown) {
    const match = snoozeOptions.find((option) => option.value === value);
    if (match) {
      setChoice(match.value);
    }
  }

  function snooze() {
    setSnoozedUntil(choice);
    setOpen(false);
  }

  return (
    <div className={styles.row()}>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger render={<Button variant="outline" />}>
          <AlarmSleepIcon aria-hidden="true" />
          Snooze
        </PopoverTrigger>
        <PopoverPopup align="start">
          <div className={styles.panel()}>
            <PopoverTitle>Snooze until</PopoverTitle>
            <RadioGroup aria-label="Snooze until" className={styles.group()} onValueChange={pickChoice} value={choice}>
              {snoozeOptions.map((option) => (
                <Label className={styles.option()} key={option.value}>
                  <Radio value={option.value} />
                  <span className={styles.optionText()}>
                    {option.label}
                    <span className={styles.time()}>{option.time}</span>
                  </span>
                </Label>
              ))}
            </RadioGroup>
            <div className={styles.footer()}>
              <PopoverClose render={<Button size="sm" variant="ghost" />}>Cancel</PopoverClose>
              <Button onClick={snooze} size="sm">
                Snooze
              </Button>
            </div>
          </div>
        </PopoverPopup>
      </Popover>
      <span aria-live="polite" className={styles.status()}>
        {snoozedUntil && describeSnooze(snoozedUntil)}
      </span>
    </div>
  );
}
