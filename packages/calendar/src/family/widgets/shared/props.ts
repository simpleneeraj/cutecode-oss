import type { FlatEventsProps, FlatSettingsProps } from "../../flat/props";

export type WidgetProps = FlatEventsProps &
  FlatSettingsProps & {
    placeholder?: boolean;
  };

export enum WidgetSize {
  Small = "small",
  Medium = "medium",
  Notch = "notch",
  Large = "large",
  Wide = "wide",
}
