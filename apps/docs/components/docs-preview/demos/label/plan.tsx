"use client";

import { Label } from "@cutecode/ui/components/label";
import { Radio, RadioGroup } from "@cutecode/ui/components/radio-group";
import { useState } from "react";

import { labelPlanStyles } from "./plan.style";

enum Plan {
  Free = "free",
  Pro = "pro",
  Team = "team",
}

const plans = [
  { value: Plan.Free, name: "Free", detail: "1 project and 2 GB of storage.", price: "$0" },
  { value: Plan.Pro, name: "Pro", detail: "Unlimited projects and 100 GB.", price: "$8/mo" },
  { value: Plan.Team, name: "Team", detail: "Shared projects for up to 10 people.", price: "$20/mo" },
];

const styles = labelPlanStyles();

export function LabelPlan() {
  const [plan, setPlan] = useState(Plan.Pro);

  function selectPlan(value: unknown) {
    const match = plans.find((item) => item.value === value);
    if (match) {
      setPlan(match.value);
    }
  }

  return (
    <RadioGroup aria-label="Plan" className={styles.root()} onValueChange={selectPlan} value={plan}>
      {plans.map((item) => (
        <Label className={styles.option()} key={item.value}>
          <Radio value={item.value} />
          <span className={styles.text()}>
            <span className={styles.name()}>{item.name}</span>
            <span className={styles.detail()}>{item.detail}</span>
          </span>
          <span className={styles.price()}>{item.price}</span>
        </Label>
      ))}
    </RadioGroup>
  );
}
