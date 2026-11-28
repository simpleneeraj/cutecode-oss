"use client";

import { Fragment } from "react";

import type { CalendarData } from "../../../parts/time-grid/props";
import type { Instant, ViewSettings } from "../../../types";
import { EventLine } from "../shared/event-line";
import { restingNote, startsIn, timeRangeOf, tomorrowLine, widgetCopy, type WidgetDay } from "../shared/model";
import { WidgetSize, type WidgetProps } from "../shared/props";
import { WidgetShell } from "../shared/shell";
import { useWidgetDay } from "../shared/use-widget-day";
import { CountdownPhase, countdownOf, type Countdown } from "./model";
import { ProgressRing } from "./progress-ring";
import { countdownWidgetStyles } from "./style";

type CountdownBodyProps = {
  day: WidgetDay;
  data: CalendarData;
  settings: ViewSettings;
  now: Instant;
};

type ActiveCountdown = Exclude<Countdown, { phase: CountdownPhase.Clear }>;

type CountdownDetailProps = {
  countdown: ActiveCountdown;
  body: CountdownBodyProps;
};

const placeholderLineIds = ["first"];

const styles = countdownWidgetStyles();

function spokenOf(countdown: ActiveCountdown, body: CountdownBodyProps): string {
  const isOngoing = countdown.phase === CountdownPhase.Ongoing;
  if (isOngoing) {
    return `${widgetCopy.now}, ${widgetCopy.endsIn(countdown.remaining)}`;
  }
  return startsIn(countdown.occurrence, body.now, body.settings);
}

function CountdownDetail({ countdown, body }: CountdownDetailProps) {
  const isOngoing = countdown.phase === CountdownPhase.Ongoing;

  return (
    <Fragment>
      <ProgressRing label={countdown.remaining} progress={countdown.progress} spoken={spokenOf(countdown, body)} />
      <small className={styles.caption()}>{isOngoing ? widgetCopy.now : widgetCopy.upNext}</small>
      <strong className={styles.title()}>{countdown.occurrence.event.title}</strong>
      <span className={styles.detail()}>{timeRangeOf(countdown.occurrence, body.settings)}</span>
    </Fragment>
  );
}

function CountdownRest({ day, data, settings }: CountdownBodyProps) {
  return (
    <Fragment>
      <ProgressRing label={widgetCopy.free} progress={0} spoken={widgetCopy.free} />
      <p className={styles.note()}>{restingNote(day)}</p>
      {day.tomorrow && <EventLine line={tomorrowLine(day.tomorrow, data, settings)} />}
    </Fragment>
  );
}

function CountdownBody(props: CountdownBodyProps) {
  const countdown = countdownOf(props.day.upcoming, props.now, props.settings);

  return (
    <div className={styles.root()}>
      {countdown.phase === CountdownPhase.Clear ? (
        <CountdownRest {...props} />
      ) : (
        <CountdownDetail body={props} countdown={countdown} />
      )}
    </div>
  );
}

function CountdownWidget(props: WidgetProps) {
  const view = useWidgetDay(props);
  const { now } = view;

  return (
    <WidgetShell placeholderLineIds={placeholderLineIds} size={WidgetSize.Small} view={view}>
      {(day) => now !== null && <CountdownBody data={props.data} day={day} now={now} settings={view.settings} />}
    </WidgetShell>
  );
}

export { CountdownWidget };
export type { WidgetOptions, WidgetProps } from "../shared/props";
