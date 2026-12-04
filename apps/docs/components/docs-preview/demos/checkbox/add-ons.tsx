"use client";

import { Checkbox } from "@cutecode/ui/components/checkbox";
import { Label } from "@cutecode/ui/components/label";
import { DeliveryIcon } from "@solar-icons/react/linear/delivery";
import { GiftIcon } from "@solar-icons/react/linear/gift";
import { ShieldCheckIcon } from "@solar-icons/react/linear/shield-check";
import { useState } from "react";

import { checkboxAddOnsStyles } from "./add-ons.style";

enum AddOn {
  GiftWrap = "gift-wrap",
  ExpressDelivery = "express-delivery",
  Protection = "protection",
}

const addOns = [
  { value: AddOn.GiftWrap, name: "Gift wrap", detail: "Recycled paper and a handwritten note.", price: 5, icon: GiftIcon },
  {
    value: AddOn.ExpressDelivery,
    name: "Express delivery",
    detail: "Arrives in 1 to 2 business days.",
    price: 12,
    icon: DeliveryIcon,
  },
  {
    value: AddOn.Protection,
    name: "Purchase protection",
    detail: "Free repair or replacement for 1 year.",
    price: 3,
    icon: ShieldCheckIcon,
  },
];

const subtotal = 48;
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const styles = checkboxAddOnsStyles();

export function CheckboxAddOns() {
  const [selected, setSelected] = useState([AddOn.ExpressDelivery]);
  const total = addOns.reduce((sum, addOn) => (selected.includes(addOn.value) ? sum + addOn.price : sum), subtotal);

  function toggleAddOn(value: AddOn, checked: boolean) {
    setSelected((current) => (checked ? [...current, value] : current.filter((item) => item !== value)));
  }

  return (
    <div className={styles.root()}>
      {addOns.map((addOn) => (
        <Label className={styles.option()} key={addOn.value}>
          <addOn.icon aria-hidden="true" className={styles.icon()} />
          <span className={styles.text()}>
            <span className={styles.name()}>{addOn.name}</span>
            <span className={styles.detail()}>{addOn.detail}</span>
          </span>
          <span className={styles.price()}>+{money.format(addOn.price)}</span>
          <Checkbox
            checked={selected.includes(addOn.value)}
            onCheckedChange={(checked) => toggleAddOn(addOn.value, checked)}
          />
        </Label>
      ))}
      <p className={styles.total()}>
        <span>Total</span>
        <span>{money.format(total)}</span>
      </p>
    </div>
  );
}
