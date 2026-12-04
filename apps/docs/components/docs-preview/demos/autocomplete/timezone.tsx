"use client";

import {
  Autocomplete,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  AutocompleteStatus,
  useAutocompleteFilter,
} from "@cutecode/ui/components/autocomplete";
import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { GlobalIcon } from "@solar-icons/react/linear/global";
import { useState } from "react";
import { autocompleteTimezoneStyles } from "./timezone.style";

const styles = autocompleteTimezoneStyles();

const resultLimit = 5;

type Timezone = {
  value: string;
  label: string;
  offset: string;
};

const timezones: Timezone[] = [
  { value: "Pacific/Honolulu", label: "Honolulu", offset: "UTC-10" },
  { value: "America/Los_Angeles", label: "Los Angeles", offset: "UTC-8" },
  { value: "America/Denver", label: "Denver", offset: "UTC-7" },
  { value: "America/Chicago", label: "Chicago", offset: "UTC-6" },
  { value: "America/New_York", label: "New York", offset: "UTC-5" },
  { value: "America/Sao_Paulo", label: "Sao Paulo", offset: "UTC-3" },
  { value: "Europe/London", label: "London", offset: "UTC+0" },
  { value: "Europe/Lisbon", label: "Lisbon", offset: "UTC+0" },
  { value: "Europe/Berlin", label: "Berlin", offset: "UTC+1" },
  { value: "Europe/Paris", label: "Paris", offset: "UTC+1" },
  { value: "Africa/Lagos", label: "Lagos", offset: "UTC+1" },
  { value: "Africa/Cairo", label: "Cairo", offset: "UTC+2" },
  { value: "Europe/Istanbul", label: "Istanbul", offset: "UTC+3" },
  { value: "Asia/Dubai", label: "Dubai", offset: "UTC+4" },
  { value: "Asia/Kolkata", label: "Kolkata", offset: "UTC+5:30" },
  { value: "Asia/Singapore", label: "Singapore", offset: "UTC+8" },
  { value: "Asia/Tokyo", label: "Tokyo", offset: "UTC+9" },
  { value: "Australia/Sydney", label: "Sydney", offset: "UTC+10" },
  { value: "Pacific/Auckland", label: "Auckland", offset: "UTC+12" },
];

function describeResults(matchCount: number) {
  const fitsInList = matchCount <= resultLimit;
  if (fitsInList) {
    return "";
  }
  return `Showing ${resultLimit} of ${matchCount} time zones. Keep typing to narrow it down.`;
}

function TimezoneRow({ timezone }: { timezone: Timezone }) {
  return (
    <span className={styles.zone()}>
      <span className={styles.city()}>{timezone.label}</span>
      <span className={styles.offset()}>{timezone.offset}</span>
    </span>
  );
}

export function AutocompleteTimezone() {
  const [query, setQuery] = useState("");
  const { contains } = useAutocompleteFilter({ sensitivity: "base" });
  const matchCount = timezones.filter((timezone) => contains(timezone.label, query)).length;

  return (
    <div className={styles.root()}>
      <Field className={styles.field()}>
        <FieldLabel>Time zone</FieldLabel>
        <Autocomplete items={timezones} limit={resultLimit} onValueChange={setQuery} openOnInputClick value={query}>
          <AutocompleteInput placeholder="Search a city" showTrigger startAddon={<GlobalIcon aria-hidden="true" />} />
          <AutocompletePopup>
            <AutocompleteEmpty>No time zone for that city.</AutocompleteEmpty>
            <AutocompleteList>
              {(timezone: Timezone) => (
                <AutocompleteItem key={timezone.value} value={timezone}>
                  <TimezoneRow timezone={timezone} />
                </AutocompleteItem>
              )}
            </AutocompleteList>
            <AutocompleteStatus>{describeResults(matchCount)}</AutocompleteStatus>
          </AutocompletePopup>
        </Autocomplete>
      </Field>
    </div>
  );
}
