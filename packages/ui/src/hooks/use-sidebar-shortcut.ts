import { useEffect } from "react";

type ShortcutEvent = Pick<
  KeyboardEvent,
  "key" | "metaKey" | "ctrlKey" | "shiftKey" | "altKey" | "defaultPrevented" | "target" | "preventDefault"
>;

type ShortcutTarget = {
  addEventListener: (type: "keydown", listener: (event: ShortcutEvent) => void) => void;
  removeEventListener: (type: "keydown", listener: (event: ShortcutEvent) => void) => void;
};

const sidebarShortcut = {
  key: "b",
};

function isEditableTarget(target: EventTarget | null) {
  const isElement = typeof HTMLElement !== "undefined" && target instanceof HTMLElement;
  if (!isElement) {
    return false;
  }
  return target.isContentEditable || target.matches("input, textarea, select");
}

export function listenForSidebarShortcut(target: ShortcutTarget, toggle: () => void) {
  function handleKeyDown(event: ShortcutEvent) {
    const hasOnlyModifier = (event.metaKey || event.ctrlKey) && !event.shiftKey && !event.altKey;
    const isShortcut = event.key.toLowerCase() === sidebarShortcut.key && hasOnlyModifier;
    const isHandled = event.defaultPrevented || isEditableTarget(event.target);
    if (!isShortcut || isHandled) {
      return;
    }
    event.preventDefault();
    toggle();
  }

  target.addEventListener("keydown", handleKeyDown);
  return () => target.removeEventListener("keydown", handleKeyDown);
}

export function useSidebarShortcut(toggle: () => void) {
  useEffect(() => listenForSidebarShortcut(window, toggle), [toggle]);
}
