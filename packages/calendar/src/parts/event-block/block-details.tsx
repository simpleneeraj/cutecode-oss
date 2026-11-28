import { MapPointIcon } from "@solar-icons/react/linear/map-point";
import { VideocameraIcon } from "@solar-icons/react/linear/videocamera";

import type { Attendee, CalendarEvent } from "../../types";
import { meetingLinkOf, placeOf } from "./meeting";
import { blockDetailStyles } from "./style";

type BlockDetailsProps = {
  event: CalendarEvent;
};

type AttendeeFacesProps = {
  attendees: Attendee[];
};

export const blockDetailCopy = {
  people: (count: number) => (count === 1 ? "1 person" : `${count} people`),
};

const faceLimit = 3;

const styles = blockDetailStyles();

export function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/);
  const first = words[0]?.[0] ?? "";
  const last = words.length > 1 ? (words.at(-1)?.[0] ?? "") : "";
  return `${first}${last}`.toLocaleUpperCase();
}

function AttendeeFaces({ attendees }: AttendeeFacesProps) {
  return (
    <span className={styles.people()}>
      <span className={styles.faces()}>
        {attendees.slice(0, faceLimit).map((attendee) => (
          <span key={attendee.id} className={styles.face()}>
            {initialsOf(attendee.name)}
          </span>
        ))}
      </span>
      <span className={styles.count()}>{blockDetailCopy.people(attendees.length)}</span>
    </span>
  );
}

function BlockDetails({ event }: BlockDetailsProps) {
  const meeting = meetingLinkOf(event);
  const place = placeOf(event, meeting);
  const attendees = event.attendees ?? [];

  return (
    <span className={styles.root()}>
      {meeting && (
        <span className={styles.line()}>
          <VideocameraIcon aria-hidden="true" className={styles.icon()} />
          <span className={styles.text()}>{meeting.provider}</span>
        </span>
      )}
      {place && (
        <span className={styles.line()}>
          <MapPointIcon aria-hidden="true" className={styles.icon()} />
          <span className={styles.text()}>{place}</span>
        </span>
      )}
      {attendees.length > 0 && <AttendeeFaces attendees={attendees} />}
    </span>
  );
}

export { BlockDetails };
