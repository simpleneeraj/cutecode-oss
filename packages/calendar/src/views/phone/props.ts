import type { CalendarViewProps, HourZoom } from "../../parts/time-grid/props";

export type ZoomControl = {
  value: HourZoom;
  onChange: (zoom: HourZoom) => void;
};

export type PhoneShellProps = {
  phone: CalendarViewProps;
  zoom: ZoomControl;
};
