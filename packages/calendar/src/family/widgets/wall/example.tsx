"use client";

import { CountdownWidget } from "../countdown/index";
import { DateWidget } from "../date/index";
import { MonthWidget } from "../month/index";
import { widgetExampleTasks } from "../shared/example-data";
import { WidgetExample, type WidgetVariantProps } from "../shared/example";
import { SmallWidget } from "../small/index";
import { UpNextWidget } from "../up-next/index";
import { WeekGlanceWidget } from "../week-glance/index";
import { widgetWallStyles } from "./style";

const styles = widgetWallStyles();

function WidgetWallExample({ variant }: WidgetVariantProps) {
  return (
    <WidgetExample variant={variant}>
      {(props, state) => (
        <div className={styles.grid()} data-slot="widget-wall">
          <div className={styles.wide()}>
            <UpNextWidget {...props} tasks={widgetExampleTasks(state)} />
          </div>
          <div className={styles.tile()}>
            <DateWidget {...props} />
          </div>
          <div className={styles.tile()}>
            <MonthWidget {...props} />
          </div>
          <div className={styles.tile()}>
            <CountdownWidget {...props} />
          </div>
          <div className={styles.tile()}>
            <SmallWidget {...props} />
          </div>
          <div className={styles.pair()}>
            <WeekGlanceWidget {...props} />
          </div>
        </div>
      )}
    </WidgetExample>
  );
}

export { WidgetWallExample };
