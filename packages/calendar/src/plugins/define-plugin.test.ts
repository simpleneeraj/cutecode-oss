import { describe, expect, expectTypeOf, it } from "vitest";

import { object, oneOf, type InferOutput } from "../validate";
import { PluginCapability } from "./capabilities";
import { definePlugin } from "./define-plugin";
import type { EmptySettings, PluginContext } from "./types";

const schema = object({ unit: oneOf({ celsius: "celsius", fahrenheit: "fahrenheit" }) });

const defaults: InferOutput<typeof schema> = { unit: "celsius" };

const weatherLike = definePlugin((options: { unit?: "celsius" | "fahrenheit" } = {}) => ({
  manifest: { id: "acme.weather", name: "Weather", version: "1.0.0", apiVersion: 1, capabilities: [PluginCapability.UiToolbar] },
  settings: { schema, defaults: { unit: options.unit ?? defaults.unit } },
  setup(context) {
    expectTypeOf(context).toEqualTypeOf<PluginContext<{ unit: "celsius" | "fahrenheit" }>>();
    return undefined;
  },
}));

const loose = definePlugin((options: { unit: string }) => ({
  manifest: { id: "acme.loose", name: "Loose", version: "1.0.0", apiVersion: 1, capabilities: [] },
  settings: { schema, defaults: options.unit === "fahrenheit" ? { unit: options.unit } : defaults },
}));

const plain = definePlugin(() => ({
  manifest: { id: "acme.plain", name: "Plain", version: "1.0.0", apiVersion: 1, capabilities: [] },
}));

describe("definePlugin", () => {
  it("infers the options and the settings output", () => {
    expectTypeOf(weatherLike).parameters.toEqualTypeOf<[options?: { unit?: "celsius" | "fahrenheit" }]>();
    expectTypeOf(weatherLike().settings).toEqualTypeOf<{ unit: "celsius" | "fahrenheit" }>();
    expectTypeOf(plain().settings).toEqualTypeOf<EmptySettings>();
  });

  it("validates settings once at creation", () => {
    expect(weatherLike({ unit: "fahrenheit" }).settings).toEqual({ unit: "fahrenheit" });
    expect(weatherLike().settings).toEqual({ unit: "celsius" });
  });

  it("records invalid settings and keeps the defaults", () => {
    const plugin = loose({ unit: "kelvin" });
    expect(plugin.settings).toEqual({ unit: "celsius" });
    expect(plugin.settingsIssues.length).toBeGreaterThan(0);
  });

  it("carries no host component a plugin could replace", () => {
    expect(Object.keys(plain())).not.toContain("host");
    expect(plain().contributes).toEqual({});
    expect(plain().hooks).toEqual({});
  });
});
