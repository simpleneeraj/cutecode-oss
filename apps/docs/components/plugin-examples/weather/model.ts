export enum TemperatureUnit {
  Celsius = "celsius",
  Fahrenheit = "fahrenheit",
}

export enum Sky {
  Sun = "sun",
  Mixed = "mixed",
  Cloud = "cloud",
  Rain = "rain",
}

export enum ForecastStatus {
  Idle = "idle",
  Loading = "loading",
  Ready = "ready",
  Failed = "failed",
}

export type Forecast = {
  high: number;
  low: number;
  sky: Sky;
};

export type WeatherSettings = {
  unit: TemperatureUnit;
};

export function shownTemperature(
  celsius: number,
  unit: TemperatureUnit,
): number {
  return unit === TemperatureUnit.Fahrenheit
    ? Math.round((celsius * 9) / 5 + 32)
    : celsius;
}
