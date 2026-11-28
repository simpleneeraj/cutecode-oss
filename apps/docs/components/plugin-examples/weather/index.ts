import {
  EventFieldKind,
  PluginCapability,
  RangeRuleKind,
  definePlugin,
  switchValues,
  type PluginContext,
  type StandardSchemaV1,
} from "@cutecode/calendar/plugins";
import { SunIcon } from "@solar-icons/react/linear/sun";

import { weatherMessages } from "./messages";
import { ForecastStatus, Sky, TemperatureUnit, weatherStoreOf, type Forecast, type WeatherSettings } from "./store";

export type WeatherOptions = {
  unit?: TemperatureUnit;
};

export type WeatherMeta = {
  outdoor: string;
};

export const weatherSource = {
  url: "/forecast.json",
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

export const weatherSettingsSchema: StandardSchemaV1<unknown, WeatherSettings> = {
  "~standard": {
    version: 1,
    vendor: "acme",
    validate: (value) => {
      const unit = isRecord(value) ? value.unit : undefined;
      return isUnit(unit) ? { value: { unit } } : { issues: [{ message: "unit must be celsius or fahrenheit", path: ["unit"] }] };
    },
  },
};

function forecastOf(value: unknown): Forecast | null {
  if (!isRecord(value)) {
    return null;
  }
  const { high, low, sky } = value;
  const isForecast = typeof high === "number" && typeof low === "number" && isSky(sky);
  return isForecast ? { high, low, sky } : null;
}

export function forecastDays(file: unknown): Record<string, Forecast> {
  const days = isRecord(file) && isRecord(file.days) ? file.days : {};
  const entries = Object.entries(days).flatMap(([date, value]): [string, Forecast][] => {
    const forecast = forecastOf(value);
    return forecast === null ? [] : [[date, forecast]];
  });
  return Object.fromEntries(entries);
}

function loadForecast(context: PluginContext<WeatherSettings>) {
  const store = weatherStoreOf(context);
  const isStarted = store.getSnapshot().status !== ForecastStatus.Idle;
  if (isStarted || context.fetch === undefined) {
    return;
  }
  store.update({ status: ForecastStatus.Loading });
  context
    .fetch(weatherSource.url)
    .then((response) => response.json())
    .then(
      (file: unknown) => store.update({ days: forecastDays(file), status: ForecastStatus.Ready }),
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
  settings: { schema: weatherSettingsSchema, defaults: { unit: options.unit ?? TemperatureUnit.Celsius } },
  setup(context) {
    weatherStoreOf(context).update({ unit: context.settings.unit, isShown: true });
    loadForecast(context);
    return context.on("rangeChange", () => loadForecast(context));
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
      { id: "forecast", when: (event) => event.meta?.outdoor === switchValues.on, load: () => import("./badge") },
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
    editorFields: [{ name: "outdoor", label: "Outdoor", kind: EventFieldKind.Switch, defaultValue: switchValues.off }],
    messages: weatherMessages,
  },
}));

export { TemperatureUnit } from "./store";
