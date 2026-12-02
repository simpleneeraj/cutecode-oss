import {
  EventFieldKind,
  PluginCapability,
  RangeRuleKind,
  definePlugin,
  switchValues,
  type PluginContext,
  type StandardSchemaV1,
  type VisibleRange,
} from "@cutecode/calendar/plugins";
import { SunIcon } from "@solar-icons/react/linear/sun";

import { forecastDaysOf } from "./days";
import { weatherMessages } from "./messages";
import {
  ForecastStatus,
  Sky,
  TemperatureUnit,
  weatherStoreOf,
  type Forecast,
  type WeatherSettings,
} from "./store";

export type WeatherOptions = {
  unit?: TemperatureUnit;
};

export type WeatherMeta = {
  outdoor: string;
};

export const weatherSource = {
  url: "https://api.open-meteo.com/v1/forecast",
  latitude: "51.5072",
  longitude: "-0.1276",
  daily: "temperature_2m_max,temperature_2m_min,weather_code",
};

const skyCodes = {
  mixed: 2,
  cloud: 48,
};

const units: string[] = Object.values(TemperatureUnit);

const skies: string[] = Object.values(Sky);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isUnit(value: unknown): value is TemperatureUnit {
  return typeof value === "string" && units.includes(value);
}

function isSky(value: unknown): value is Sky {
  return typeof value === "string" && skies.includes(value);
}

export const weatherSettingsSchema: StandardSchemaV1<unknown, WeatherSettings> =
  {
    "~standard": {
      version: 1,
      vendor: "acme",
      validate: (value) => {
        const unit = isRecord(value) ? value.unit : undefined;
        return isUnit(unit)
          ? { value: { unit } }
          : {
              issues: [
                {
                  message: "unit must be celsius or fahrenheit",
                  path: ["unit"],
                },
              ],
            };
      },
    },
  };

function numbersOf(value: unknown): number[] {
  return Array.isArray(value)
    ? value.filter((item) => typeof item === "number")
    : [];
}

function skyOf(code: number): Sky {
  if (code < skyCodes.mixed) {
    return Sky.Sun;
  }
  if (code === skyCodes.mixed) {
    return Sky.Mixed;
  }
  return code <= skyCodes.cloud ? Sky.Cloud : Sky.Rain;
}

export function forecastDays(body: unknown): Record<string, Forecast> {
  const daily = isRecord(body) && isRecord(body.daily) ? body.daily : {};
  const dates = Array.isArray(daily.time)
    ? daily.time.filter((item) => typeof item === "string")
    : [];
  const highs = numbersOf(daily.temperature_2m_max);
  const lows = numbersOf(daily.temperature_2m_min);
  const codes = numbersOf(daily.weather_code);
  const entries = dates.flatMap((date, index): [string, Forecast][] => {
    const [high, low, code] = [highs[index], lows[index], codes[index]];
    const isComplete =
      high !== undefined && low !== undefined && code !== undefined;
    return isComplete
      ? [
          [
            date,
            { high: Math.round(high), low: Math.round(low), sky: skyOf(code) },
          ],
        ]
      : [];
  });
  return Object.fromEntries(entries);
}

function forecastUrl(first: string, last: string, timeZone: string) {
  const query = new URLSearchParams({
    latitude: weatherSource.latitude,
    longitude: weatherSource.longitude,
    daily: weatherSource.daily,
    timezone: timeZone,
    start_date: first,
    end_date: last,
  });
  return `${weatherSource.url}?${query}`;
}

function loadForecast(
  context: PluginContext<WeatherSettings>,
  range: VisibleRange | null,
) {
  const store = weatherStoreOf(context);
  store.update({ range });
  const keys = forecastDaysOf(range, context.locale).map((day) => day.key);
  const [first] = keys;
  const last = keys.at(-1);
  const { days, status } = store.getSnapshot();
  const isLoaded = keys.every((key) => key in days);
  const canLoad =
    first !== undefined &&
    last !== undefined &&
    range !== null &&
    context.fetch !== undefined;
  if (!canLoad || isLoaded || status === ForecastStatus.Loading) {
    return;
  }
  store.update({ status: ForecastStatus.Loading });
  context
    .fetch(forecastUrl(first, last, range.timeZone))
    .then((response) => {
      if (!response.ok) {
        throw new Error(response.statusText);
      }
      return response.json();
    })
    .then(
      (body: unknown) =>
        store.update({
          days: { ...store.getSnapshot().days, ...forecastDays(body) },
          status: ForecastStatus.Ready,
        }),
      () => store.update({ status: ForecastStatus.Failed }),
    );
}

export const weather = definePlugin((options: WeatherOptions = {}) => ({
  manifest: {
    id: "acme.weather",
    name: "Weather",
    version: "1.2.0",
    apiVersion: 1,
    requires: { calendar: ">=1.0 <2" },
    conflicts: ["other.weather"],
    capabilities: [
      PluginCapability.EventsRead,
      PluginCapability.Network,
      PluginCapability.UiToolbar,
      PluginCapability.UiPanel,
      PluginCapability.UiView,
      PluginCapability.UiEvent,
      PluginCapability.UiEditor,
      PluginCapability.Commands,
    ],
  },
  settings: {
    schema: weatherSettingsSchema,
    defaults: { unit: options.unit ?? TemperatureUnit.Celsius },
  },
  setup(context) {
    weatherStoreOf(context).update({
      unit: context.settings.unit,
      isShown: true,
    });
    loadForecast(context, context.range);
    return context.on("rangeChange", (range) => loadForecast(context, range));
  },
  contributes: {
    views: [
      {
        id: "forecast",
        label: "view",
        icon: SunIcon,
        range: { kind: RangeRuleKind.Days, days: 7 },
        load: () => import("./view"),
      },
    ],
    toolbar: [{ id: "unit", order: 40, load: () => import("./toolbar") }],
    panel: [{ id: "week", order: 10, load: () => import("./panel") }],
    eventDecorations: [
      {
        id: "forecast",
        when: (event) => event.meta?.outdoor === switchValues.on,
        load: () => import("./badge"),
      },
    ],
    commands: [
      {
        id: "toggle",
        label: "toggle",
        keys: ["mod", "shift", "w"],
        run: (context) => {
          const store = weatherStoreOf(context);
          store.update({ isShown: !store.getSnapshot().isShown });
        },
      },
    ],
    editorFields: [
      {
        name: "outdoor",
        label: "Outdoor",
        kind: EventFieldKind.Switch,
        defaultValue: switchValues.off,
      },
    ],
    messages: weatherMessages,
  },
}));

export { TemperatureUnit } from "./store";
