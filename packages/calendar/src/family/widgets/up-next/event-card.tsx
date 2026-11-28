import { VideocameraIcon } from "@solar-icons/react/bold-duotone/videocamera";

import { toneStyles } from "../../../parts/tone/style";
import type { CalendarTone, ViewSettings } from "../../../types";
import { timeRangeOf, widgetCopy } from "../shared/model";
import type { VideoLink } from "../shared/video-link";
import type { UpNextEvent } from "./model";
import { upNextEventStyles } from "./style";

type EventCardProps = {
  item: UpNextEvent;
  tone: CalendarTone;
  settings: ViewSettings;
};

type EventDetailProps = {
  video: VideoLink | undefined;
  place: string | undefined;
};

const styles = upNextEventStyles();

function EventDetail({ video, place }: EventDetailProps) {
  if (video !== undefined) {
    return (
      <a
        aria-label={widgetCopy.joinCall(video.host)}
        className={styles.link()}
        href={video.href}
        rel="noreferrer"
        target="_blank"
      >
        <VideocameraIcon aria-hidden="true" className={styles.icon()} />
        <span className={styles.host()}>{video.host}</span>
      </a>
    );
  }
  return place !== undefined && <span className={styles.place()}>{place}</span>;
}

function EventCard({ item, tone, settings }: EventCardProps) {
  return (
    <div className={styles.root()} data-slot="widget-event-card">
      <span aria-hidden="true" className={`${styles.bar()} ${toneStyles({ tone }).bar()}`} />
      <div className={styles.text()}>
        <strong className={styles.title()}>{item.occurrence.event.title}</strong>
        <EventDetail place={item.place} video={item.video} />
        <span className={styles.time()}>{timeRangeOf(item.occurrence, settings)}</span>
      </div>
    </div>
  );
}

export { EventCard };
