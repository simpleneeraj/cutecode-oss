"use client";

import { CalendarToolbar } from "../../parts/calendar-toolbar";
import { DragProvider } from "../../parts/drag/provider";
import { LiveRegion } from "../../parts/live-region";
import { ViewOverlays } from "../../parts/shortcuts/view-overlays";
import { CalendarError } from "../../parts/state/error";
import { CalendarStatusKind } from "../../parts/state/status";
import { StatusBanners } from "../../parts/state/status-banners";
import { TimeGrid } from "../../parts/time-grid";
import type { CalendarViewProps } from "../../parts/time-grid/props";
import { ViewSwitch } from "../../parts/view-motion";
import { ViewKind } from "../../types";
import { DayEmpty } from "./empty";
import { DayPanel } from "./panel";
import { DayStrip } from "./strip";
import { dayViewStyles } from "./style";
import { useDayState } from "./use-day-state";

type DayStageProps = {
  calendar: CalendarViewProps;
  day: ReturnType<typeof useDayState>;
};

const styles = dayViewStyles();

function DayStage({ calendar, day }: DayStageProps) {
  const { view } = day;
  const { model, navigation, status } = view;

  return (
    <div className={styles.main()}>
      <DayStrip countsIn={day.countsIn} date={calendar.navigation.date} onSelect={day.pickDate} options={calendar.options} />
      <div className={styles.stage()}>
        <ViewSwitch
          kind={navigation.viewSwitch.kind}
          surfaceRef={navigation.viewSwitch.surfaceRef}
          viewKey={`${ViewKind.Day}|${model.range.dates.start}`}
        >
          {status.kind === CalendarStatusKind.Failed ? <CalendarError onRetry={status.onRetry} /> : <TimeGrid view={view} />}
        </ViewSwitch>
        {view.isEmpty && <DayEmpty canCreate={calendar.actions.onSlotCreate !== undefined} />}
      </div>
    </div>
  );
}

function DayView(props: CalendarViewProps) {
  const day = useDayState(props);
  const { model, message, navigation, status, drag, shortcuts } = day.view;

  return (
    <DragProvider value={drag}>
      <div className={styles.root()} data-slot="day-view" dir={model.direction}>
        <CalendarToolbar
          heading={model.heading}
          onViewChange={navigation.changeView}
          steps={navigation.steps}
          view={props.navigation.view}
          views={navigation.views}
        />
        <StatusBanners status={status} />
        <div className={styles.surface()}>
          <DayStage calendar={props} day={day} />
          <DayPanel actions={props.actions} model={model} onPick={day.pickDate} panel={day.panel} />
        </div>
        {message && <LiveRegion message={message} />}
        <ViewOverlays settings={model.settings} shortcuts={shortcuts} status={status} />
      </div>
    </DragProvider>
  );
}

export { DayView };
export {
  HourZoom,
  type CalendarData,
  type CalendarNavigation,
  type CalendarViewProps,
  type TimeGridOptions,
} from "../../parts/time-grid/props";
export { CalendarStatusKind, type CalendarStatus } from "../../parts/state/status";
