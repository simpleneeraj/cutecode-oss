"use client";

import type { DecorationProps } from "@cutecode/calendar/plugins";

import { skyIcons } from "./icon";
import type { WeatherMeta } from "./index";
import {
  dateKeyOf,
  shownTemperature,
  useWeather,
  type WeatherSettings,
} from "./store";
import { weatherStyles } from "./style";

const styles = weatherStyles();

function ForecastBadge({
  context,
  event,
}: DecorationProps<WeatherSettings, WeatherMeta>) {
  const weather = useWeather(context);
  const forecast = weather.days[dateKeyOf(event.start)];
  if (!weather.isShown || forecast === undefined) {
    return null;
  }
  const SkyIcon = skyIcons[forecast.sky];

  return (
    <span
      aria-hidden="true"
      className={styles.badge()}
      data-slot="weather-badge"
    >
      <SkyIcon className={styles.badgeIcon()} />
      {`${shownTemperature(forecast.high, weather.unit)}°`}
    </span>
  );
}

export default ForecastBadge;
