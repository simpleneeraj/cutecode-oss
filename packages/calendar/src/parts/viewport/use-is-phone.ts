"use client";

import { use, useSyncExternalStore } from "react";

import { CalendarLayout, isPhoneLayout } from "./layout";
import { CalendarLayoutContext } from "./layout-context";

type MediaStore = {
  subscribe: (onChange: () => void) => () => void;
  read: () => boolean;
};

export const viewportQueries = {
  phone: "(max-width: 767px), (orientation: landscape) and (max-height: 500px)",
  phoneLandscape: "(orientation: landscape) and (max-height: 500px)",
};

function mediaStore(query: string): MediaStore {
  return {
    subscribe: (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    read: () => window.matchMedia(query).matches,
  };
}

const phoneStore = mediaStore(viewportQueries.phone);

function readServerMatch() {
  return false;
}

export function useIsPhone() {
  const layout = use(CalendarLayoutContext);
  const isWindowPhone = useSyncExternalStore(phoneStore.subscribe, phoneStore.read, readServerMatch);
  const isInsideCalendar = layout !== null;
  if (!isInsideCalendar) {
    return isWindowPhone;
  }
  return isPhoneLayout(layout);
}

export function useIsPhoneLandscape() {
  return use(CalendarLayoutContext) === CalendarLayout.PhoneLandscape;
}
