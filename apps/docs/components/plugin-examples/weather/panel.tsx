"use client";

import type { PluginSlotProps } from "@cutecode/calendar/plugins";

import { forecastDaysOf } from "./days";
import { skyIcons } from "./icon";
import { ForecastStatus, shownTemperature, useWeather, type WeatherSettings, type WeatherState } from "./store";
import { weatherStyles } from "./style";

const styles = weatherStyles();

function panelNote(weather: WeatherState, hasDays: boolean): string | null {
  if (!weather.isShown) {
    return "hidden";
  }
  if (weather.status === ForecastStatus.Failed) {
    return "failed";
  }
  if (weather.status !== ForecastStatus.Ready) {
    return "loading";
  }
  return hasDays ? null : "empty";
}

function ForecastPanel({ context }: PluginSlotProps<WeatherSettings>) {
  const weather = useWeather(context);
  const rows = forecastDaysOf(context.range, context.locale).flatMap((day) => {
    const forecast = weather.days[day.key];
    return forecast === undefined ? [] : [{ ...day, forecast }];
  });
  const note = panelNote(weather, rows.length > 0);

  return (
    <section aria-label={context.t("panelTitle")} className={styles.panel()} data-slot="weather-panel">
      <h3 className={styles.panelTitle()}>{context.t("panelTitle")}</h3>
      {note === null ? (
        <ul className={styles.list()}>
          {rows.map(({ key, label, forecast }) => {
            const SkyIcon = skyIcons[forecast.sky];
            const high = shownTemperature(forecast.high, weather.unit);
            const low = shownTemperature(forecast.low, weather.unit);
            return (
              <li key={key} className={styles.row()}>
                <SkyIcon aria-hidden="true" className={styles.rowIcon()} />
                <span className={styles.rowDay()}>{label}</span>
                <span className={styles.rowTemps()}>{context.t("high", { high, low })}</span>
              </li>
            );
          })}
        </ul>
      ) : (
        <p aria-live="polite" className={styles.note()}>
          {context.t(note)}
        </p>
      )}
    </section>
  );
}

export default ForecastPanel;
