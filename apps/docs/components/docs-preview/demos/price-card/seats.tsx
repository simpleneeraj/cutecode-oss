"use client";

import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@cutecode/ui/components/number-field";
import {
  PriceCard,
  PriceCardAction,
  PriceCardAmount,
  PriceCardFeatures,
  PriceCardHeader,
  PriceCardNote,
} from "@cutecode/ui/tactile/price-card";
import { useState } from "react";

const seatPrice = 12;
const seatLimits = { min: 2, max: 50 };

export function PriceCardSeats() {
  const [seats, setSeats] = useState(5);

  function changeSeats(value: number | null) {
    setSeats(value ?? seatLimits.min);
  }

  return (
    <PriceCard>
      <PriceCardHeader name="Team" />
      <PriceCardAmount period="per month" price={`$${seats * seatPrice}`} />
      <PriceCardNote>
        {seats} seats at ${seatPrice} each. Add or remove seats any time.
      </PriceCardNote>
      <NumberField max={seatLimits.max} min={seatLimits.min} onValueChange={changeSeats} value={seats}>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput aria-label="Seats" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <PriceCardFeatures features={["Everything in Pro", "Shared presets", "One invoice for the team"]} />
      <PriceCardAction>Buy {seats} seats</PriceCardAction>
    </PriceCard>
  );
}
