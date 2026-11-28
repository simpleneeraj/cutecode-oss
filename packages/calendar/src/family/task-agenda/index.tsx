"use client";

import { useControllableState } from "../../calendar/use-controllable-state";
import type { DateValueProps, FlatSettingsProps } from "../flat/props";
import { useDateValue, useFamilyInput } from "../flat/use-family-input";
import { AgendaTab } from "./props";
import type { Task, TaskFilter } from "./task";
import { TaskAgendaView } from "./view";

export type TaskAgendaProps = DateValueProps &
  FlatSettingsProps & {
    tasks: Task[];
    onTaskToggle: (task: Task) => void;
    onTaskAdd: () => void;
    tab?: AgendaTab;
    defaultTab?: AgendaTab;
    onTabChange?: (tab: AgendaTab) => void;
    loading?: boolean;
    defaultFilter?: TaskFilter;
  };

function TaskAgenda(props: TaskAgendaProps) {
  const { options, timeZone, today } = useFamilyInput(props);
  const [value, setValue] = useDateValue(props, timeZone);
  const [tab, setTab] = useControllableState({
    value: props.tab,
    defaultValue: props.defaultTab ?? AgendaTab.Home,
    onChange: props.onTabChange,
  });
  const hasTabs = [props.tab, props.defaultTab, props.onTabChange].some((prop) => prop !== undefined);
  const state = {
    loading: props.loading,
    initialFilter: props.defaultFilter,
    navigation: hasTabs ? { tab, onTabChange: setTab } : undefined,
  };

  return (
    <TaskAgendaView
      actions={{ onTaskToggle: props.onTaskToggle, onTaskAdd: props.onTaskAdd }}
      options={options}
      selection={{ value: value ?? today, onValueChange: setValue }}
      state={state}
      tasks={props.tasks}
    />
  );
}

export { AgendaTab, TaskAgenda };
export { TaskFilter, TaskGlyph, TaskPeriod, TaskStatus, toggledStatus, toggleTask, type Task } from "./task";
