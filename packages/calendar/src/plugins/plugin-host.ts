import { lazy } from "react";

export const PluginCalendar = lazy(() =>
  import("./plugin-calendar").then((module) => ({ default: module.PluginCalendar })),
);
