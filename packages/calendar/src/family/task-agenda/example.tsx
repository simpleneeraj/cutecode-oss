"use client";

import { useState } from "react";

import { exampleTasks, taskExampleDate, taskExampleOptions, tasksFor } from "./example-data";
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

function TaskAgendaExample({ variant = TaskExampleState.Ready }: TaskAgendaExampleProps) {
  const [date, setDate] = useState(taskExampleDate);
  const [tasks, setTasks] = useState(exampleTasks);
  const [tab, setTab] = useState(AgendaTab.Home);
  const toggle = (task: Task) => setTasks((current) => toggleTask(current, task));
  const agendaState = {
    loading: variant === TaskExampleState.Loading,
    initialFilter: variant === TaskExampleState.Completed ? TaskFilter.Completed : TaskFilter.Todo,
    navigation: { tab, onTabChange: setTab },
  };

  return (
    <div className={styles.root()}>
      <div className={styles.stage()}>
        <TaskAgenda
          actions={{ onTaskToggle: toggle, onTaskAdd: ignoreAdd }}
          options={taskExampleOptions}
          selection={{ value: date, onValueChange: setDate }}
          state={agendaState}
          tasks={tasksFor(variant, tasks)}
        />
      </div>
    </div>
  );
}

export { TaskAgendaExample };
