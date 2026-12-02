"use client";

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxValue,
} from "@cutecode/ui/components/combobox";

const fruits = ["Apple", "Banana", "Cherry", "Grape", "Mango"];

export function ComboboxMultiple() {
  return (
    <Combobox defaultValue={["Apple", "Mango"]} items={fruits} multiple>
      <ComboboxChips>
        <ComboboxValue>
          {(selected: string[]) =>
            selected.map((fruit) => <ComboboxChip key={fruit}>{fruit}</ComboboxChip>)
          }
        </ComboboxValue>
        <ComboboxChipsInput placeholder="Add fruit" />
      </ComboboxChips>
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
