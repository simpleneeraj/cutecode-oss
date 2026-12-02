import {
  PriceCard,
  PriceCardAction,
  PriceCardAmount,
  PriceCardFeatures,
  PriceCardHeader,
  PriceCardNote,
} from "@cutecode/ui/tactile/price-card";

export function PriceCardPreview() {
  return (
    <PriceCard>
      <PriceCardHeader name="Free" />
      <PriceCardAmount period="per month" price="$0" />
      <PriceCardNote>For personal projects.</PriceCardNote>
      <PriceCardFeatures features={["Three exports a day", "Standard presets"]} />
      <PriceCardAction>Start free</PriceCardAction>
    </PriceCard>
  );
}
