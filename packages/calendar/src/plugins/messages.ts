import type { MessageValues, PluginMessages } from "./types";

export const fallbackLocale = "en";

const placeholderPattern = /\{(\w+)\}/g;

function localeChain(locale: string): string[] {
  const language = locale.split("-")[0] ?? locale;
  return [locale, language, fallbackLocale];
}

function interpolate(text: string, values: MessageValues | undefined): string {
  if (values === undefined) {
    return text;
  }
  return text.replace(placeholderPattern, (match, name: string) => {
    const value = values[name];
    return value === undefined ? match : String(value);
  });
}

export function messageOf(messages: PluginMessages | undefined, locale: string, key: string, values?: MessageValues): string {
  const found = localeChain(locale)
    .map((candidate) => messages?.[candidate]?.[key])
    .find((text) => text !== undefined);
  return interpolate(found ?? key, values);
}
