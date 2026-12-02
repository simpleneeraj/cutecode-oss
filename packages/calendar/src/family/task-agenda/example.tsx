"use client";

import { useState } from "react";

import {
  exampleTasks,
  taskExampleDate,
  taskExampleOptions,
  tasksFor,
} from "./example-data";
import { TaskExampleState } from "./example-variants";
import { AgendaTab, TaskAgenda } from "./index";
import { taskExampleStyles } from "./style";
import { TaskFilter, toggleTask, type Task } from "./task";

type TaskAgendaExampleProps = {
  variant?: TaskExampleState;
};

const styles = taskExampleStyles();

function ignoreAdd() {
  return undefined;
}

function TaskAgendaExample({
  variant = TaskExampleState.Ready,
}: TaskAgendaExampleProps) {
  const [date, setDate] = useState(taskExampleDate);
  const [tasks, setTasks] = useState(exampleTasks);
  const [tab, setTab] = useState(AgendaTab.Home);
  const toggle = (task: Task) =>
    setTasks((current) => toggleTask(current, task));

  return (
    <div className={styles.root()}>
      <div className={styles.stage()}>
        <TaskAgenda
          {...taskExampleOptions}
          defaultFilter={
            variant === TaskExampleState.Completed
              ? TaskFilter.Completed
              : TaskFilter.Todo
          }
          loading={variant === TaskExampleState.Loading}
          onTabChange={setTab}
          onTaskAdd={ignoreAdd}
          onTaskToggle={toggle}
          onValueChange={setDate}
          tab={tab}
          tasks={tasksFor(variant, tasks)}
          value={date}
        />
      </div>
    </div>
  );
}

export { TaskAgendaExample };
