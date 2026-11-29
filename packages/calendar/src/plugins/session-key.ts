import type { PluginAllowlist } from "./capabilities";
import { isDevelopment } from "./environment";
import type { CalendarPlugin } from "./types";

export type SessionChurn = {
  count: number;
  at: number;
};

export const sessionChurnLimits = {
  rebuilds: 5,
  window: 2000,
};

const churnCopy = {
  warning: (count: number) =>
    `[cutecode plugins] The plugin session was rebuilt ${count} times in a row. Keep plugin settings stable between renders: create plugins outside the component or memoize them, and pass stable callbacks.`,
};

const identityKeys = new WeakMap<object, number>();
const identityCounter = { last: 0 };

function identityKeyOf(value: object): string {
  const known = identityKeys.get(value);
  if (known !== undefined) {
    return `#${known}`;
  }
  identityCounter.last += 1;
  identityKeys.set(value, identityCounter.last);
  return `#${identityCounter.last}`;
}

function stableValue(_key: string, value: unknown): unknown {
  if (typeof value === "function") {
    return identityKeyOf(value);
  }
  const isRecord = typeof value === "object" && value !== null && !Array.isArray(value);
  if (!isRecord) {
    return value;
  }
  return Object.fromEntries(Object.entries(value).sort(([first], [second]) => (first < second ? -1 : 1)));
}

export function sessionKeyOf(plugins: CalendarPlugin[], allowlist: PluginAllowlist | undefined): string {
  const identities = plugins.map((plugin) => [plugin.manifest.id, plugin.settings]);
  return JSON.stringify([identities, allowlist ?? null], stableValue);
}

export function nextChurn(previous: SessionChurn | undefined, now: number): SessionChurn {
  const isFresh = previous === undefined || now - previous.at > sessionChurnLimits.window;
  if (isFresh) {
    return { count: 0, at: now };
  }
  return { count: previous.count + 1, at: now };
}

export function reportChurn(churn: SessionChurn) {
  const isChurning = isDevelopment && churn.count === sessionChurnLimits.rebuilds;
  if (isChurning) {
    console.warn(churnCopy.warning(churn.count));
  }
}
