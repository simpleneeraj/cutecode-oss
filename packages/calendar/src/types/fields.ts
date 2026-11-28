export type EventMeta = Record<string, string>;

export enum EventFieldKind {
  Text = "text",
  LongText = "longText",
  Switch = "switch",
}

export const switchValues = {
  on: "true",
  off: "false",
};

export type EventField = {
  name: string;
  label: string;
  kind?: EventFieldKind;
  placeholder?: string;
  defaultValue?: string;
};
