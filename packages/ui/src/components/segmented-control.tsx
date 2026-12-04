"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { useRender } from "@base-ui/react/use-render";
import * as React from "react";

import { cn } from "../lib/cn";
import { SegmentSize, segmentSizeClassNames, type SegmentSizeValue } from "./segment-sizes";
import { SegmentThumb } from "./segment-thumb";
import { stateClassNames } from "./state-classes";

type SegmentedControlContextValue = {
  size: SegmentSizeValue;
  thumbId: string;
};

const SegmentedControlContext = React.createContext<SegmentedControlContextValue>({
  size: SegmentSize.Default,
  thumbId: "",
});

function SegmentedControl<Value>({
  className,
  size = SegmentSize.Default,
  children,
  ...props
}: RadioGroupPrimitive.Props<Value> & { size?: SegmentSizeValue }) {
  const thumbId = `${React.useId()}-thumb`;

  return (
    <RadioGroupPrimitive
      className={cn(
        "isolate flex w-fit items-center gap-0.5 rounded-density-control edge bg-secondary p-0.5",
        className,
      )}
      data-size={size}
      data-slot="segmented-control"
      {...props}
    >
      <SegmentedControlContext.Provider value={{ size, thumbId }}>{children}</SegmentedControlContext.Provider>
    </RadioGroupPrimitive>
  );
}

type SegmentedControlButtonProps = {
  buttonProps: useRender.ElementProps<"button">;
  render: RadioPrimitive.Root.Props["render"];
  state: RadioPrimitive.Root.State;
  thumbId: string;
};

function SegmentedControlButton({ buttonProps, render, state, thumbId }: SegmentedControlButtonProps) {
  const children = (
    <>
      {state.checked ? <SegmentThumb thumbId={thumbId} /> : null}
      {buttonProps.children}
    </>
  );

  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(buttonProps, { children, type: "button" }),
    render: typeof render === "function" ? (props) => render(props, state) : render,
  });
}

function SegmentedControlItem<Value>({ className, children, render, ...props }: RadioPrimitive.Root.Props<Value>) {
  const { size, thumbId } = React.useContext(SegmentedControlContext);

  return (
    <RadioPrimitive.Root
      className={cn(
        "hit-area relative inline-flex shrink-0 items-center justify-center gap-1.5 rounded-density-control-inner text-density-body font-medium whitespace-nowrap text-muted-foreground transition-colors outline-none select-none hover:text-foreground focus-visible:shadow-focus data-checked:text-foreground [&_svg]:pointer-events-none [&_svg]:-mx-0.5 [&_svg]:shrink-0 [&_svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4",
        stateClassNames.disabled,
        segmentSizeClassNames[size],
        className,
      )}
      data-size={size}
      data-slot="segmented-control-item"
      nativeButton
      render={(buttonProps, state) => (
        <SegmentedControlButton buttonProps={buttonProps} render={render} state={state} thumbId={thumbId} />
      )}
      {...props}
    >
      {children}
    </RadioPrimitive.Root>
  );
}

export { SegmentedControl, SegmentedControlItem, RadioGroupPrimitive, RadioPrimitive };
