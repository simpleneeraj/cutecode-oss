"use client";

import type { PluginViewProps } from "@cutecode/calendar/plugins";

import { heatMonthPropsOf } from "./adapt";
import type { HeatSettings } from "./index";
import { HeatMonth } from "./month";

function HeatMonthView(props: PluginViewProps<HeatSettings>) {
  return <HeatMonth {...heatMonthPropsOf(props)} />;
}

export default HeatMonthView;
