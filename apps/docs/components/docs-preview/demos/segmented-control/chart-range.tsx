"use client";

import { Card, CardDescription, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { SegmentedControl, SegmentedControlItem } from "@cutecode/ui/components/segmented-control";
import { useState } from "react";

enum StatRange {
  Week = "7-days",
  Month = "30-days",
  Quarter = "90-days",
}

const visitorStats = {
  [StatRange.Week]: { visitors: "4,812", change: "Up 12% from the 7 days before." },
  [StatRange.Month]: { visitors: "19,240", change: "Up 8% from the 30 days before." },
  [StatRange.Quarter]: { visitors: "52,318", change: "Down 3% from the 90 days before." },
};

export function SegmentedControlChartRange() {
  const [range, setRange] = useState(StatRange.Week);
  const stats = visitorStats[range];

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Visitors</CardTitle>
        <CardDescription>People who opened your site at least once.</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <SegmentedControl aria-label="Date range" onValueChange={setRange} size="sm" value={range}>
          <SegmentedControlItem value={StatRange.Week}>7 days</SegmentedControlItem>
          <SegmentedControlItem value={StatRange.Month}>30 days</SegmentedControlItem>
          <SegmentedControlItem value={StatRange.Quarter}>90 days</SegmentedControlItem>
        </SegmentedControl>
        <div className="flex flex-col gap-1" aria-live="polite">
          <p className="font-heading text-3xl font-semibold tabular-nums">{stats.visitors}</p>
          <p className="text-density-footnote text-muted-foreground">{stats.change}</p>
        </div>
      </CardPanel>
    </Card>
  );
}
