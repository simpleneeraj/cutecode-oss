import { PriceCard, PriceCardAction, PriceCardAmount, PriceCardHeader } from "@cutecode/ui/tactile/price-card";
import Link from "next/link";

export function PriceCardLink() {
  return (
    <PriceCard>
      <PriceCardHeader name="Team" />
      <PriceCardAmount period="per seat" price="$12" />
      <PriceCardAction render={<Link href="/docs" />}>Read the docs</PriceCardAction>
    </PriceCard>
  );
}
