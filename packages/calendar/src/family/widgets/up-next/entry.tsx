import type { CalendarData } from "../../../parts/time-grid/props";
import type { ViewSettings } from "../../../types";
import { dayNumberOf, toneOf, weekdayOfDate, widgetCopy } from "../shared/model";
import { widgetDateStyles } from "../shared/style";
import { EventCard } from "./event-card";
import { UpNextKind, type UpNextItem } from "./model";
import { upNextStyles, upNextTaskStyles } from "./style";

type UpNextEntryProps = {
  item: UpNextItem;
  data: CalendarData;
  settings: ViewSettings;
};

const styles = upNextStyles();

const taskStyles = upNextTaskStyles();

const dateStyles = widgetDateStyles();

function UpNextEntry({ item, data, settings }: UpNextEntryProps) {
  switch (item.kind) {
    case UpNextKind.Heading:
      return (
        <div className={dateStyles.root()}>
          <small className={dateStyles.weekday()}>{weekdayOfDate(item.date, settings)}</small>
          <b className={dateStyles.number()}>{dayNumberOf(item.date, settings)}</b>
        </div>
      );
    case UpNextKind.Label:
      return <h3 className={styles.label()}>{item.text}</h3>;
    case UpNextKind.Note:
      return <p className={styles.note()}>{item.text}</p>;
    case UpNextKind.More:
      return <span className={styles.more()}>{widgetCopy.moreItems(item.count)}</span>;
    case UpNextKind.Task:
      return (
        <div className={taskStyles.root()} data-slot="widget-task">
          <span aria-hidden="true" className={taskStyles.check()} />
          <span className={taskStyles.spoken()}>{widgetCopy.toDo}: </span>
          <span className={taskStyles.title()}>{item.task.title}</span>
        </div>
      );
    case UpNextKind.Event:
      return <EventCard item={item} settings={settings} tone={toneOf(item.occurrence, data)} />;
  }
}

export { UpNextEntry };
