import {
  PriceCard,
  PriceCardAction,
  PriceCardAmount,
  PriceCardFeatures,
  PriceCardHeader,
} from "@cutecode/ui/tactile/price-card";

export function PriceCardUsage() {
  return (
    <PriceCard>
      <PriceCardHeader name="Free" />
      <PriceCardAmount period="per month" price="$0" />
      <PriceCardFeatures features={["Three exports a day", "Standard presets"]} />
      <PriceCardAction>Start free</PriceCardAction>
    </PriceCard>
  );
}
