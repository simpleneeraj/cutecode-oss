"use client";

import {
  Combobox,
  ComboboxCollection,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from "@cutecode/ui/components/combobox";

type FoodGroup = { label: string; items: string[] };

const groups: FoodGroup[] = [
  { label: "Fruit", items: ["Apple", "Banana"] },
  { label: "Vegetables", items: ["Carrot", "Leek"] },
];

export function ComboboxGroups() {
  return (
    <Combobox items={groups}>
      <ComboboxInput placeholder="Search food" />
      <ComboboxPopup>
        <ComboboxList>
          {(group: FoodGroup) => (
            <ComboboxGroup items={group.items} key={group.label}>
              <ComboboxGroupLabel>{group.label}</ComboboxGroupLabel>
              <ComboboxCollection>
                {(food: string) => (
                  <ComboboxItem key={food} value={food}>
                    {food}
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  );
}
