"use client";

import { Badge } from "@cutecode/ui/components/badge";
import { Button } from "@cutecode/ui/components/button";
import { Checkbox } from "@cutecode/ui/components/checkbox";
import { CheckboxGroup } from "@cutecode/ui/components/checkbox-group";
import {
  Drawer,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerPrimitive,
  DrawerTitle,
} from "@cutecode/ui/components/drawer";
import { Fieldset, FieldsetLegend } from "@cutecode/ui/components/fieldset";
import { Label } from "@cutecode/ui/components/label";
import { Slider, SliderValue } from "@cutecode/ui/components/slider";
import { ToggleGroup, ToggleGroupItem } from "@cutecode/ui/components/toggle-group";
import { Tuning2Icon } from "@solar-icons/react/linear/tuning-2";
import { useState } from "react";

import { drawerFiltersStyles } from "./filters.style";

enum Bedrooms {
  Any = "any",
  One = "one",
  Two = "two",
  Three = "three",
  FourOrMore = "four-or-more",
}

enum Amenity {
  Wifi = "wifi",
  Kitchen = "kitchen",
  Parking = "parking",
  Washer = "washer",
}

type StayFilters = {
  price: readonly number[];
  bedrooms: Bedrooms;
  amenities: string[];
};

const bedroomOptions = [
  { value: Bedrooms.Any, label: "Any" },
  { value: Bedrooms.One, label: "1" },
  { value: Bedrooms.Two, label: "2" },
  { value: Bedrooms.Three, label: "3" },
  { value: Bedrooms.FourOrMore, label: "4+" },
];

const amenityOptions = [
  { value: Amenity.Wifi, label: "Wifi" },
  { value: Amenity.Kitchen, label: "Kitchen" },
  { value: Amenity.Parking, label: "Free parking" },
  { value: Amenity.Washer, label: "Washer" },
];

const defaultFilters: StayFilters = { price: [80, 240], bedrooms: Bedrooms.Any, amenities: [] };

const priceFormat: Intl.NumberFormatOptions = { style: "currency", currency: "USD", maximumFractionDigits: 0 };

const styles = drawerFiltersStyles();

function countActiveFilters(filters: StayFilters) {
  const isPriceChanged = filters.price.some((value, index) => value !== defaultFilters.price[index]);
  const isBedroomsChanged = filters.bedrooms !== Bedrooms.Any;
  return Number(isPriceChanged) + Number(isBedroomsChanged) + filters.amenities.length;
}

function readBedrooms(values: string[]) {
  return bedroomOptions.find((option) => option.value === values[0])?.value ?? Bedrooms.Any;
}

function labelPriceThumb(index: number) {
  return index === 0 ? "Lowest price per night" : "Highest price per night";
}

export function DrawerFilters() {
  const [filters, setFilters] = useState(defaultFilters);
  const activeCount = countActiveFilters(filters);
  const hasActiveFilters = activeCount > 0;

  function changePrice(value: number | readonly number[]) {
    const isSingleValue = typeof value === "number";
    if (isSingleValue) {
      return;
    }
    setFilters({ ...filters, price: value });
  }

  return (
    <Drawer>
      <DrawerPrimitive.Trigger render={<Button variant="gray" />}>
        <Tuning2Icon aria-hidden="true" />
        Filters
        {hasActiveFilters && <Badge>{activeCount}</Badge>}
      </DrawerPrimitive.Trigger>
      <DrawerPopup>
        <DrawerHeader>
          <DrawerTitle>Filters</DrawerTitle>
          <DrawerDescription>Narrow the stays in Lisbon for 12 to 15 March.</DrawerDescription>
        </DrawerHeader>
        <DrawerPanel className={styles.body()}>
          <Fieldset>
            <FieldsetLegend>Price per night</FieldsetLegend>
            <Slider
              format={priceFormat}
              getAriaLabel={labelPriceThumb}
              max={500}
              min={20}
              onValueChange={changePrice}
              step={10}
              value={filters.price}
            >
              <SliderValue className={styles.priceValue()} />
            </Slider>
          </Fieldset>
          <Fieldset>
            <FieldsetLegend>Bedrooms</FieldsetLegend>
            <div className={styles.strip()}>
              <ToggleGroup
                onValueChange={(values) => setFilters({ ...filters, bedrooms: readBedrooms(values) })}
                value={[filters.bedrooms]}
              >
                {bedroomOptions.map((option) => (
                  <ToggleGroupItem key={option.value} value={option.value}>
                    {option.label}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
          </Fieldset>
          <Fieldset>
            <FieldsetLegend>Amenities</FieldsetLegend>
            <CheckboxGroup
              onValueChange={(amenities) => setFilters({ ...filters, amenities })}
              value={filters.amenities}
            >
              {amenityOptions.map((option) => (
                <Label key={option.value}>
                  <Checkbox value={option.value} />
                  {option.label}
                </Label>
              ))}
            </CheckboxGroup>
          </Fieldset>
        </DrawerPanel>
        <DrawerFooter>
          <Button disabled={!hasActiveFilters} onClick={() => setFilters(defaultFilters)} variant="gray">
            Clear all
          </Button>
          <DrawerPrimitive.Close render={<Button />}>Show stays</DrawerPrimitive.Close>
        </DrawerFooter>
      </DrawerPopup>
    </Drawer>
  );
}
