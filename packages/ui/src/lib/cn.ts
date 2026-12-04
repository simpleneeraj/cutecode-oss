import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "title3",
        "body",
        "subheadline",
        "footnote",
        "caption1",
        "caption2",
        "density-body",
        "density-callout",
        "density-subheadline",
        "density-footnote",
        "density-caption",
        "avatar",
      ],
      radius: [
        "control",
        "surface",
        "overlay",
        "icon",
        "field",
        "inherit",
        "chip",
        "chip-half",
        "item",
        "thumb",
        "density-control",
        "density-field",
        "density-surface",
        "density-overlay",
        "density-control-inner",
        "density-surface-inner",
        "density-overlay-inner",
      ],
      spacing: [
        "control-small",
        "control-medium",
        "control-large",
        "segment-small",
        "segment-medium",
        "segment-large",
        "field",
        "row",
        "control-inset-small",
        "control-inset-medium",
        "control-inset-large",
        "row-inset",
        "avatar",
      ],
      shadow: ["rest", "raised", "press", "icon", "thumb", "glass", "focus", "focus-invalid", "focus-offset"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
