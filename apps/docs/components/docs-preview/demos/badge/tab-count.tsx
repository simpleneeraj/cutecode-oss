import { Badge } from "@cutecode/ui/components/badge";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@cutecode/ui/components/tabs";

export function BadgeTabCount() {
  return (
    <Tabs defaultValue="inbox">
      <TabsList>
        <TabsTab value="inbox">
          Inbox
          <Badge variant="secondary">12</Badge>
        </TabsTab>
        <TabsTab value="mentions">
          Mentions
          <Badge variant="secondary">3</Badge>
        </TabsTab>
        <TabsTab value="archive">Archive</TabsTab>
      </TabsList>
      <TabsPanel value="inbox">12 unread messages.</TabsPanel>
      <TabsPanel value="mentions">3 people mentioned you.</TabsPanel>
      <TabsPanel value="archive">Nothing archived yet.</TabsPanel>
    </Tabs>
  );
}
