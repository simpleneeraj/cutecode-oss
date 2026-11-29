"use client";

import { use, type MouseEvent } from "react";

import { formatTime } from "../../locale";
import { PluginRuntimeContext } from "../../plugins/runtime-context";
import { OccurrenceKind, type Calendar, type EventOccurrence } from "../../types";
import { BlockStatus, occurrenceAppearance, type BlockView } from "../event-block/appearance";
import { toneStyles } from "../tone/style";
import { monthChipStyles } from "./style";

type MonthChipProps = {
  occurrence: EventOccurrence;
  calendar: Calendar | undefined;
  view: BlockView;
  tabIndex: number;
  onOpen: (occurrence: EventOccurrence, anchor?: HTMLElement | null) => void;
};

const struckStatuses = new Set([BlockStatus.Declined, BlockStatus.Cancelled]);

export function stopBubble(event: MouseEvent) {
  event.stopPropagation();
}

function MonthChip({ occurrence, calendar, view, tabIndex, onOpen }: MonthChipProps) {
  const appearance = occurrenceAppearance(occurrence, calendar, view, false);
  const tone = toneStyles({ tone: appearance.tone });
  const styles = monthChipStyles({
    isPast: appearance.isPast,
    isStruck: struckStatuses.has(appearance.status),
    isHatched: appearance.status === BlockStatus.Tentative,
  });
  const isTimed = occurrence.kind === OccurrenceKind.Timed;
  const runtime = use(PluginRuntimeContext);

  const open = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onOpen(occurrence, event.currentTarget);
  };

  return (
    <button
      aria-label={appearance.label}
      className={styles.root()}
      data-slot="month-chip"
      onClick={open}
      onDoubleClick={stopBubble}
      tabIndex={tabIndex}
      type="button"
    >
      <span aria-hidden="true" className={styles.dot({ class: tone.bar() })} />
      <span aria-hidden="true" className={styles.title()}>
        {occurrence.event.title}
      </span>
      {runtime.renderDecorations(occurrence.event)}
      {isTimed && (
        <span aria-hidden="true" className={styles.time()}>
          {formatTime(occurrence.start, view.settings)}
        </span>
      )}
    </button>
  );
}

export { MonthChip };
