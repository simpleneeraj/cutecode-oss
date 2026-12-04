import {
  PriceCard,
  PriceCardAction,
  PriceCardAmount,
  PriceCardFeatures,
  PriceCardHeader,
  PriceCardNote,
} from "@cutecode/ui/tactile/price-card";

export function PriceCardFeatured() {
  return (
    <PriceCard isFeatured>
      <PriceCardHeader badge="Popular" name="Pro" />
      <PriceCardAmount period="per month" price="$6" />
      <PriceCardNote>Billed every month. Cancel any time.</PriceCardNote>
      <PriceCardFeatures features={["Unlimited exports", "All presets", "Priority support"]} />
      <PriceCardAction isFeatured>Upgrade</PriceCardAction>
    </PriceCard>
  );
}
