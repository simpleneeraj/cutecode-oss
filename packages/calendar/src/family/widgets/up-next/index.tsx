"use client";

import type { CalendarData } from "../../../parts/time-grid/props";
import type { ViewSettings } from "../../../types";
import type { Task } from "../../task-agenda/task";
import type { WidgetDay } from "../shared/model";
import { WidgetSize, type WidgetProps } from "../shared/props";
import { WidgetShell } from "../shared/shell";
import { useWidgetDay } from "../shared/use-widget-day";
import { UpNextEntry } from "./entry";
import { fitColumns, upNextItems, upNextLayout } from "./model";
import { upNextStyles } from "./style";

export type UpNextProps = WidgetProps & {
  tasks?: Task[];
};

type UpNextBodyProps = {
  day: WidgetDay;
  data: CalendarData;
  tasks: Task[];
  settings: ViewSettings;
};

const placeholderLineIds = ["first", "second", "third", "fourth"];

const noTasks: Task[] = [];

const styles = upNextStyles();

function UpNextBody({ day, data, tasks, settings }: UpNextBodyProps) {
  const columns = fitColumns(upNextItems(day, tasks), upNextLayout);

  return (
    <div className={styles.body()}>
      {columns.map((column, index) => (
        <div key={column[0]?.key ?? index} className={styles.column()}>
          {column.map((item) => (
            <UpNextEntry key={item.key} data={data} item={item} settings={settings} />
          ))}
        </div>
      ))}
    </div>
  );
}

function UpNextWidget({ tasks = noTasks, ...props }: UpNextProps) {
  const view = useWidgetDay(props);

  return (
    <WidgetShell placeholderLineIds={placeholderLineIds} size={WidgetSize.Wide} view={view}>
      {(day) => <UpNextBody data={props.data} day={day} settings={view.settings} tasks={tasks} />}
    </WidgetShell>
  );
}

export { UpNextWidget };
export type { WidgetOptions, WidgetProps } from "../shared/props";
export type { Task } from "../../task-agenda/task";
