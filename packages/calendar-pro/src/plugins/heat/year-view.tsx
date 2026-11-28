"use client";

import type { PluginViewProps } from "@cutecode/calendar/plugins";

import { yearPropsOf } from "./adapt";
import type { HeatSettings } from "./index";
import { YearView } from "./year";

function HeatYearView(props: PluginViewProps<HeatSettings>) {
  return <YearView {...yearPropsOf(props)} />;
}

export default HeatYearView;
