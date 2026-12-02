import { Tabs, TabsList, TabsPanel, TabsTab } from "@cutecode/ui/components/tabs";

export function TabsUnderline() {
  return (
    <Tabs defaultValue="overview">
      <TabsList variant="underline">
        <TabsTab value="overview">Overview</TabsTab>
        <TabsTab value="activity">Activity</TabsTab>
        <TabsTab value="members">Members</TabsTab>
      </TabsList>
      <TabsPanel value="overview">A summary of the project.</TabsPanel>
      <TabsPanel value="activity">Recent changes.</TabsPanel>
      <TabsPanel value="members">People with access.</TabsPanel>
    </Tabs>
  );
}
