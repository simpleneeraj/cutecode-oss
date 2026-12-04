"use client";

import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import { CheckIcon } from "@solar-icons/react/linear/check";
import type * as React from "react";

import { cn } from "../lib/cn";
import { menuClassNames } from "./menu-classes";
import { popupClassNames } from "./popup-classes";

type MenuPositionerProps = Pick<
  MenuPrimitive.Positioner.Props,
  "align" | "alignOffset" | "anchor" | "side" | "sideOffset"
>;
type MenuPopupProps = MenuPrimitive.Popup.Props & MenuPositionerProps & { portalProps?: MenuPrimitive.Portal.Props };
type MenuInsetOption = { inset?: boolean };
type MenuItemOptions = MenuInsetOption & { variant?: "default" | "destructive" };
type MenuCheckboxItemProps = MenuPrimitive.CheckboxItem.Props & { variant?: "default" | "switch" };
type MenuSubPopupProps = MenuPrimitive.Popup.Props & Pick<MenuPositionerProps, "align" | "alignOffset" | "sideOffset">;

const MenuCreateHandle: typeof MenuPrimitive.createHandle = MenuPrimitive.createHandle;

const Menu: typeof MenuPrimitive.Root = MenuPrimitive.Root;

const MenuPortal: typeof MenuPrimitive.Portal = MenuPrimitive.Portal;

function MenuTrigger(props: MenuPrimitive.Trigger.Props) {
  return <MenuPrimitive.Trigger data-slot="menu-trigger" {...props} />;
}

function MenuPopup({ children, className, portalProps, ...props }: MenuPopupProps) {
  const { align = "center", alignOffset, anchor, side = "bottom", sideOffset = 4, ...popupProps } = props;

  return (
    <MenuPrimitive.Portal {...portalProps}>
      <MenuPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className={menuClassNames.positioner}
        data-slot="menu-positioner"
        side={side}
        sideOffset={sideOffset}
      >
        <MenuPrimitive.Popup
          className={cn(popupClassNames.glass, menuClassNames.popup, className)}
          data-slot="menu-popup"
          {...popupProps}
        >
          <div className={menuClassNames.viewport}>{children}</div>
        </MenuPrimitive.Popup>
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

function MenuGroup(props: MenuPrimitive.Group.Props) {
  return <MenuPrimitive.Group data-slot="menu-group" {...props} />;
}

function MenuItem({ className, inset, variant = "default", ...props }: MenuPrimitive.Item.Props & MenuItemOptions) {
  return (
    <MenuPrimitive.Item
      className={cn(menuClassNames.item, className)}
      data-inset={inset}
      data-slot="menu-item"
      data-variant={variant}
      {...props}
    />
  );
}

function MenuLinkItem({
  className,
  inset,
  variant = "default",
  closeOnClick = true,
  ...props
}: MenuPrimitive.LinkItem.Props & MenuItemOptions) {
  return (
    <MenuPrimitive.LinkItem
      className={cn(menuClassNames.item, className)}
      closeOnClick={closeOnClick}
      data-inset={inset}
      data-slot="menu-link-item"
      data-variant={variant}
      {...props}
    />
  );
}

function MenuCheckboxItem({ className, children, variant = "default", ...props }: MenuCheckboxItemProps) {
  const isSwitch = variant === "switch";
  const layoutClassName = isSwitch ? menuClassNames.switchItem : menuClassNames.checkItem;

  return (
    <MenuPrimitive.CheckboxItem
      className={cn(menuClassNames.choiceItem, layoutClassName, className)}
      data-slot="menu-checkbox-item"
      {...props}
    >
      <span>{children}</span>
      <MenuPrimitive.CheckboxItemIndicator
        className={isSwitch ? menuClassNames.switchTrack : menuClassNames.indicator}
        keepMounted={isSwitch}
      >
        {isSwitch ? <span className={menuClassNames.switchThumb} /> : <CheckIcon aria-hidden="true" strokeWidth={2} />}
      </MenuPrimitive.CheckboxItemIndicator>
    </MenuPrimitive.CheckboxItem>
  );
}

function MenuRadioGroup(props: MenuPrimitive.RadioGroup.Props) {
  return <MenuPrimitive.RadioGroup data-slot="menu-radio-group" {...props} />;
}

function MenuRadioItem({ className, children, ...props }: MenuPrimitive.RadioItem.Props) {
  return (
    <MenuPrimitive.RadioItem
      className={cn(menuClassNames.choiceItem, menuClassNames.checkItem, className)}
      data-slot="menu-radio-item"
      {...props}
    >
      <MenuPrimitive.RadioItemIndicator className={menuClassNames.indicator}>
        <CheckIcon aria-hidden="true" strokeWidth={2} />
      </MenuPrimitive.RadioItemIndicator>
      <span>{children}</span>
    </MenuPrimitive.RadioItem>
  );
}

function MenuGroupLabel({ className, inset, ...props }: MenuPrimitive.GroupLabel.Props & MenuInsetOption) {
  return (
    <MenuPrimitive.GroupLabel
      className={cn(menuClassNames.groupLabel, className)}
      data-inset={inset}
      data-slot="menu-label"
      {...props}
    />
  );
}

function MenuSeparator({ className, ...props }: MenuPrimitive.Separator.Props) {
  return (
    <MenuPrimitive.Separator
      className={cn(menuClassNames.separator, className)}
      data-slot="menu-separator"
      {...props}
    />
  );
}

function MenuShortcut({ className, ...props }: React.ComponentProps<"kbd">) {
  return <kbd className={cn(menuClassNames.shortcut, className)} data-slot="menu-shortcut" {...props} />;
}

function MenuSub(props: MenuPrimitive.SubmenuRoot.Props) {
  return <MenuPrimitive.SubmenuRoot data-slot="menu-sub" {...props} />;
}

function MenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: MenuPrimitive.SubmenuTrigger.Props & MenuInsetOption) {
  return (
    <MenuPrimitive.SubmenuTrigger
      className={cn(menuClassNames.subTrigger, className)}
      data-inset={inset}
      data-slot="menu-sub-trigger"
      {...props}
    >
      {children}
      <AltArrowRightIcon aria-hidden="true" className={menuClassNames.subTriggerArrow} />
    </MenuPrimitive.SubmenuTrigger>
  );
}

function MenuSubPopup({ align = "start", alignOffset, sideOffset = 0, ...props }: MenuSubPopupProps) {
  return (
    <MenuPopup
      align={align}
      alignOffset={alignOffset ?? (align === "center" ? undefined : -5)}
      data-slot="menu-sub-content"
      side="inline-end"
      sideOffset={sideOffset}
      {...props}
    />
  );
}

const DropdownMenuCreateHandle = MenuCreateHandle;
const DropdownMenu = Menu;
const DropdownMenuPortal = MenuPortal;
const DropdownMenuTrigger = MenuTrigger;
const DropdownMenuContent = MenuPopup;
const DropdownMenuGroup = MenuGroup;
const DropdownMenuItem = MenuItem;
const DropdownMenuLinkItem = MenuLinkItem;
const DropdownMenuCheckboxItem = MenuCheckboxItem;
const DropdownMenuRadioGroup = MenuRadioGroup;
const DropdownMenuRadioItem = MenuRadioItem;
const DropdownMenuLabel = MenuGroupLabel;
const DropdownMenuSeparator = MenuSeparator;
const DropdownMenuShortcut = MenuShortcut;
const DropdownMenuSub = MenuSub;
const DropdownMenuSubTrigger = MenuSubTrigger;
const DropdownMenuSubContent = MenuSubPopup;

export {
  menuClassNames,
  MenuCreateHandle,
  DropdownMenuCreateHandle,
  Menu,
  DropdownMenu,
  MenuPortal,
  DropdownMenuPortal,
  MenuTrigger,
  DropdownMenuTrigger,
  MenuPopup,
  DropdownMenuContent,
  MenuGroup,
  DropdownMenuGroup,
  MenuItem,
  DropdownMenuItem,
  MenuLinkItem,
  DropdownMenuLinkItem,
  MenuCheckboxItem,
  DropdownMenuCheckboxItem,
  MenuRadioGroup,
  DropdownMenuRadioGroup,
  MenuRadioItem,
  DropdownMenuRadioItem,
  MenuGroupLabel,
  DropdownMenuLabel,
  MenuSeparator,
  DropdownMenuSeparator,
  MenuShortcut,
  DropdownMenuShortcut,
  MenuSub,
  DropdownMenuSub,
  MenuSubTrigger,
  DropdownMenuSubTrigger,
  MenuSubPopup,
  DropdownMenuSubContent,
  MenuPrimitive,
};
