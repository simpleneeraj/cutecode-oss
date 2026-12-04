import { Tabs, TabsList, TabsPanel, TabsTab } from "@cutecode/ui/components/tabs";

export function TabsUsage() {
  return (
    <Tabs defaultValue="account">
      <TabsList>
        <TabsTab value="account">Account</TabsTab>
        <TabsTab value="password">Password</TabsTab>
      </TabsList>
      <TabsPanel value="account">Change your name and email.</TabsPanel>
      <TabsPanel value="password">Change your password.</TabsPanel>
    </Tabs>
  );
}
