"use client";

import { Badge } from "@cutecode/ui/components/badge";
import { SegmentedControl, SegmentedControlItem } from "@cutecode/ui/components/segmented-control";
import {
  PriceCard,
  PriceCardAction,
  PriceCardAmount,
  PriceCardFeatures,
  PriceCardHeader,
  PriceCardNote,
} from "@cutecode/ui/tactile/price-card";
import { useState } from "react";

import { priceCardPricingPageStyles } from "./pricing-page.style";

enum BillingPeriod {
  Monthly = "monthly",
  Yearly = "yearly",
}

const prices = {
  [BillingPeriod.Monthly]: {
    pro: { price: "$6", period: "per month", note: "Billed every month. Cancel any time." },
    team: { price: "$12", period: "per seat a month", note: "Billed every month for each seat." },
  },
  [BillingPeriod.Yearly]: {
    pro: { price: "$48", period: "per year", note: "Billed once a year. Works out to $4 a month." },
    team: { price: "$96", period: "per seat a year", note: "Billed once a year for each seat." },
  },
};

const styles = priceCardPricingPageStyles();

export function PriceCardPricingPage() {
  const [billingPeriod, setBillingPeriod] = useState(BillingPeriod.Yearly);
  const price = prices[billingPeriod];

  return (
    <div className={styles.root()}>
      <SegmentedControl aria-label="Billing period" onValueChange={setBillingPeriod} value={billingPeriod}>
        <SegmentedControlItem value={BillingPeriod.Monthly}>Monthly</SegmentedControlItem>
        <SegmentedControlItem value={BillingPeriod.Yearly}>
          Yearly
          <Badge size="sm" variant="info">
            Save 33%
          </Badge>
        </SegmentedControlItem>
      </SegmentedControl>
      <div className={styles.plans()}>
        <PriceCard>
          <PriceCardHeader name="Free" />
          <PriceCardAmount period="forever" price="$0" />
          <PriceCardNote>For personal projects.</PriceCardNote>
          <PriceCardFeatures features={["Three exports a day", "Standard presets"]} />
          <PriceCardAction>Start free</PriceCardAction>
        </PriceCard>
        <PriceCard isFeatured>
          <PriceCardHeader badge="Popular" name="Pro" />
          <PriceCardAmount period={price.pro.period} price={price.pro.price} />
          <PriceCardNote>{price.pro.note}</PriceCardNote>
          <PriceCardFeatures features={["Unlimited exports", "All presets", "Priority support"]} />
          <PriceCardAction isFeatured>Upgrade to Pro</PriceCardAction>
        </PriceCard>
        <PriceCard>
          <PriceCardHeader name="Team" />
          <PriceCardAmount period={price.team.period} price={price.team.price} />
          <PriceCardNote>{price.team.note}</PriceCardNote>
          <PriceCardFeatures features={["Everything in Pro", "Shared presets", "One invoice for the team"]} />
          <PriceCardAction>Choose Team</PriceCardAction>
        </PriceCard>
      </div>
    </div>
  );
}
