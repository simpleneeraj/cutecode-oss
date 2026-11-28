export enum CalendarLayout {
  Phone = "phone",
  Tablet = "tablet",
  Desktop = "desktop",
}

export const calendarLayoutWidths = {
  tablet: 640,
  desktop: 1024,
};

export function widthLayoutOf(width: number): CalendarLayout {
  const isPhoneWidth = width < calendarLayoutWidths.tablet;
  if (isPhoneWidth) {
    return CalendarLayout.Phone;
  }
  const isTabletWidth = width < calendarLayoutWidths.desktop;
  if (isTabletWidth) {
    return CalendarLayout.Tablet;
  }
  return CalendarLayout.Desktop;
}

export function layoutOf(widthLayout: CalendarLayout, isShortLandscape: boolean): CalendarLayout {
  const isPhoneLandscape = widthLayout === CalendarLayout.Tablet && isShortLandscape;
  if (isPhoneLandscape) {
    return CalendarLayout.Phone;
  }
  return widthLayout;
}
