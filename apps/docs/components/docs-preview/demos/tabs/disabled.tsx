import { Tabs, TabsList, TabsPanel, TabsTab } from "@cutecode/ui/components/tabs";

export function TabsDisabled() {
  return (
    <Tabs defaultValue="free">
      <TabsList>
        <TabsTab value="free">Free</TabsTab>
        <TabsTab value="pro">Pro</TabsTab>
        <TabsTab disabled value="team">
          Team
        </TabsTab>
      </TabsList>
      <TabsPanel value="free">Core features.</TabsPanel>
      <TabsPanel value="pro">Everything in Free and more.</TabsPanel>
      <TabsPanel value="team">Coming soon.</TabsPanel>
    </Tabs>
  );
}
