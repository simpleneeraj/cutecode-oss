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

type Currency = { code: string; name: string };

const currencies = createComboboxItems<Currency, string>(
  [
    { code: "AUD", name: "Australian dollar" },
    { code: "EUR", name: "Euro" },
    { code: "GBP", name: "British pound" },
    { code: "INR", name: "Indian rupee" },
    { code: "JPY", name: "Japanese yen" },
    { code: "USD", name: "US dollar" },
  ],
  { getValue: (currency) => currency.code, getLabel: (currency) => currency.name },
);

export function ComboboxCreateItems() {
  return (
    <Combobox items={currencies}>
      <ComboboxInput aria-label="Billing currency" placeholder="Euro" />
      <ComboboxPopup>
        <ComboboxEmpty>No currencies match that.</ComboboxEmpty>
        <ComboboxList>
          {(currency: Currency) => (
            <ComboboxItem key={currency.code} value={currency.code}>
              {currency.name}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  );
}
