"use client";

import {
  Combobox,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from "@cutecode/ui/components/combobox";
import { EarthIcon } from "@solar-icons/react/linear/earth";
import { comboboxCountryStyles } from "./country.style";

const styles = comboboxCountryStyles();

type Region = { label: string; items: string[] };

const regions: Region[] = [
  { label: "Americas", items: ["Brazil", "Canada", "Mexico", "United States"] },
  { label: "Europe", items: ["France", "Germany", "Netherlands", "Spain", "United Kingdom"] },
  { label: "Asia Pacific", items: ["Australia", "India", "Japan", "Singapore"] },
];

export function ComboboxCountry() {
  return (
    <div className={styles.root()}>
      <Combobox items={regions}>
        <ComboboxInput
          aria-label="Shipping country"
          placeholder="Netherlands"
          showClear
          startAddon={<EarthIcon aria-hidden="true" />}
        />
        <ComboboxPopup>
          <ComboboxEmpty>No shipping to that country yet.</ComboboxEmpty>
          <ComboboxList>
            {(region: Region) => (
              <ComboboxGroup items={region.items} key={region.label}>
                <ComboboxGroupLabel>{region.label}</ComboboxGroupLabel>
                <ComboboxCollection>
                  {(country: string) => (
                    <ComboboxItem key={country} value={country}>
                      {country}
                    </ComboboxItem>
                  )}
                </ComboboxCollection>
              </ComboboxGroup>
            )}
          </ComboboxList>
        </ComboboxPopup>
      </Combobox>
    </div>
  );
}
