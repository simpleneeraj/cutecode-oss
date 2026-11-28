import type { PluginMessages } from "@cutecode/calendar/plugins";

export const weatherMessages: PluginMessages = {
  en: {
    toggle: "Toggle forecast",
    unit: "Temperature unit",
    celsius: "°C",
    fahrenheit: "°F",
    outdoor: "Outdoor",
    view: "Forecast",
    panelTitle: "This week",
    loading: "Loading forecast",
    failed: "Forecast unavailable",
    empty: "No forecast for these days",
    hidden: "Forecast hidden",
    high: "High {high}°, low {low}°",
    outdoorCount: "{count} outdoor",
  },
  de: {
    toggle: "Wetter ein- oder ausblenden",
    unit: "Temperatureinheit",
    outdoor: "Draußen",
    view: "Wetter",
    panelTitle: "Diese Woche",
    loading: "Wetter wird geladen",
    failed: "Wetter nicht verfügbar",
    empty: "Kein Wetter für diese Tage",
    hidden: "Wetter ausgeblendet",
    high: "Hoch {high}°, tief {low}°",
    outdoorCount: "{count} draußen",
  },
};
