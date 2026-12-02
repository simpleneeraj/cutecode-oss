"use client";

import { Combobox, ComboboxInput } from "@cutecode/ui/components/combobox";

const fruits = ["Apple", "Banana"];

export function ComboboxDisabled() {
  return (
    <Combobox disabled items={fruits}>
      <ComboboxInput placeholder="Search fruit" />
    </Combobox>
  );
}
