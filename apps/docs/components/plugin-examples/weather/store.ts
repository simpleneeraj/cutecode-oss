import { useSyncExternalStore } from "react";

import type { PluginContext, VisibleRange } from "@cutecode/calendar/plugins";

import {
  ForecastStatus,
  type Forecast,
  type TemperatureUnit,
  type WeatherSettings,
} from "./model";

export type WeatherState = {
  unit: TemperatureUnit;
  isShown: boolean;
  status: ForecastStatus;
  days: Record<string, Forecast>;
  range: VisibleRange | null;
};

export type WeatherStore = {
  subscribe: (listener: () => void) => () => void;
  getSnapshot: () => WeatherState;
  update: (change: Partial<WeatherState>) => void;
};

const stores = new Map<string, WeatherStore>();

function createWeatherStore(unit: TemperatureUnit): WeatherStore {
  const listeners = new Set<() => void>();
  let state: WeatherState = {
    unit,
    isShown: true,
    status: ForecastStatus.Idle,
    days: {},
    range: null,
  };
  return {
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot: () => state,
    update: (change) => {
      state = { ...state, ...change };
      listeners.forEach((listener) => listener());
    },
  };
}

export function weatherStoreOf(
  context: PluginContext<WeatherSettings>,
): WeatherStore {
  const existing = stores.get(context.pluginId);
  if (existing !== undefined) {
    return existing;
  }
  const created = createWeatherStore(context.settings.unit);
  stores.set(context.pluginId, created);
  return created;
}

export function useWeather(
  context: PluginContext<WeatherSettings>,
): WeatherState {
  const store = weatherStoreOf(context);
  return useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getSnapshot,
  );
}

export function dateKeyOf(
  value: Date | string | { toString: () => string },
): string {
  const text = value instanceof Date ? value.toISOString() : value.toString();
  return text.slice(0, 10);
}

export {
  ForecastStatus,
  Sky,
  TemperatureUnit,
  shownTemperature,
  type Forecast,
  type WeatherSettings,
} from "./model";
