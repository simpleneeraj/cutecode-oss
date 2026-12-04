"use client";

import { Group, GroupText } from "@cutecode/ui/components/group";
import { Input } from "@cutecode/ui/components/input";
import { useState } from "react";

import { groupPriceStyles } from "./price.style";

const styles = groupPriceStyles();

export function GroupPrice() {
  const [price, setPrice] = useState("6.00");

  return (
    <Group className={styles.group()}>
      <GroupText>$</GroupText>
      <Input
        aria-label="Monthly price"
        className={styles.input()}
        inputMode="decimal"
        onValueChange={setPrice}
        placeholder="6.00"
        type="text"
        value={price}
      />
      <GroupText>USD a month</GroupText>
    </Group>
  );
}
