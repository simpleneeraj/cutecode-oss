"use client";

import {
  Autocomplete,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
} from "@cutecode/ui/components/autocomplete";
import { Fragment } from "react";

const tags = ["Design", "Docs", "Engineering", "Support"];

function TagAutocomplete({ size }: { size: "sm" | "default" | "lg" }) {
  return (
    <Autocomplete items={tags}>
      <AutocompleteInput aria-label={`Tag ${size}`} placeholder={size} size={size} />
      <AutocompletePopup>
        <AutocompleteList>
          {(tag: string) => (
            <AutocompleteItem key={tag} value={tag}>
              {tag}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompletePopup>
    </Autocomplete>
  );
}

export function AutocompleteSizes() {
  return (
    <Fragment>
      <TagAutocomplete size="sm" />
      <TagAutocomplete size="default" />
      <TagAutocomplete size="lg" />
    </Fragment>
  );
}
