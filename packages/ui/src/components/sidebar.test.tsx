import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { listenForSidebarShortcut } from "../hooks/use-sidebar-shortcut";
import { readSidebarOpen } from "../lib/sidebar-cookie";
import { Sidebar, SidebarProvider } from "./sidebar";

type KeyListener = Parameters<Parameters<typeof listenForSidebarShortcut>[0]["addEventListener"]>[1];

function createShortcutTarget() {
  const listeners = new Set<KeyListener>();
  return {
    addEventListener: (_type: "keydown", listener: KeyListener) => listeners.add(listener),
    removeEventListener: (_type: "keydown", listener: KeyListener) => listeners.delete(listener),
    press: (
      key: string,
      modifiers: {
        metaKey?: boolean;
        ctrlKey?: boolean;
        shiftKey?: boolean;
        altKey?: boolean;
        defaultPrevented?: boolean;
      },
    ) => {
      const preventDefault = vi.fn();
      const blankEvent = { metaKey: false, ctrlKey: false, shiftKey: false, altKey: false, defaultPrevented: false };
      for (const listener of listeners) {
        listener({ key, ...blankEvent, ...modifiers, target: null, preventDefault });
      }
      return preventDefault;
    },
  };
}

function renderSidebarState(defaultOpen: boolean) {
  const markup = renderToStaticMarkup(
    <SidebarProvider defaultOpen={defaultOpen}>
      <Sidebar>Menu</Sidebar>
    </SidebarProvider>,
  );
  return markup.match(/data-state="(\w+)"/)?.[1];
}

describe("Sidebar cookie", () => {
  it("maps the cookie value to the initial open state", () => {
    expect(readSidebarOpen("false")).toBe(false);
    expect(readSidebarOpen("true")).toBe(true);
    expect(readSidebarOpen(undefined)).toBe(true);
  });

  it("starts collapsed when the cookie says closed", () => {
    expect(renderSidebarState(readSidebarOpen("false"))).toBe("collapsed");
    expect(renderSidebarState(readSidebarOpen("true"))).toBe("expanded");
  });
});

describe("Sidebar shortcut", () => {
  it("toggles on Cmd or Ctrl and B", () => {
    const target = createShortcutTarget();
    const toggle = vi.fn();
    listenForSidebarShortcut(target, toggle);

    const preventDefault = target.press("b", { metaKey: true });
    target.press("b", { ctrlKey: true });
    target.press("B", { metaKey: true });

    expect(toggle).toHaveBeenCalledTimes(3);
    expect(preventDefault).toHaveBeenCalled();
  });

  it("ignores B alone, other keys, extra modifiers, handled events and a removed listener", () => {
    const target = createShortcutTarget();
    const toggle = vi.fn();
    const stopListening = listenForSidebarShortcut(target, toggle);

    target.press("b", {});
    target.press("k", { metaKey: true });
    target.press("b", { metaKey: true, shiftKey: true });
    target.press("b", { ctrlKey: true, altKey: true });
    target.press("b", { metaKey: true, defaultPrevented: true });
    stopListening();
    target.press("b", { metaKey: true });

    expect(toggle).not.toHaveBeenCalled();
  });
});
