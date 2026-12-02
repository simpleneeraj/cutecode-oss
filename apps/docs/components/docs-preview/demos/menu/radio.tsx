"use client";

import { Button } from "@cutecode/ui/components/button";
import { Menu, MenuPopup, MenuRadioGroup, MenuRadioItem, MenuTrigger } from "@cutecode/ui/components/menu";
import { useState } from "react";

export function MenuRadio() {
  const [sort, setSort] = useState("name");

  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" />}>Sort by</MenuTrigger>
      <MenuPopup>
        <MenuRadioGroup onValueChange={(value) => setSort(String(value))} value={sort}>
          <MenuRadioItem value="name">Name</MenuRadioItem>
          <MenuRadioItem value="date">Date</MenuRadioItem>
          <MenuRadioItem value="size">Size</MenuRadioItem>
        </MenuRadioGroup>
      </MenuPopup>
    </Menu>
  );
}
