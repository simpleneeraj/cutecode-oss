"use client";

import { Badge } from "@cutecode/ui/components/badge";
import { Button } from "@cutecode/ui/components/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@cutecode/ui/components/empty";
import {
  Sheet,
  SheetClose,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from "@cutecode/ui/components/sheet";
import { AddIcon } from "@solar-icons/react/linear/add";
import { CartLarge2Icon } from "@solar-icons/react/linear/cart-large-2";
import { MinusIcon } from "@solar-icons/react/linear/minus";
import { useState } from "react";
import { sheetCartStyles } from "./cart.style";

const styles = sheetCartStyles();

type CartItem = { id: string; name: string; detail: string; price: number; quantity: number };

const firstItems: CartItem[] = [
  { id: "shirt", name: "Linen shirt", detail: "Sand, size M", price: 64, quantity: 1 },
  { id: "tote", name: "Canvas tote bag", detail: "Natural", price: 18, quantity: 2 },
  { id: "socks", name: "Merino crew socks, 3 pack", detail: "Charcoal, size L", price: 24, quantity: 1 },
];

const shipping = 6;

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function countItems(items: CartItem[]) {
  return items.reduce((total, item) => total + item.quantity, 0);
}

function sumItems(items: CartItem[]) {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
}

function changeQuantity(items: CartItem[], id: string, change: number) {
  return items
    .map((item) => (item.id === id ? { ...item, quantity: item.quantity + change } : item))
    .filter((item) => item.quantity > 0);
}

function CartTotals({ items }: { items: CartItem[] }) {
  const subtotal = sumItems(items);
  return (
    <div className={styles.totals()}>
      <div className={styles.totalRow()}>
        <span>Subtotal</span>
        <span className={styles.amount()}>{money.format(subtotal)}</span>
      </div>
      <div className={styles.totalRow()}>
        <span>Shipping</span>
        <span className={styles.amount()}>{money.format(shipping)}</span>
      </div>
      <div className={styles.grandTotalRow()}>
        <span>Total</span>
        <span className={styles.amount()}>{money.format(subtotal + shipping)}</span>
      </div>
    </div>
  );
}

function EmptyCart({ onRestore }: { onRestore: () => void }) {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <CartLarge2Icon aria-hidden="true" />
        </EmptyMedia>
        <EmptyTitle>Your cart is empty</EmptyTitle>
        <EmptyDescription>Add something you like and it shows up here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={onRestore} variant="gray">
          Restore items
        </Button>
      </EmptyContent>
    </Empty>
  );
}

export function SheetCart() {
  const [items, setItems] = useState(firstItems);
  const itemCount = countItems(items);
  const hasItems = itemCount > 0;
  const isEmpty = !hasItems;

  function updateQuantity(id: string, change: number) {
    setItems((current) => changeQuantity(current, id, change));
  }

  return (
    <Sheet>
      <SheetTrigger render={<Button variant="gray" />}>
        <CartLarge2Icon aria-hidden="true" />
        Cart
        <Badge variant="info">{itemCount}</Badge>
      </SheetTrigger>
      <SheetPopup>
        <SheetHeader>
          <SheetTitle>Your cart</SheetTitle>
          <SheetDescription>
            {itemCount} {itemCount === 1 ? "item" : "items"}, free returns for 30 days.
          </SheetDescription>
        </SheetHeader>
        <SheetPanel className={styles.body()}>
          {isEmpty && <EmptyCart onRestore={() => setItems(firstItems)} />}
          {hasItems && (
            <ul className={styles.items()}>
              {items.map((item) => (
                <li className={styles.item()} key={item.id}>
                  <div className={styles.itemText()}>
                    <span className={styles.itemName()}>{item.name}</span>
                    <span className={styles.itemMeta()}>
                      {item.detail}, {money.format(item.price)}
                    </span>
                  </div>
                  <div className={styles.stepper()}>
                    <Button
                      aria-label={`Remove one ${item.name}`}
                      onClick={() => updateQuantity(item.id, -1)}
                      size="icon-sm"
                      variant="gray"
                    >
                      <MinusIcon aria-hidden="true" />
                    </Button>
                    <span className={styles.quantity()}>{item.quantity}</span>
                    <Button
                      aria-label={`Add one ${item.name}`}
                      onClick={() => updateQuantity(item.id, 1)}
                      size="icon-sm"
                      variant="gray"
                    >
                      <AddIcon aria-hidden="true" />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {hasItems && <CartTotals items={items} />}
        </SheetPanel>
        <SheetFooter>
          <SheetClose render={<Button variant="gray" />}>Keep shopping</SheetClose>
          <Button disabled={isEmpty}>Check out</Button>
        </SheetFooter>
      </SheetPopup>
    </Sheet>
  );
}
