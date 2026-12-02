import {
  PriceCard,
  PriceCardAction,
  PriceCardAmount,
  PriceCardHeader,
} from "@cutecode/ui/tactile/price-card";

export function PriceCardThumbnail() {
  return (
    <PriceCard isFeatured>
      <PriceCardHeader badge="Popular" name="Pro" />
      <PriceCardAmount period="per month" price="$6" />
      <PriceCardAction isFeatured>Upgrade</PriceCardAction>
    </PriceCard>
  );
}
