"use client";

import { TimeGridExample } from "../../parts/time-grid/example";
import { ViewKind } from "../../types";
import { dayExampleEvents } from "./example-data";

function DayExample() {
  return <TimeGridExample events={dayExampleEvents} initialView={ViewKind.Day} />;
}

export { DayExample };
