"use client";

import { LockKeyholeMinimalisticIcon } from "@solar-icons/react/linear/lock-keyhole-minimalistic";
import { use } from "react";

import { formatTimeRange } from "../../locale";
import { PluginRuntimeContext } from "../../plugins/runtime-context";
import type { Calendar, CalendarEvent, EventOccurrence, TimedBox } from "../../types";
import type { FocusProps } from "../roving-focus/focus-key";
import { toneStyles } from "../tone/style";
import { BlockSize, blockAppearance, statusWords, type BlockView } from "./appearance";
import { BlockDetails } from "./block-details";
import { EventMarker } from "./marker";
import { eventBlockStyles } from "./style";

type EventBlockProps = {
  box: TimedBox;
  calendar: Calendar | undefined;
  view: BlockView;
  focusProps: FocusProps;
  onOpen: (occurrence: EventOccurrence, anchor?: HTMLElement | null) => void;
};

type BlockPlaceProps = {
  event: CalendarEvent;
  size: BlockSize;
  styles: ReturnType<typeof eventBlockStyles>;
};

function BlockPlace({ event, size, styles }: BlockPlaceProps) {
  if (size === BlockSize.Roomy) {
    return <BlockDetails event={event} />;
  }
  return event.location ? <span className={styles.place()}>{event.location}</span> : null;
}

function EventBlock({ box, calendar, view, focusProps, onOpen }: EventBlockProps) {
  const runtime = use(PluginRuntimeContext);
  const appearance = blockAppearance(box, calendar, view);
  if (box.marker) {
    return <EventMarker box={box} appearance={appearance} view={view} focusProps={focusProps} onOpen={onOpen} />;
  }
  const { occurrence } = box;
  const { event } = occurrence;
  const tone = toneStyles({ tone: appearance.tone });
  const styles = eventBlockStyles(appearance);
  const statusWord = statusWords[appearance.status];

  return (
    <button
      type="button"
      {...focusProps}
      aria-label={appearance.label}
      className={styles.root({ class: [tone.body(), tone.text()] })}
      data-slot="event-block"
      data-status={appearance.status}
      onClick={(event) => onOpen(occurrence, event.currentTarget)}
    >
      <span aria-hidden="true" className={styles.bar({ class: tone.bar() })} />
      <span aria-hidden="true" className={styles.content()}>
        <span className={styles.heading()}>
          <span className={styles.title()}>{event.title}</span>
          {appearance.isReadOnly && <LockKeyholeMinimalisticIcon aria-hidden="true" className={styles.lock()} />}
          {runtime.renderDecorations(event)}
        </span>
        <span className={styles.meta({ class: tone.meta() })}>
          <span className={styles.time()}>{formatTimeRange(occurrence.start, occurrence.end, view.settings)}</span>
          {statusWord && <span className={styles.status()}>{statusWord}</span>}
        </span>
        <BlockPlace event={event} size={appearance.size} styles={styles} />
      </span>
      {appearance.isPending && <span aria-hidden="true" className={styles.pending()} />}
    </button>
  );
}

export { EventBlock };
