"use client";

import { Slider as SliderPrimitive } from "@base-ui/react/slider";

import { cn } from "../lib/cn";

type SliderProps = SliderPrimitive.Root.Props & Pick<SliderPrimitive.Thumb.Props, "getAriaLabel" | "getAriaValueText">;

function readThumbCount({ value, defaultValue }: Pick<SliderProps, "value" | "defaultValue">) {
  const current = value ?? defaultValue;
  return Array.isArray(current) ? current.length : 1;
}

function labelThumb(index: number) {
  return `Thumb ${index + 1}`;
}

function Slider({ className, children, getAriaLabel, getAriaValueText, ...props }: SliderProps) {
  const thumbCount = readThumbCount(props);
  const thumbLabel = getAriaLabel ?? (thumbCount > 1 ? labelThumb : undefined);

  return (
    <SliderPrimitive.Root
      className={cn("data-[orientation=horizontal]:w-full", className)}
      data-slot="slider"
      thumbAlignment="edge"
      {...props}
    >
      {children}
      <SliderPrimitive.Control
        className="flex touch-none select-none data-disabled:pointer-events-none data-disabled:opacity-64 data-[orientation=horizontal]:w-full data-[orientation=horizontal]:min-w-44 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:flex-col"
        data-slot="slider-control"
      >
        <SliderPrimitive.Track
          className="relative grow rounded-full bg-muted select-none data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5"
          data-slot="slider-track"
        >
          <SliderPrimitive.Indicator className="rounded-full bg-brand select-none" data-slot="slider-indicator" />
          {Array.from({ length: thumbCount }, (_, index) => (
            <SliderPrimitive.Thumb
              className="block size-5 shrink-0 rounded-full bg-on-fill shadow-thumb outline-none select-none has-focus-visible:shadow-focus-offset sm:size-4"
              data-slot="slider-thumb"
              getAriaLabel={thumbLabel}
              getAriaValueText={getAriaValueText}
              index={index}
              key={String(index)}
            />
          ))}
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}

function SliderValue({ className, ...props }: SliderPrimitive.Value.Props) {
  return (
    <SliderPrimitive.Value
      className={cn("flex justify-end text-density-subheadline text-foreground tabular-nums", className)}
      data-slot="slider-value"
      {...props}
    />
  );
}

export { Slider, SliderValue, SliderPrimitive };
