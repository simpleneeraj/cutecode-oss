"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  PriceCard,
  PriceCardAmount,
  PriceCardFeatures,
  PriceCardHeader,
  PriceCardNote,
} from "@cutecode/ui/tactile/price-card";
import { useState, useTransition } from "react";

import { priceCardCurrentPlanStyles } from "./current-plan.style";

enum Plan {
  Free = "free",
  Pro = "pro",
}

const checkoutDelay = 1500;

const styles = priceCardCurrentPlanStyles();

function waitForCheckout() {
  return new Promise<void>((resolve) => setTimeout(resolve, checkoutDelay));
}

export function PriceCardCurrentPlan() {
  const [currentPlan, setCurrentPlan] = useState(Plan.Free);
  const [isUpgrading, startUpgrade] = useTransition();
  const isPro = currentPlan === Plan.Pro;

  function upgrade() {
    startUpgrade(async () => {
      await waitForCheckout();
      setCurrentPlan(Plan.Pro);
    });
  }

  function downgrade() {
    setCurrentPlan(Plan.Free);
  }

  return (
    <div className={styles.plans()}>
      <PriceCard isFeatured={!isPro}>
        <PriceCardHeader badge={isPro ? undefined : "Your plan"} name="Free" />
        <PriceCardAmount period="forever" price="$0" />
        <PriceCardNote>Three exports a day.</PriceCardNote>
        <PriceCardFeatures features={["Standard presets", "Personal projects"]} />
        <Button disabled={!isPro} onClick={downgrade} size="lg" variant="gray">
          {isPro ? "Switch to Free" : "Current plan"}
        </Button>
      </PriceCard>
      <PriceCard isFeatured={isPro}>
        <PriceCardHeader badge={isPro ? "Your plan" : undefined} name="Pro" />
        <PriceCardAmount period="per month" price="$6" />
        <PriceCardNote>Billed every month. Cancel any time.</PriceCardNote>
        <PriceCardFeatures features={["Unlimited exports", "All presets", "Priority support"]} />
        <Button disabled={isPro} loading={isUpgrading} onClick={upgrade} size="lg">
          {isPro ? "Current plan" : "Upgrade to Pro"}
        </Button>
      </PriceCard>
    </div>
  );
}
