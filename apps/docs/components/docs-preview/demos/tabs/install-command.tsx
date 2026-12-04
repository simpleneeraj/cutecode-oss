import { Tabs, TabsList, TabsPanel, TabsTab } from "@cutecode/ui/components/tabs";

import { tabsInstallCommandStyles } from "./install-command.style";

const installCommands = [
  { value: "npm", command: "npm install motion" },
  { value: "pnpm", command: "pnpm add motion" },
  { value: "yarn", command: "yarn add motion" },
  { value: "bun", command: "bun add motion" },
];

const styles = tabsInstallCommandStyles();

export function TabsInstallCommand() {
  return (
    <Tabs className={styles.root()} defaultValue="npm">
      <TabsList aria-label="Package manager" className={styles.list()} size="sm" variant="underline">
        {installCommands.map((option) => (
          <TabsTab key={option.value} value={option.value}>
            {option.value}
          </TabsTab>
        ))}
      </TabsList>
      {installCommands.map((option) => (
        <TabsPanel className={styles.panel()} key={option.value} value={option.value}>
          <code className={styles.code()}>{option.command}</code>
        </TabsPanel>
      ))}
    </Tabs>
  );
}
