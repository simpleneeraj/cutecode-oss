"use client";

import {
  Autocomplete,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
} from "@cutecode/ui/components/autocomplete";
import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { MapPointIcon } from "@solar-icons/react/linear/map-point";
import { autocompleteAddressStyles } from "./address.style";

const styles = autocompleteAddressStyles();

type Address = {
  value: string;
  label: string;
  area: string;
};

const addresses: Address[] = [
  { value: "market-st", label: "1455 Market Street", area: "San Francisco, CA 94103" },
  { value: "mission-st", label: "2100 Mission Street", area: "San Francisco, CA 94110" },
  { value: "valencia-st", label: "580 Valencia Street", area: "San Francisco, CA 94110" },
  { value: "broadway", label: "1 Broadway", area: "Cambridge, MA 02142" },
  { value: "pike-st", label: "1500 Pike Place", area: "Seattle, WA 98101" },
  { value: "congress-ave", label: "600 Congress Avenue", area: "Austin, TX 78701" },
];

function AddressRow({ address }: { address: Address }) {
  return (
    <span className={styles.address()}>
      <span className={styles.street()}>{address.label}</span>
      <span className={styles.area()}>{address.area}</span>
    </span>
  );
}

export function AutocompleteAddress() {
  return (
    <div className={styles.root()}>
      <Field className={styles.field()}>
        <FieldLabel>Shipping address</FieldLabel>
        <Autocomplete items={addresses}>
          <AutocompleteInput
            autoComplete="off"
            placeholder="Start typing your street"
            showClear
            startAddon={<MapPointIcon aria-hidden="true" />}
          />
          <AutocompletePopup>
            <AutocompleteEmpty>No match. You can still type the full address.</AutocompleteEmpty>
            <AutocompleteList>
              {(address: Address) => (
                <AutocompleteItem key={address.value} value={address}>
                  <AddressRow address={address} />
                </AutocompleteItem>
              )}
            </AutocompleteList>
          </AutocompletePopup>
        </Autocomplete>
        <FieldDescription>Pick a suggestion or type the address yourself.</FieldDescription>
      </Field>
    </div>
  );
}
