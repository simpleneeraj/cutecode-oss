import { Autocomplete, AutocompleteInput } from "@cutecode/ui/components/autocomplete";
import { MagnifierIcon } from "@solar-icons/react/linear/magnifier";

export function AutocompleteThumbnail() {
  return (
    <Autocomplete items={["Apple"]}>
      <AutocompleteInput aria-label="Fruit" placeholder="Search fruit" startAddon={<MagnifierIcon />} />
    </Autocomplete>
  );
}
