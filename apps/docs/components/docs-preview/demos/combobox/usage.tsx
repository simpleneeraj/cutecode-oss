"use client";

import {
  Combobox,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from "@cutecode/ui/components/combobox";

const fruits = ["Apple", "Banana", "Cherry"];

export function ComboboxUsage() {
  return (
    <Combobox items={fruits}>
      <ComboboxInput placeholder="Search fruit" />
      <ComboboxPopup>
        <ComboboxList>
          {(fruit: string) => (
            <ComboboxItem key={fruit} value={fruit}>
              {fruit}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  );
}
