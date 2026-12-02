import { Tabs, TabsList, TabsPanel, TabsTab } from "@cutecode/ui/components/tabs";

export function TabsVertical() {
  return (
    <Tabs defaultValue="account" orientation="vertical">
      <TabsList variant="underline">
        <TabsTab value="account">Account</TabsTab>
        <TabsTab value="billing">Billing</TabsTab>
        <TabsTab value="team">Team</TabsTab>
      </TabsList>
      <TabsPanel value="account">Your profile and sign in.</TabsPanel>
      <TabsPanel value="billing">Plan and invoices.</TabsPanel>
      <TabsPanel value="team">People in your workspace.</TabsPanel>
    </Tabs>
  );
}
