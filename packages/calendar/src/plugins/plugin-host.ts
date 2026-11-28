import { lazy } from "react";

import type { PluginHost } from "./types";

const PluginCalendar = lazy(() => import("./plugin-calendar").then((module) => ({ default: module.PluginCalendar })));

export const pluginHost: PluginHost = { Calendar: PluginCalendar };
