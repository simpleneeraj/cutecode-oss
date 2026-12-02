import { Tabs, TabsList, TabsPanel, TabsTab } from "@cutecode/ui/components/tabs";

export function TabsThumbnail() {
  return (
    <Tabs defaultValue="code">
      <TabsList>
        <TabsTab value="code">Code</TabsTab>
        <TabsTab value="preview">Preview</TabsTab>
        <TabsTab value="settings">Settings</TabsTab>
      </TabsList>
      <TabsPanel value="code">The source for this snippet.</TabsPanel>
      <TabsPanel value="preview">How the snippet renders.</TabsPanel>
      <TabsPanel value="settings">Options for this snippet.</TabsPanel>
    </Tabs>
  );
}
