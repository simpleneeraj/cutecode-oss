import { Toast } from "@base-ui/react/toast";
import { Children, type ElementType, isValidElement, type ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { AlertDialogPopup, AlertDialogPrimitive } from "./alert-dialog";
import { AutocompletePopup, AutocompletePrimitive } from "./autocomplete";
import { ContextMenuPopup, ContextMenuPrimitive } from "./context-menu";
import { DialogPopup, DialogPortal } from "./dialog";
import { DrawerPopup, DrawerPrimitive } from "./drawer";
import { MenuPopup, MenuPrimitive } from "./menu";
import { PopoverPopup, PopoverPrimitive } from "./popover";
import { PreviewCardPopup, PreviewCardPrimitive } from "./preview-card";
import { SelectPopup, SelectPrimitive } from "./select";
import { SheetPopup, SheetPrimitive } from "./sheet";
import { AnchoredToastProvider, ToastProvider } from "./toast";
import { TooltipPopup, TooltipPrimitive } from "./tooltip";

type ElementProps = {
  children?: ReactNode;
  container?: unknown;
  portalProps?: unknown;
};

function findElement(
  node: ReactNode,
  matches: (type: unknown, props: ElementProps) => boolean,
): ElementProps | undefined {
  for (const child of Children.toArray(node)) {
    if (!isValidElement<ElementProps>(child)) {
      continue;
    }
    if (matches(child.type, child.props)) {
      return child.props;
    }
    const found = findElement(child.props.children, matches);
    if (found) {
      return found;
    }
  }
  return undefined;
}

function findPortalProps(node: ReactNode, portal: ElementType) {
  return findElement(node, (type) => type === portal);
}

const container = { current: null };

const popupCases: [string, () => ReactNode, ElementType][] = [
  ["Tooltip", () => TooltipPopup({ portalProps: { container } }), TooltipPrimitive.Portal],
  ["Popover", () => PopoverPopup({ portalProps: { container } }), PopoverPrimitive.Portal],
  ["Menu", () => MenuPopup({ portalProps: { container } }), MenuPrimitive.Portal],
  ["Context menu", () => ContextMenuPopup({ portalProps: { container } }), ContextMenuPrimitive.Portal],
  ["Preview card", () => PreviewCardPopup({ portalProps: { container } }), PreviewCardPrimitive.Portal],
  ["Select", () => SelectPopup({ portalProps: { container } }), SelectPrimitive.Portal],
  ["Autocomplete", () => AutocompletePopup({ portalProps: { container } }), AutocompletePrimitive.Portal],
  ["Dialog", () => DialogPopup({ portalProps: { container } }), DialogPortal],
  ["Alert dialog", () => AlertDialogPopup({ portalProps: { container } }), AlertDialogPrimitive.Portal],
  ["Sheet", () => SheetPopup({ portalProps: { container } }), SheetPrimitive.Portal],
  ["Drawer", () => DrawerPopup({ portalProps: { container } }), DrawerPrimitive.Portal],
];

describe("portalProps", () => {
  it.each(popupCases)("%s spreads portalProps on its Portal", (_name, render, portal) => {
    expect(findPortalProps(render(), portal)?.container).toBe(container);
  });

  it("passes portalProps from the toast providers to their viewports", () => {
    const portalProps: Toast.Portal.Props = { container };
    const isToasts = (_type: unknown, props: ElementProps) => props.portalProps === portalProps;

    expect(findElement(ToastProvider({ portalProps }), isToasts)).toBeDefined();
    expect(findElement(AnchoredToastProvider({ portalProps }), isToasts)).toBeDefined();
  });
});
