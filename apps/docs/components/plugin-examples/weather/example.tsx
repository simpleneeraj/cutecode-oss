"use client";

import { Calendar, ViewKind } from "@cutecode/calendar/calendar";

import { pluginExampleDate, pluginExampleEvents } from "../example-events";
import { useExampleEvents } from "../use-example-events";
import { TemperatureUnit, weather } from "./index";

type WeatherExampleProps = {
  variant?: TemperatureUnit;
};

const unitPlugins = {
  [TemperatureUnit.Celsius]: [weather({ unit: TemperatureUnit.Celsius })],
  [TemperatureUnit.Fahrenheit]: [weather({ unit: TemperatureUnit.Fahrenheit })],
};

function WeatherExample({
  variant = TemperatureUnit.Celsius,
}: WeatherExampleProps) {
  const handlers = useExampleEvents(pluginExampleEvents);

  return (
    <Calendar
      {...handlers}
      key={variant}
      defaultDate={pluginExampleDate}
      defaultView={ViewKind.Week}
      plugins={unitPlugins[variant]}
      startTime="07:00"
    />
  );
}

export { WeatherExample };
