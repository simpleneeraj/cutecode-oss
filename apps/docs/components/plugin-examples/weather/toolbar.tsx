"use client";

import type { PluginSlotProps } from "@cutecode/calendar/plugins";
import { Button } from "@cutecode/ui/components/button";

import {
  TemperatureUnit,
  useWeather,
  weatherStoreOf,
  type WeatherSettings,
} from "./store";
import { weatherStyles } from "./style";

const styles = weatherStyles();

const nextUnit: Record<TemperatureUnit, TemperatureUnit> = {
  [TemperatureUnit.Celsius]: TemperatureUnit.Fahrenheit,
  [TemperatureUnit.Fahrenheit]: TemperatureUnit.Celsius,
};

function UnitToggle({ context }: PluginSlotProps<WeatherSettings>) {
  const weather = useWeather(context);
  const switchUnit = () =>
    weatherStoreOf(context).update({ unit: nextUnit[weather.unit] });

  return (
    <Button
      aria-label={context.t("unit")}
      className={styles.unitToggle()}
      onClick={switchUnit}
      size="sm"
      variant="outline"
    >
      {context.t(weather.unit)}
    </Button>
  );
}

export default UnitToggle;
