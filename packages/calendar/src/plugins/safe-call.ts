import type { PluginId } from "./types";

export function logPluginError(pluginId: PluginId, label: string, error: unknown) {
  console.error(`[cutecode plugin ${pluginId}] ${label}`, error);
}

export function safeCall<Value>(pluginId: PluginId, label: string, run: () => Value, fallback: Value): Value {
  try {
    return run();
  } catch (error) {
    logPluginError(pluginId, label, error);
    return fallback;
  }
}

export async function safeCallAsync<Value>(
  pluginId: PluginId,
  label: string,
  run: () => Value | Promise<Value>,
  fallback: Value,
): Promise<Value> {
  try {
    return await run();
  } catch (error) {
    logPluginError(pluginId, label, error);
    return fallback;
  }
}
