"use client";

import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { Switch } from "@cutecode/ui/components/switch";
import { useState } from "react";

import { switchAvailabilityStyles } from "./availability.style";

enum Weekday {
  Monday = "monday",
  Tuesday = "tuesday",
  Wednesday = "wednesday",
  Thursday = "thursday",
  Friday = "friday",
  Saturday = "saturday",
}

const weekdays = [
  { day: Weekday.Monday, name: "Monday", hours: "9:00 AM to 5:00 PM" },
  { day: Weekday.Tuesday, name: "Tuesday", hours: "9:00 AM to 5:00 PM" },
  { day: Weekday.Wednesday, name: "Wednesday", hours: "9:00 AM to 1:00 PM" },
  { day: Weekday.Thursday, name: "Thursday", hours: "9:00 AM to 5:00 PM" },
  { day: Weekday.Friday, name: "Friday", hours: "10:00 AM to 4:00 PM" },
  { day: Weekday.Saturday, name: "Saturday", hours: "10:00 AM to 2:00 PM" },
];

const initialAvailability: Record<Weekday, boolean> = {
  [Weekday.Monday]: true,
  [Weekday.Tuesday]: true,
  [Weekday.Wednesday]: true,
  [Weekday.Thursday]: true,
  [Weekday.Friday]: true,
  [Weekday.Saturday]: false,
};

const styles = switchAvailabilityStyles();

function DayHours({ hours, isOpen }: { hours: string; isOpen: boolean }) {
  if (!isOpen) {
    return <span className={styles.away()}>Not taking calls</span>;
  }
  return <span className={styles.hours()}>{hours}</span>;
}

export function SwitchAvailability() {
  const [availability, setAvailability] = useState(initialAvailability);

  function setDay(day: Weekday, isOpen: boolean) {
    setAvailability((current) => ({ ...current, [day]: isOpen }));
  }

  return (
    <div className={styles.list()}>
      {weekdays.map((weekday) => (
        <Field className={styles.row()} key={weekday.day}>
          <FieldLabel className={styles.label()}>
            <Switch checked={availability[weekday.day]} onCheckedChange={(isOpen) => setDay(weekday.day, isOpen)} />
            {weekday.name}
          </FieldLabel>
          <DayHours hours={weekday.hours} isOpen={availability[weekday.day]} />
        </Field>
      ))}
    </div>
  );
}
