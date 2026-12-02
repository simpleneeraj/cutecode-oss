"use client";

import { Tabs, TabsList, TabsPanel, TabsTab } from "@cutecode/ui/components/tabs";
import { useState } from "react";

export function TabsControlled() {
  const [value, setValue] = useState<string | number | null>("day");

  return (
    <Tabs onValueChange={setValue} value={value}>
      <TabsList>
        <TabsTab value="day">Day</TabsTab>
        <TabsTab value="week">Week</TabsTab>
      </TabsList>
      <TabsPanel value="day">Showing one day.</TabsPanel>
      <TabsPanel value="week">Showing one week.</TabsPanel>
    </Tabs>
  );
}
