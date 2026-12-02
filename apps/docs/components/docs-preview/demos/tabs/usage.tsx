import { Tabs, TabsList, TabsPanel, TabsTab } from "@cutecode/ui/components/tabs";

export function TabsUsage() {
  return (
    <Tabs defaultValue="first">
      <TabsList>
        <TabsTab value="first">First</TabsTab>
        <TabsTab value="second">Second</TabsTab>
      </TabsList>
      <TabsPanel value="first">First panel</TabsPanel>
      <TabsPanel value="second">Second panel</TabsPanel>
    </Tabs>
  );
}
