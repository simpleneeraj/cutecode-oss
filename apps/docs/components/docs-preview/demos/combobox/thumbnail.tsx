"use client";

import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from "@cutecode/ui/components/combobox";

const fruits = ["Apple", "Banana", "Cherry", "Grape", "Mango"];

export function ComboboxThumbnail() {
  return (
    <Combobox items={fruits}>
      <ComboboxInput placeholder="Search fruit" />
      <ComboboxPopup>
        <ComboboxEmpty>No fruit found.</ComboboxEmpty>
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
