import type { BezierDefinition, MotionStyle } from "motion/react";

import { type LoaderLoop, ringLoop } from "./loader-ring";

enum LoaderVariant {
  Ring = "ring",
  GradientRing = "gradient-ring",
  Aurora = "aurora",
  Dots = "dots",
  Bars = "bars",
  Pulse = "pulse",
  Typing = "typing",
  Orbit = "orbit",
  Sweep = "sweep",
  GradientSweep = "gradient-sweep",
  FloatingMark = "floating-mark",
  Shimmer = "shimmer",
}

enum LoaderSize {
  Small = "sm",
  Default = "default",
  Large = "lg",
}

const softEase: BezierDefinition = [0.45, 0, 0.55, 1];

const auroraShapes = {
  rest: "42% 58% 60% 40% / 45% 45% 55% 55%",
  turned: "58% 42% 40% 60% / 55% 55% 45% 45%",
};

const loaderLoops = {
  ring: ringLoop,
  gradientRing: { animate: { rotate: 360 }, transition: { duration: 1, ease: "linear", repeat: Infinity } },
  aurora: {
    animate: {
      rotate: [0, 180, 360],
      scale: [1, 1.12, 1],
      borderRadius: [auroraShapes.rest, auroraShapes.turned, auroraShapes.rest],
    },
    transition: { duration: 3.2, ease: softEase, repeat: Infinity },
  },
  dot: { animate: { y: ["0%", "-90%", "0%"] }, transition: { duration: 0.9, ease: softEase, repeat: Infinity } },
  bar: { animate: { scaleY: [0.35, 1, 0.35] }, transition: { duration: 1, ease: softEase, repeat: Infinity } },
  ripple: {
    animate: { scale: [0.6, 1.7], opacity: [0.45, 0] },
    transition: { duration: 1.8, ease: [0, 0, 0.2, 1], repeat: Infinity },
  },
  typing: {
    animate: { opacity: [0.3, 1, 0.3], y: ["0%", "-25%", "0%"] },
    transition: { duration: 1.2, ease: softEase, repeat: Infinity },
  },
  orbit: { animate: { rotate: 360 }, transition: { duration: 1.6, ease: "linear", repeat: Infinity } },
  sweep: { animate: { x: ["-110%", "320%"] }, transition: { duration: 1.3, ease: softEase, repeat: Infinity } },
  flow: {
    animate: { backgroundPosition: ["0% 50%", "200% 50%"] },
    transition: { duration: 1.8, ease: "linear", repeat: Infinity },
  },
  float: {
    animate: { y: ["0%", "-15%", "0%"], rotate: [-3, 3, -3] },
    transition: { duration: 2.4, ease: softEase, repeat: Infinity },
  },
  shine: {
    animate: { backgroundPosition: ["100% 0%", "-100% 0%"] },
    transition: { duration: 1.4, ease: "linear", repeat: Infinity },
  },
} satisfies Record<string, LoaderLoop>;

const sizeClassNames = {
  box: { [LoaderSize.Small]: "size-4", [LoaderSize.Default]: "size-6", [LoaderSize.Large]: "size-10" },
  mark: { [LoaderSize.Small]: "size-8", [LoaderSize.Default]: "size-12", [LoaderSize.Large]: "size-16" },
  dot: { [LoaderSize.Small]: "size-1", [LoaderSize.Default]: "size-1.5", [LoaderSize.Large]: "size-2.5" },
  bar: { [LoaderSize.Small]: "h-3 w-0.5", [LoaderSize.Default]: "h-5 w-1", [LoaderSize.Large]: "h-8 w-1.5" },
  track: { [LoaderSize.Small]: "h-0.5", [LoaderSize.Default]: "h-1", [LoaderSize.Large]: "h-1.5" },
  line: { [LoaderSize.Small]: "h-2", [LoaderSize.Default]: "h-2.5", [LoaderSize.Large]: "h-3" },
  gap: { [LoaderSize.Small]: "gap-0.5", [LoaderSize.Default]: "gap-1", [LoaderSize.Large]: "gap-1.5" },
};

const stretchedBackground = { backgroundSize: "200% 100%" };

type ShapeFigureSettings = {
  shape: string;
  sizes: Record<LoaderSize, string>;
  loop: LoaderLoop;
  style?: MotionStyle;
};

const shapeFigures = {
  gradientRing: {
    shape:
      "block rounded-full bg-conic from-transparent to-brand mask-radial-from-transparent mask-radial-from-68% mask-radial-to-black mask-radial-to-72% mask-radial-closest-side",
    sizes: sizeClassNames.box,
    loop: loaderLoops.gradientRing,
  },
  aurora: {
    shape: "block bg-conic-120 from-brand via-indigo-ink to-brand shadow-raised",
    sizes: sizeClassNames.box,
    loop: loaderLoops.aurora,
    style: { borderRadius: auroraShapes.rest },
  },
  gradientSweep: {
    shape: "block w-full rounded-full bg-linear-to-r from-brand via-indigo-ink to-brand",
    sizes: sizeClassNames.track,
    loop: loaderLoops.flow,
    style: stretchedBackground,
  },
} satisfies Record<string, ShapeFigureSettings>;

type RowFigureSettings = ShapeFigureSettings & {
  row: string;
  count: number;
  stagger: number;
};

const rowFigures = {
  dots: {
    row: "flex items-center",
    count: 3,
    stagger: 0.14,
    shape: "block rounded-full bg-brand",
    sizes: sizeClassNames.dot,
    loop: loaderLoops.dot,
  },
  bars: {
    row: "flex items-end",
    count: 4,
    stagger: 0.13,
    shape: "block origin-bottom rounded-full bg-brand",
    sizes: sizeClassNames.bar,
    loop: loaderLoops.bar,
    style: { scaleY: 0.6 },
  },
  typing: {
    row: "flex items-center",
    count: 3,
    stagger: 0.2,
    shape: "block rounded-full bg-muted-foreground",
    sizes: sizeClassNames.dot,
    loop: loaderLoops.typing,
  },
} satisfies Record<string, RowFigureSettings>;

export {
  LoaderSize,
  LoaderVariant,
  loaderLoops,
  rowFigures,
  shapeFigures,
  sizeClassNames,
  stretchedBackground,
  type RowFigureSettings,
  type ShapeFigureSettings,
};
