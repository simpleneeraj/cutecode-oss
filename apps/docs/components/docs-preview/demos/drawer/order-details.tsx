"use client";

import { Badge } from "@cutecode/ui/components/badge";
import { Button } from "@cutecode/ui/components/button";
import {
  Drawer,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerPosition,
  DrawerPrimitive,
  DrawerTitle,
} from "@cutecode/ui/components/drawer";
import { DeliveryIcon } from "@solar-icons/react/linear/delivery";

import { drawerOrderDetailsStyles } from "./order-details.style";

const orderItems = [
  { id: "shirt", name: "Linen shirt", detail: "Sand, size M, qty 1", price: 64 },
  { id: "tote", name: "Canvas tote bag", detail: "Natural, qty 2", price: 36 },
  { id: "socks", name: "Merino crew socks, 3 pack", detail: "Charcoal, size L, qty 1", price: 24 },
];

const shipping = 6;
const tax = 9.92;
const subtotal = orderItems.reduce((total, item) => total + item.price, 0);
const orderTotal = subtotal + shipping + tax;

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const styles = drawerOrderDetailsStyles();

function OrderItems() {
  return (
    <ul className={styles.items()}>
      {orderItems.map((item) => (
        <li className={styles.item()} key={item.id}>
          <div className={styles.itemText()}>
            <span className={styles.itemName()}>{item.name}</span>
            <span className={styles.itemMeta()}>{item.detail}</span>
          </div>
          <span className={styles.amount()}>{money.format(item.price)}</span>
        </li>
      ))}
    </ul>
  );
}

function OrderTotals() {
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
      <div className={styles.totalRow()}>
        <span>Tax</span>
        <span className={styles.amount()}>{money.format(tax)}</span>
      </div>
      <div className={styles.grandTotalRow()}>
        <span>Total</span>
        <span>{money.format(orderTotal)}</span>
      </div>
    </div>
  );
}

export function DrawerOrderDetails() {
  return (
    <Drawer position={DrawerPosition.Right}>
      <DrawerPrimitive.Trigger render={<Button variant="gray" />}>View order #4821</DrawerPrimitive.Trigger>
      <DrawerPopup>
        <DrawerHeader>
          <DrawerTitle>Order #4821</DrawerTitle>
          <DrawerDescription render={<div className={styles.status()} />}>
            <Badge variant="info">Shipped</Badge>
            <span>Placed on 28 November</span>
          </DrawerDescription>
        </DrawerHeader>
        <DrawerPanel className={styles.body()}>
          <section className={styles.section()}>
            <h3 className={styles.heading()}>Items</h3>
            <OrderItems />
            <OrderTotals />
          </section>
          <section className={styles.section()}>
            <h3 className={styles.heading()}>Ship to</h3>
            <address className={styles.address()}>
              Ana Ribeiro
              <br />
              Rua das Flores 28, 2nd floor
              <br />
              1200-195 Lisbon, Portugal
            </address>
          </section>
        </DrawerPanel>
        <DrawerFooter>
          <Button variant="gray">Return items</Button>
          <Button>
            <DeliveryIcon aria-hidden="true" />
            Track package
          </Button>
        </DrawerFooter>
      </DrawerPopup>
    </Drawer>
  );
}
