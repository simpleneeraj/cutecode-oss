"use client";

import { Badge } from "@cutecode/ui/components/badge";
import { Button } from "@cutecode/ui/components/button";
import { Card, CardDescription, CardFooter, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { SegmentedControl, SegmentedControlItem } from "@cutecode/ui/components/segmented-control";
import { useState } from "react";

enum BillingPeriod {
  Monthly = "monthly",
  Yearly = "yearly",
}

const prices = {
  [BillingPeriod.Monthly]: { amount: "$6", unit: "per month", note: "Billed every month." },
  [BillingPeriod.Yearly]: { amount: "$48", unit: "per year", note: "Billed once a year. You save $24." },
};

export function SegmentedControlBillingPeriod() {
  const [period, setPeriod] = useState(BillingPeriod.Monthly);
  const price = prices[period];

  return (
    <Card className="w-full max-w-xs">
      <CardHeader>
        <CardTitle>Pro</CardTitle>
        <CardDescription>Unlimited projects and exports in full quality.</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <SegmentedControl aria-label="Billing period" onValueChange={setPeriod} value={period}>
          <SegmentedControlItem value={BillingPeriod.Monthly}>Monthly</SegmentedControlItem>
          <SegmentedControlItem value={BillingPeriod.Yearly}>
            Yearly
            <Badge size="sm" variant="info">
              Save 33%
            </Badge>
          </SegmentedControlItem>
        </SegmentedControl>
        <div className="flex flex-col gap-1">
          <p className="flex items-baseline gap-1.5">
            <span className="font-heading text-3xl font-semibold tabular-nums">{price.amount}</span>
            <span className="text-density-subheadline text-muted-foreground">{price.unit}</span>
          </p>
          <p className="text-density-footnote text-muted-foreground">{price.note}</p>
        </div>
      </CardPanel>
      <CardFooter>
        <Button className="w-full">Upgrade to Pro</Button>
      </CardFooter>
    </Card>
  );
}
