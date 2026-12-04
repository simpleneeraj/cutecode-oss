"use client";

import { Badge } from "@cutecode/ui/components/badge";
import { Button } from "@cutecode/ui/components/button";
import { Card, CardDescription, CardFooter, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Label } from "@cutecode/ui/components/label";
import { Radio, RadioGroup } from "@cutecode/ui/components/radio-group";
import { useState } from "react";

import { radioGroupPlanStyles } from "./plan.style";

enum Plan {
  Free = "free",
  Pro = "pro",
  Team = "team",
}

type PlanOption = {
  value: Plan;
  name: string;
  detail: string;
  price: string;
};

const plans: PlanOption[] = [
  { value: Plan.Free, name: "Free", detail: "3 projects and 1 GB of storage.", price: "$0" },
  { value: Plan.Pro, name: "Pro", detail: "Unlimited projects and 100 GB.", price: "$12/mo" },
  { value: Plan.Team, name: "Team", detail: "Shared projects for up to 20 people.", price: "$29/mo" },
];

const styles = radioGroupPlanStyles();

function PlanRow({ plan, isCurrent }: { plan: PlanOption; isCurrent: boolean }) {
  return (
    <Label className={styles.option()}>
      <Radio value={plan.value} />
      <span className={styles.text()}>
        <span className={styles.nameRow()}>
          <span className={styles.name()}>{plan.name}</span>
          {isCurrent && <Badge variant="secondary">Current</Badge>}
        </span>
        <span className={styles.detail()}>{plan.detail}</span>
      </span>
      <span className={styles.price()}>{plan.price}</span>
    </Label>
  );
}

export function RadioGroupPlan() {
  const [currentPlan, setCurrentPlan] = useState(plans[1]);
  const [selectedPlan, setSelectedPlan] = useState(plans[1]);
  const isSamePlan = selectedPlan.value === currentPlan.value;

  function selectPlan(value: unknown) {
    const plan = plans.find((item) => item.value === value);
    if (plan) {
      setSelectedPlan(plan);
    }
  }

  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Change plan</CardTitle>
        <CardDescription>The new price starts on your next bill.</CardDescription>
      </CardHeader>
      <CardPanel>
        <RadioGroup aria-label="Plan" className={styles.group()} onValueChange={selectPlan} value={selectedPlan.value}>
          {plans.map((plan) => (
            <PlanRow isCurrent={plan.value === currentPlan.value} key={plan.value} plan={plan} />
          ))}
        </RadioGroup>
      </CardPanel>
      <CardFooter className={styles.footer()}>
        <Button disabled={isSamePlan} onClick={() => setCurrentPlan(selectedPlan)}>
          Switch to {selectedPlan.name}
        </Button>
      </CardFooter>
    </Card>
  );
}
