"use client";

import { resolveSettings } from "@cutecode/calendar/locale";
import type { PluginSlotProps } from "@cutecode/calendar/plugins";
import type { EventDraft, Instant } from "@cutecode/calendar/types";
import { Button } from "@cutecode/ui/components/button";
import { CalendarAddIcon } from "@solar-icons/react/linear/calendar-add";
import { Fragment, useState, useSyncExternalStore } from "react";

import { QuickAddDialog } from "../../parts/quick-add-field/dialog";
import { eventOfDraft } from "./draft";
import type { QuickAddSettings } from "./index";

const unsetCalendarId = "";

function QuickAddToolbar({ context }: PluginSlotProps<QuickAddSettings>) {
  const [openedAt, setOpenedAt] = useState<Instant | null>(null);
  const range = useSyncExternalStore(
    (listener) => context.on("rangeChange", listener),
    () => context.range,
    () => context.range,
  );
  const timeZone = range?.timeZone;
  const create = context.events?.create;
  if (timeZone === undefined || create === undefined) {
    return null;
  }
  const { calendarId } = context.settings;
  const quickContext = {
    now: openedAt ?? 0,
    settings: resolveSettings({ locale: context.locale, timeZone }),
    calendarId: calendarId ?? unsetCalendarId,
  };
  const label = context.t("open");
  const createEvent = (draft: EventDraft) => create(eventOfDraft(draft, calendarId));
  const changeOpen = (isOpen: boolean) => setOpenedAt(isOpen ? Date.now() : null);

  return (
    <Fragment>
      <Button aria-label={label} onClick={() => changeOpen(true)} size="icon-sm" variant="outline">
        <CalendarAddIcon aria-hidden="true" />
      </Button>
      <QuickAddDialog context={quickContext} onEventCreate={createEvent} onOpenChange={changeOpen} open={openedAt !== null} />
    </Fragment>
  );
}

export default QuickAddToolbar;
