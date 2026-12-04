import { Badge } from "@cutecode/ui/components/badge";
import { Button } from "@cutecode/ui/components/button";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@cutecode/ui/components/tabs";

import { tabsBillingPeriodStyles } from "./billing-period.style";

const prices = [
  { value: "monthly", price: "$6 per month", detail: "Billed every month. Cancel any time." },
  { value: "yearly", price: "$48 per year", detail: "Billed once a year. Works out to $4 a month." },
];

const styles = tabsBillingPeriodStyles();

export function TabsBillingPeriod() {
  return (
    <Tabs className={styles.root()} defaultValue="yearly">
      <TabsList aria-label="Billing period" size="sm">
        <TabsTab value="monthly">Monthly</TabsTab>
        <TabsTab value="yearly">
          Yearly
          <Badge variant="info">Save 33%</Badge>
        </TabsTab>
      </TabsList>
      {prices.map((option) => (
        <TabsPanel className={styles.panel()} key={option.value} value={option.value}>
          <span className={styles.plan()}>Pro</span>
          <span className={styles.price()}>{option.price}</span>
          <span className={styles.detail()}>{option.detail}</span>
          <Button className={styles.action()}>Upgrade to Pro</Button>
        </TabsPanel>
      ))}
    </Tabs>
  );
}
