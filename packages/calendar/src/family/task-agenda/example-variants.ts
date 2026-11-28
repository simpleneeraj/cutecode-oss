export enum TaskExampleState {
  Ready = "ready",
  Completed = "completed",
  Loading = "loading",
  AllDone = "allDone",
}

export const taskAgendaVariants = [
  { value: TaskExampleState.Ready, label: "Today" },
  { value: TaskExampleState.Completed, label: "Completed" },
  { value: TaskExampleState.Loading, label: "Loading" },
  { value: TaskExampleState.AllDone, label: "All done" },
];
