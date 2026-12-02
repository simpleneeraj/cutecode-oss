"use client";

import {
  Autocomplete,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
} from "@cutecode/ui/components/autocomplete";

const groups = [
  { value: "Fruit", items: ["Apple", "Banana", "Cherry"] },
  { value: "Vegetables", items: ["Carrot", "Leek", "Spinach"] },
];

export function AutocompleteGroups() {
  return (
    <Autocomplete items={groups}>
      <AutocompleteInput aria-label="Food" placeholder="Search food" />
      <AutocompletePopup>
        <AutocompleteList>
          {(group: (typeof groups)[number]) => (
            <AutocompleteGroup items={group.items} key={group.value}>
              <AutocompleteGroupLabel>{group.value}</AutocompleteGroupLabel>
              {group.items.map((item) => (
                <AutocompleteItem key={item} value={item}>
                  {item}
                </AutocompleteItem>
              ))}
            </AutocompleteGroup>
          )}
        </AutocompleteList>
      </AutocompletePopup>
    </Autocomplete>
  );
}
