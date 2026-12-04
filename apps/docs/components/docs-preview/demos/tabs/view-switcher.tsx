import { Badge } from "@cutecode/ui/components/badge";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@cutecode/ui/components/tabs";
import { Tooltip, TooltipPopup, TooltipProvider, TooltipTrigger } from "@cutecode/ui/components/tooltip";
import { KanbanIcon } from "@solar-icons/react/linear/kanban";
import { ListIcon } from "@solar-icons/react/linear/list";

import { tabsViewSwitcherStyles } from "./view-switcher.style";

enum TaskStatus {
  ToDo = "To do",
  Doing = "Doing",
  Done = "Done",
}

const tasks = [
  { id: "invoice-pdf", title: "Export invoices as PDF", status: TaskStatus.ToDo },
  { id: "dark-mode", title: "Fix chart colors in dark mode", status: TaskStatus.Doing },
  { id: "invite-flow", title: "Invite teammates by link", status: TaskStatus.Done },
];

const views = [
  { value: "list", label: "List view", icon: <ListIcon aria-hidden="true" /> },
  { value: "board", label: "Board view", icon: <KanbanIcon aria-hidden="true" /> },
];

const styles = tabsViewSwitcherStyles();

function TaskList() {
  return (
    <div className={styles.list()}>
      {tasks.map((task) => (
        <div className={styles.row()} key={task.id}>
          <span className={styles.title()}>{task.title}</span>
          <Badge variant="secondary">{task.status}</Badge>
        </div>
      ))}
    </div>
  );
}

function TaskBoard() {
  return (
    <div className={styles.board()}>
      {Object.values(TaskStatus).map((status) => (
        <div className={styles.column()} key={status}>
          <span className={styles.columnTitle()}>{status}</span>
          {tasks
            .filter((task) => task.status === status)
            .map((task) => (
              <div className={styles.card()} key={task.id}>
                {task.title}
              </div>
            ))}
        </div>
      ))}
    </div>
  );
}

export function TabsViewSwitcher() {
  return (
    <Tabs className={styles.root()} defaultValue="list">
      <div className={styles.header()}>
        <p className={styles.heading()}>Roadmap</p>
        <TooltipProvider>
          <TabsList aria-label="View" size="sm">
            {views.map((view) => (
              <Tooltip key={view.value}>
                <TooltipTrigger render={<TabsTab aria-label={view.label} value={view.value} />}>
                  {view.icon}
                </TooltipTrigger>
                <TooltipPopup>{view.label}</TooltipPopup>
              </Tooltip>
            ))}
          </TabsList>
        </TooltipProvider>
      </div>
      <TabsPanel value="list">
        <TaskList />
      </TabsPanel>
      <TabsPanel value="board">
        <TaskBoard />
      </TabsPanel>
    </Tabs>
  );
}
