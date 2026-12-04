"use client";

import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import { CheckIcon } from "@solar-icons/react/linear/check";

import { cn } from "../lib/cn";
import { drawerMenuClassNames } from "./drawer-classes";
import { menuClassNames } from "./menu-classes";
import { stateClassNames } from "./state-classes";

function DrawerMenu({ className, render, ...props }: useRender.ComponentProps<"nav">) {
  const defaultProps = { className: cn(drawerMenuClassNames.menu, className), "data-slot": "drawer-menu" };

  return useRender({
    defaultTagName: "nav",
    props: mergeProps<"nav">(defaultProps, props),
    render,
  });
}

function DrawerMenuItem({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"button"> & { variant?: "default" | "destructive" }) {
  const typeValue: React.ButtonHTMLAttributes<HTMLButtonElement>["type"] = "button";
  const defaultProps = {
    className: cn(drawerMenuClassNames.row, stateClassNames.disabled, drawerMenuClassNames.item, className),
    "data-slot": "drawer-menu-item",
    "data-variant": variant,
    type: typeValue,
  };

  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(defaultProps, props),
    render,
  });
}

function DrawerMenuSeparator({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const defaultProps = {
    className: cn(drawerMenuClassNames.separator, className),
    "data-slot": "drawer-menu-separator",
    role: "separator",
  };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}

const DrawerMenuGroupLabelIdContext = React.createContext<string | undefined>(undefined);

function DrawerMenuGroup({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const labelId = React.useId();
  const defaultProps = {
    "aria-labelledby": labelId,
    className: cn(drawerMenuClassNames.group, className),
    "data-slot": "drawer-menu-group",
    role: "group",
  };
  const element = useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });

  return <DrawerMenuGroupLabelIdContext.Provider value={labelId}>{element}</DrawerMenuGroupLabelIdContext.Provider>;
}

function DrawerMenuGroupLabel({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const labelId = React.useContext(DrawerMenuGroupLabelIdContext);
  const defaultProps = {
    className: cn(drawerMenuClassNames.groupLabel, className),
    "data-slot": "drawer-menu-group-label",
    id: labelId,
  };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}

function DrawerMenuTrigger({ className, children, ...props }: DrawerPrimitive.Trigger.Props) {
  return (
    <DrawerPrimitive.Trigger
      className={cn(drawerMenuClassNames.row, stateClassNames.disabled, className)}
      data-slot="drawer-menu-trigger"
      {...props}
    >
      {children}
      <AltArrowRightIcon aria-hidden="true" className={drawerMenuClassNames.triggerArrow} />
    </DrawerPrimitive.Trigger>
  );
}

function DrawerMenuCheckIndicator() {
  return (
    <CheckboxPrimitive.Indicator className={drawerMenuClassNames.indicator}>
      <CheckIcon aria-hidden="true" strokeWidth={2} />
    </CheckboxPrimitive.Indicator>
  );
}

function DrawerMenuSwitchIndicator() {
  return (
    <CheckboxPrimitive.Indicator className={menuClassNames.switchTrack} keepMounted>
      <span className={menuClassNames.switchThumb} />
    </CheckboxPrimitive.Indicator>
  );
}

function DrawerMenuCheckboxItem({
  className,
  children,
  variant = "default",
  ...props
}: CheckboxPrimitive.Root.Props & { variant?: "default" | "switch" }) {
  const isSwitch = variant === "switch";

  return (
    <CheckboxPrimitive.Root
      className={cn(
        drawerMenuClassNames.row,
        stateClassNames.disabled,
        isSwitch ? drawerMenuClassNames.switchItem : drawerMenuClassNames.checkItem,
        className,
      )}
      data-slot="drawer-menu-checkbox-item"
      role={isSwitch ? "switch" : "checkbox"}
      {...props}
    >
      {!isSwitch && <DrawerMenuCheckIndicator />}
      <span className={drawerMenuClassNames.label}>{children}</span>
      {isSwitch && <DrawerMenuSwitchIndicator />}
    </CheckboxPrimitive.Root>
  );
}

function DrawerMenuRadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  const labelId = React.useContext(DrawerMenuGroupLabelIdContext);

  return (
    <RadioGroupPrimitive
      aria-labelledby={labelId}
      className={cn(drawerMenuClassNames.group, className)}
      data-slot="drawer-menu-radio-group"
      {...props}
    />
  );
}

function DrawerMenuRadioItem({ className, children, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      className={cn(drawerMenuClassNames.row, stateClassNames.disabled, drawerMenuClassNames.checkItem, className)}
      data-slot="drawer-menu-radio-item"
      {...props}
    >
      <RadioPrimitive.Indicator className={drawerMenuClassNames.indicator}>
        <CheckIcon aria-hidden="true" strokeWidth={2} />
      </RadioPrimitive.Indicator>
      <span className={drawerMenuClassNames.label}>{children}</span>
    </RadioPrimitive.Root>
  );
}

export {
  DrawerMenu,
  DrawerMenuItem,
  DrawerMenuSeparator,
  DrawerMenuGroup,
  DrawerMenuGroupLabel,
  DrawerMenuTrigger,
  DrawerMenuCheckboxItem,
  DrawerMenuRadioGroup,
  DrawerMenuRadioItem,
};
