"use client";

import { useState } from "react";

import type { ShortcutSheetState } from "./view-overlays";

export function useShortcutSheet(hasQuickAdd: boolean) {
  const [isOpen, setOpen] = useState(false);
  const sheet: ShortcutSheetState = { isOpen, hasQuickAdd, onClose: () => setOpen(false) };
  return { sheet, open: () => setOpen(true) };
}
