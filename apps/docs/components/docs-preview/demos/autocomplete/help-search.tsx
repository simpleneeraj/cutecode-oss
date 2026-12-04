"use client";

import {
  Autocomplete,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
} from "@cutecode/ui/components/autocomplete";
import { MagnifierIcon } from "@solar-icons/react/linear/magnifier";
import { autocompleteHelpSearchStyles } from "./help-search.style";

const styles = autocompleteHelpSearchStyles();

type SuggestionGroup = {
  value: string;
  items: string[];
};

const suggestionGroups: SuggestionGroup[] = [
  { value: "Recent searches", items: ["change billing email", "download invoices"] },
  {
    value: "Popular questions",
    items: [
      "cancel my subscription",
      "change my password",
      "export my data",
      "invite a teammate",
      "turn on two-factor sign in",
    ],
  },
];

export function AutocompleteHelpSearch() {
  return (
    <div className={styles.root()}>
      <Autocomplete items={suggestionGroups} mode="both" openOnInputClick>
        <AutocompleteInput
          aria-label="Search help articles"
          placeholder="Search help articles"
          showClear
          startAddon={<MagnifierIcon aria-hidden="true" />}
        />
        <AutocompletePopup>
          <AutocompleteEmpty>No suggestions. Try fewer words.</AutocompleteEmpty>
          <AutocompleteList>
            {(group: SuggestionGroup) => (
              <AutocompleteGroup items={group.items} key={group.value}>
                <AutocompleteGroupLabel>{group.value}</AutocompleteGroupLabel>
                {group.items.map((suggestion) => (
                  <AutocompleteItem key={suggestion} value={suggestion}>
                    <span className={styles.suggestion()}>{suggestion}</span>
                  </AutocompleteItem>
                ))}
              </AutocompleteGroup>
            )}
          </AutocompleteList>
        </AutocompletePopup>
      </Autocomplete>
    </div>
  );
}
