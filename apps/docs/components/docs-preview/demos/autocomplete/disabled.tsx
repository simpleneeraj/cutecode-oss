"use client";

import { Autocomplete, AutocompleteInput } from "@cutecode/ui/components/autocomplete";

export function AutocompleteDisabled() {
  return (
    <Autocomplete disabled items={["Apple"]}>
      <AutocompleteInput aria-label="Fruit" placeholder="Search fruit" />
    </Autocomplete>
  );
}
