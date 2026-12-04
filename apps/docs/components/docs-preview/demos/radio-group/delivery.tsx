"use client";

import { Fieldset, FieldsetLegend } from "@cutecode/ui/components/fieldset";
import { Label } from "@cutecode/ui/components/label";
import { Radio, RadioGroup } from "@cutecode/ui/components/radio-group";
import { BoxIcon } from "@solar-icons/react/linear/box";
import { DeliveryIcon } from "@solar-icons/react/linear/delivery";
import { RocketIcon } from "@solar-icons/react/linear/rocket";
import { useState } from "react";

import { radioGroupDeliveryStyles } from "./delivery.style";

enum Delivery {
  Standard = "standard",
  Express = "express",
  NextDay = "next-day",
}

type DeliveryOption = {
  value: Delivery;
  name: string;
  arrival: string;
  price: number;
  Icon: typeof BoxIcon;
};

const subtotal = 58;

const deliveryOptions: DeliveryOption[] = [
  { value: Delivery.Standard, name: "Standard", arrival: "Arrives Dec 11 to 13", price: 0, Icon: BoxIcon },
  { value: Delivery.Express, name: "Express", arrival: "Arrives Dec 8", price: 9, Icon: DeliveryIcon },
  { value: Delivery.NextDay, name: "Next day", arrival: "Arrives tomorrow by 9 PM", price: 19, Icon: RocketIcon },
];

const styles = radioGroupDeliveryStyles();

function formatPrice(price: number) {
  if (price === 0) {
    return "Free";
  }
  return `$${price.toFixed(2)}`;
}

function DeliveryRow({ option }: { option: DeliveryOption }) {
  return (
    <Label className={styles.option()}>
      <Radio value={option.value} />
      <option.Icon aria-hidden="true" className={styles.icon()} />
      <span className={styles.text()}>
        <span className={styles.name()}>{option.name}</span>
        <span className={styles.arrival()}>{option.arrival}</span>
      </span>
      <span className={styles.price()}>{formatPrice(option.price)}</span>
    </Label>
  );
}

export function RadioGroupDelivery() {
  const [delivery, setDelivery] = useState(deliveryOptions[0]);

  function selectDelivery(value: unknown) {
    const option = deliveryOptions.find((item) => item.value === value);
    if (option) {
      setDelivery(option);
    }
  }

  return (
    <div className={styles.root()}>
      <Fieldset
        className={styles.group()}
        render={<RadioGroup onValueChange={selectDelivery} value={delivery.value} />}
      >
        <FieldsetLegend>Delivery</FieldsetLegend>
        {deliveryOptions.map((option) => (
          <DeliveryRow key={option.value} option={option} />
        ))}
      </Fieldset>
      <p className={styles.total()}>
        Total
        <span className={styles.totalAmount()}>{formatPrice(subtotal + delivery.price)}</span>
      </p>
    </div>
  );
}
