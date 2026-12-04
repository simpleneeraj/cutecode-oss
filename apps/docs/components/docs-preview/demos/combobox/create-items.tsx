"use client";

import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  createComboboxItems,
} from "@cutecode/ui/components/combobox";

type Country = { code: string; name: string };

const countries = createComboboxItems<Country, string>(
  [
    { code: "in", name: "India" },
    { code: "jp", name: "Japan" },
    { code: "nl", name: "Netherlands" },
    { code: "us", name: "United States" },
  ],
  { getValue: (country) => country.code, getLabel: (country) => country.name },
);

export function ComboboxCreateItems() {
  return (
    <Combobox items={countries}>
      <ComboboxInput aria-label="Country" placeholder="Netherlands" />
      <ComboboxPopup>
        <ComboboxEmpty>No countries found.</ComboboxEmpty>
        <ComboboxList>
          {(country: Country) => (
            <ComboboxItem key={country.code} value={country.code}>
              {country.name}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  );
}
