"use client";

import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@cutecode/ui/components/number-field";
import { useState } from "react";

import { numberFieldQuantityStyles } from "./quantity.style";

type CartItem = {
  id: string;
  name: string;
  detail: string;
  price: number;
};

type Quantities = Record<string, number | null>;

const cartItems: CartItem[] = [
  { id: "tote", name: "Linen tote bag", detail: "Natural, one size", price: 24 },
  { id: "mug", name: "Stoneware mug", detail: "Sage, 350 ml", price: 18 },
];

const quantityLimits = { min: 1, max: 10 };

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const styles = numberFieldQuantityStyles();

function sumSubtotal(quantities: Quantities) {
  return cartItems.reduce((total, item) => total + item.price * (quantities[item.id] ?? 0), 0);
}

type CartLineProps = {
  item: CartItem;
  quantity: number | null;
  onQuantityChange: (quantity: number | null) => void;
};

function CartLine({ item, quantity, onQuantityChange }: CartLineProps) {
  return (
    <div className={styles.line()}>
      <div className={styles.details()}>
        <span className={styles.name()}>{item.name}</span>
        <span className={styles.meta()}>
          {item.detail}, {dollars.format(item.price)} each
        </span>
      </div>
      <NumberField
        className={styles.stepper()}
        max={quantityLimits.max}
        min={quantityLimits.min}
        onValueChange={onQuantityChange}
        size="sm"
        value={quantity}
      >
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput aria-label={`Quantity of ${item.name}`} />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
    </div>
  );
}

export function NumberFieldQuantity() {
  const [quantities, setQuantities] = useState<Quantities>({ tote: 1, mug: 2 });

  function changeQuantity(id: string, quantity: number | null) {
    setQuantities((current) => ({ ...current, [id]: quantity }));
  }

  return (
    <div className={styles.cart()}>
      {cartItems.map((item) => (
        <CartLine
          item={item}
          key={item.id}
          onQuantityChange={(quantity) => changeQuantity(item.id, quantity)}
          quantity={quantities[item.id] ?? null}
        />
      ))}
      <div className={styles.summary()}>
        <span className={styles.label()}>Subtotal</span>
        <span className={styles.total()}>{dollars.format(sumSubtotal(quantities))}</span>
      </div>
    </div>
  );
}
