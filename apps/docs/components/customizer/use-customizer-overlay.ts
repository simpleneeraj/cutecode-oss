"use client";

import { useRef, useState } from "react";

import { CustomizerOverlay } from "./constants";
import { useIsPhone } from "./use-is-phone";

export function useCustomizerOverlay() {
  const [overlay, setOverlay] = useState(CustomizerOverlay.Closed);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const isPhone = useIsPhone();
  const isOpen = overlay !== CustomizerOverlay.Closed;

  function openCustomizer() {
    setOverlay(isPhone ? CustomizerOverlay.Drawer : CustomizerOverlay.Sheet);
  }

  function closeCustomizer() {
    setOverlay(CustomizerOverlay.Closed);
  }

  function returnFocus(closeType: string) {
    const trigger = triggerRef.current;
    const isKeyboard = closeType === "keyboard";
    if (isKeyboard) {
      return trigger;
    }
    trigger?.focus({ focusVisible: false });
    return false;
  }

  return { overlay, isOpen, triggerRef, openCustomizer, closeCustomizer, returnFocus };
}
