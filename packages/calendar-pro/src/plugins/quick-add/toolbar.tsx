"use client";

import type { PluginSlotProps } from "@cutecode/calendar/plugins";
import type { EventDraft } from "@cutecode/calendar/types";
import { Button } from "@cutecode/ui/components/button";
import { CalendarAddIcon } from "@solar-icons/react/linear/calendar-add";
import { Fragment, useSyncExternalStore } from "react";

import { QuickAddDialog } from "../../parts/quick-add-field/dialog";
import { eventOfDraft } from "./draft";
import type { QuickAddSettings } from "./index";
import { openedAtOf, setOpen, subscribeOpen } from "./open-state";

const closedOnServer = () => null;

function QuickAddToolbar({ context }: PluginSlotProps<QuickAddSettings>) {
  const openedAt = useSyncExternalStore(subscribeOpen, () => openedAtOf(context), closedOnServer);
  const create = context.events?.create;
  if (create === undefined) {
    return null;
  }
  const quickContext = { now: openedAt ?? 0, settings: context.viewSettings, calendarId: context.settings.calendarId };
  const label = context.t("open");
  const createEvent = (draft: EventDraft) => create(eventOfDraft(draft));
  const changeOpen = (isOpen: boolean) => setOpen(context, isOpen);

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
