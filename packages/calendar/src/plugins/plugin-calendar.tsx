"use client";

import { lazy } from "react";

import { PluginHostBody } from "./plugin-host-body";
import { idleSnapshot } from "./sources";
import type { PluginHostProps } from "./types";
import { useHostCore } from "./use-plugin-host";

const SourcedHost = lazy(() => import("./source-feed").then((module) => ({ default: module.SourcedHost })));

function PluginCalendar({ props, View }: PluginHostProps) {
  const core = useHostCore(props);
  const hasSources = core.session.bounds.length > 0;

  if (!hasSources) {
    return <PluginHostBody core={core} props={props} snapshot={idleSnapshot} View={View} />;
  }
  return <SourcedHost core={core} props={props} View={View} />;
}

export { PluginCalendar };
