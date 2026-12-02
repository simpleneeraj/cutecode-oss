"use client";

import { switchValues, type PluginViewProps } from "@cutecode/calendar/plugins";

import { forecastDaysOf } from "./days";
import { skyIcons } from "./icon";
import {
  dateKeyOf,
  shownTemperature,
  useWeather,
  type Forecast,
  type WeatherSettings,
} from "./store";
import { weatherStyles } from "./style";

const styles = weatherStyles();

type ForecastCellProps = {
  label: string;
  forecast: Forecast | undefined;
  outdoorCount: string;
  unit: Parameters<typeof shownTemperature>[1];
};

function ForecastCell({
  label,
  forecast,
  outdoorCount,
  unit,
}: ForecastCellProps) {
  const SkyIcon = forecast === undefined ? null : skyIcons[forecast.sky];

  return (
    <li className={styles.day()}>
      <span className={styles.dayName()}>{label}</span>
      {SkyIcon && <SkyIcon aria-hidden="true" className={styles.dayIcon()} />}
      <span className={styles.dayTemps()}>
        {forecast === undefined
          ? "–"
          : `${shownTemperature(forecast.high, unit)}°`}
      </span>
      <span className={styles.dayMeta()}>{outdoorCount}</span>
    </li>
  );
}

function ForecastView({
  context,
  range,
  events,
}: PluginViewProps<WeatherSettings>) {
  const weather = useWeather(context);
  const outdoor = events.filter(
    (event) => event.meta?.outdoor === switchValues.on,
  );

  return (
    <ul
      aria-label={context.t("view")}
      className={styles.view()}
      data-slot="weather-view"
    >
      {forecastDaysOf(range, context.locale).map((day) => {
        const count = outdoor.filter(
          (event) => dateKeyOf(event.start) === day.key,
        ).length;
        return (
          <ForecastCell
            key={day.key}
            forecast={weather.days[day.key]}
            label={day.label}
            outdoorCount={context.t("outdoorCount", { count })}
            unit={weather.unit}
          />
        );
      })}
    </ul>
  );
}

export default ForecastView;
