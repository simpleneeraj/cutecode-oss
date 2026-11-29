export const searchTargets = {
  field: "[data-calendar-search]",
  opener: "[data-calendar-search-opener]",
  calendar: '[data-slot="calendar"]',
  openEvent: "calendarsearchopen",
};

export function searchFieldIn(root: ParentNode | null): HTMLElement | null {
  return root?.querySelector<HTMLElement>(searchTargets.field) ?? null;
}

export function calendarScopeOf(element: HTMLElement | null): ParentNode | null {
  return element?.closest(searchTargets.calendar) ?? element?.ownerDocument ?? null;
}

export function requestSearchOpen(scope: ParentNode | null): boolean {
  const opener = scope?.querySelector<HTMLElement>(searchTargets.opener) ?? null;
  opener?.dispatchEvent(new Event(searchTargets.openEvent));
  return opener !== null;
}

export function listenForSearchOpen(element: HTMLElement | null, onOpen: () => void) {
  if (element === null) {
    return undefined;
  }
  element.addEventListener(searchTargets.openEvent, onOpen);
  return () => element.removeEventListener(searchTargets.openEvent, onOpen);
}
