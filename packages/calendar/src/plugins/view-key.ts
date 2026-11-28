import { daysRange, navigate, viewRange } from "../range";
import { addDays } from "../time";
import type { PlainDate, ViewKind, ViewRange, ViewSettings } from "../types";

export type PluginViewKey = `plugin:${string}/${string}`;

export type ViewKey = ViewKind | PluginViewKey;

export enum RangeRuleKind {
  View = "view",
  Days = "days",
}

export type ViewRangeRule = { kind: RangeRuleKind.View; view: ViewKind } | { kind: RangeRuleKind.Days; days: number };

const pluginViewPrefix = "plugin:";

export function pluginViewKeyOf(pluginId: string, viewId: string): PluginViewKey {
  return `plugin:${pluginId}/${viewId}`;
}

export function isPluginViewKey(value: unknown): value is PluginViewKey {
  return typeof value === "string" && value.startsWith(pluginViewPrefix);
}

export function ruleRange(rule: ViewRangeRule, anchor: PlainDate, settings: ViewSettings): ViewRange {
  if (rule.kind === RangeRuleKind.View) {
    return viewRange(rule.view, anchor, settings);
  }
  return daysRange(anchor, rule.days, settings);
}

export function ruleStep(rule: ViewRangeRule, anchor: PlainDate, step: number): PlainDate {
  if (rule.kind === RangeRuleKind.View) {
    return navigate(rule.view, anchor, step);
  }
  return addDays(anchor, step * rule.days);
}
