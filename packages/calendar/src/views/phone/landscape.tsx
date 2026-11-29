"use client";

import { resolveSettings } from "../../locale";
import { allViews } from "../../parts/calendar-toolbar/view-options";
import { TimeGridView } from "../../parts/time-grid/view";
import { ViewKind, type PlainDate } from "../../types";
import { AddButton } from "./add-button";
import { landscapeDateOf, phoneLayout, workWeekStart } from "./layout";
import type { PhoneShellProps } from "./props";
import { landscapeStyles } from "./style";
import { usePhoneAddEvent } from "./use-add-event";

const styles = landscapeStyles();

function PhoneLandscape({ phone }: PhoneShellProps) {
  const settings = resolveSettings(phone.options);
  const views = (phone.navigation.views ?? allViews).filter((view) => view !== ViewKind.Day);
  const shownStart = workWeekStart(phone.navigation.date, settings);
  const navigation = {
    ...phone.navigation,
    date: shownStart,
    onDateChange: (date: PlainDate) => phone.navigation.onDateChange(landscapeDateOf(date, shownStart, settings)),
    view: ViewKind.Week,
    views,
  };
  const addEvent = usePhoneAddEvent(phone);

  return (
    <div className={styles.root()} data-slot="phone-landscape">
      <TimeGridView calendar={{ ...phone, navigation }} dayCount={phoneLayout.landscapeDays} kind={ViewKind.Week} />
      {addEvent && (
        <footer className={styles.footer()}>
          <AddButton onAdd={addEvent} />
        </footer>
      )}
    </div>
  );
}

export { PhoneLandscape };
