"use client";

import {
  Autocomplete,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
} from "@cutecode/ui/components/autocomplete";
import { MagnifierIcon } from "@solar-icons/react/linear/magnifier";

const cities = ["Berlin", "Lisbon", "Madrid", "Oslo", "Paris", "Rome"];

export function AutocompleteButtons() {
  return (
    <Autocomplete items={cities}>
      <AutocompleteInput
        aria-label="City"
        placeholder="Find a city"
        showClear
        showTrigger
        startAddon={<MagnifierIcon />}
      />
      <AutocompletePopup>
        <AutocompleteList>
          {(city: string) => (
            <AutocompleteItem key={city} value={city}>
              {city}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompletePopup>
    </Autocomplete>
  );
}
