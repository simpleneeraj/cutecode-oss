"use client";

import {
  Combobox,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from "@cutecode/ui/components/combobox";
import { MagnifierIcon } from "@solar-icons/react/linear/magnifier";

const fruits = ["Apple", "Banana", "Cherry"];

export function ComboboxClear() {
  return (
    <Combobox defaultValue="Apple" items={fruits}>
      <ComboboxInput placeholder="Search fruit" showClear showTrigger={false} startAddon={<MagnifierIcon />} />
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
