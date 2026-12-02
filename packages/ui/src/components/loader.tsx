"use client";

import { CodeIcon } from "@solar-icons/react/linear/code";
import { type BezierDefinition, motion, type TargetAndTransition, type Transition, useReducedMotion } from "motion/react";
import type { ComponentType, ReactNode } from "react";

import { cn } from "../lib/cn";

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

type LoaderLoop = {
  animate: TargetAndTransition;
  transition: Transition;
};

const softEase: BezierDefinition = [0.45, 0, 0.55, 1];

const auroraShapes = {
  rest: "42% 58% 60% 40% / 45% 45% 55% 55%",
  turned: "58% 42% 40% 60% / 55% 55% 45% 45%",
};

const loaderLoops = {
  ring: { animate: { rotate: 360 }, transition: { duration: 0.8, ease: "linear", repeat: Infinity } },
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

const staggers = {
  dot: 0.14,
  bar: 0.13,
  typing: 0.2,
  ripple: 0.9,
};

const sizeClassNames = {
  box: { [LoaderSize.Small]: "size-4", [LoaderSize.Default]: "size-6", [LoaderSize.Large]: "size-10" },
  mark: { [LoaderSize.Small]: "size-8", [LoaderSize.Default]: "size-12", [LoaderSize.Large]: "size-16" },
  dot: { [LoaderSize.Small]: "size-1", [LoaderSize.Default]: "size-1.5", [LoaderSize.Large]: "size-2.5" },
  bar: { [LoaderSize.Small]: "h-3 w-0.5", [LoaderSize.Default]: "h-5 w-1", [LoaderSize.Large]: "h-8 w-1.5" },
  track: { [LoaderSize.Small]: "h-0.5", [LoaderSize.Default]: "h-1", [LoaderSize.Large]: "h-1.5" },
  line: { [LoaderSize.Small]: "h-2", [LoaderSize.Default]: "h-2.5", [LoaderSize.Large]: "h-3" },
  gap: { [LoaderSize.Small]: "gap-0.5", [LoaderSize.Default]: "gap-1", [LoaderSize.Large]: "gap-1.5" },
};

const stretchedVariants = new Set([LoaderVariant.Sweep, LoaderVariant.GradientSweep, LoaderVariant.Shimmer]);

const shimmerFill = "bg-linear-to-r from-muted via-glass-solid to-muted";

const stretchedBackground = { backgroundSize: "200% 100%" };

function readLoopMotion(loop: LoaderLoop, isReducedMotion: boolean, delay = 0) {
  if (isReducedMotion) {
    return {};
  }
  return { animate: loop.animate, transition: { ...loop.transition, delay } };
}

type FigureProps = {
  size: LoaderSize;
  isReducedMotion: boolean;
  children?: ReactNode;
};

function RingFigure({ size, isReducedMotion }: FigureProps) {
  return (
    <motion.svg className={sizeClassNames.box[size]} viewBox="0 0 36 36" {...readLoopMotion(loaderLoops.ring, isReducedMotion)}>
      <circle className="stroke-muted" cx="18" cy="18" fill="none" r="14" strokeWidth="4" />
      <circle
        className="stroke-brand"
        cx="18"
        cy="18"
        fill="none"
        r="14"
        strokeDasharray="24 64"
        strokeLinecap="round"
        strokeWidth="4"
      />
    </motion.svg>
  );
}

function GradientRingFigure({ size, isReducedMotion }: FigureProps) {
  return (
    <motion.span
      className={cn(
        "block rounded-full bg-conic from-transparent to-brand mask-radial-closest-side mask-radial-from-transparent mask-radial-from-68% mask-radial-to-black mask-radial-to-72%",
        sizeClassNames.box[size],
      )}
      {...readLoopMotion(loaderLoops.gradientRing, isReducedMotion)}
    />
  );
}

function AuroraFigure({ size, isReducedMotion }: FigureProps) {
  return (
    <motion.span
      className={cn("block bg-conic-120 from-brand via-indigo-ink to-brand shadow-raised", sizeClassNames.box[size])}
      style={{ borderRadius: auroraShapes.rest }}
      {...readLoopMotion(loaderLoops.aurora, isReducedMotion)}
    />
  );
}

function DotsFigure({ size, isReducedMotion }: FigureProps) {
  return (
    <span className={cn("flex items-center", sizeClassNames.gap[size])}>
      {[0, 1, 2].map((index) => (
        <motion.span
          className={cn("block rounded-full bg-brand", sizeClassNames.dot[size])}
          key={index}
          {...readLoopMotion(loaderLoops.dot, isReducedMotion, index * staggers.dot)}
        />
      ))}
    </span>
  );
}

function BarsFigure({ size, isReducedMotion }: FigureProps) {
  return (
    <span className={cn("flex items-end", sizeClassNames.gap[size])}>
      {[0, 1, 2, 3].map((index) => (
        <motion.span
          className={cn("block origin-bottom rounded-full bg-brand", sizeClassNames.bar[size])}
          key={index}
          style={{ scaleY: 0.6 }}
          {...readLoopMotion(loaderLoops.bar, isReducedMotion, index * staggers.bar)}
        />
      ))}
    </span>
  );
}

function PulseFigure({ size, isReducedMotion }: FigureProps) {
  return (
    <span className={cn("relative flex items-center justify-center", sizeClassNames.box[size])}>
      {[0, 1].map((index) => (
        <motion.span
          className="absolute inset-0 rounded-full bg-brand"
          key={index}
          style={{ opacity: index === 0 ? 0.25 : 0 }}
          {...readLoopMotion(loaderLoops.ripple, isReducedMotion, index * staggers.ripple)}
        />
      ))}
      <span className="relative size-1/3 rounded-full bg-brand ring-2 ring-card" />
    </span>
  );
}

function TypingFigure({ size, isReducedMotion }: FigureProps) {
  return (
    <span className={cn("flex items-center", sizeClassNames.gap[size])}>
      {[0, 1, 2].map((index) => (
        <motion.span
          className={cn("block rounded-full bg-muted-foreground", sizeClassNames.dot[size])}
          key={index}
          {...readLoopMotion(loaderLoops.typing, isReducedMotion, index * staggers.typing)}
        />
      ))}
    </span>
  );
}

function OrbitFigure({ size, isReducedMotion }: FigureProps) {
  return (
    <span
      className={cn(
        "relative flex items-center justify-center rounded-full border border-dashed border-border",
        sizeClassNames.box[size],
      )}
    >
      <span className="size-1/4 rounded-full bg-foreground" />
      <motion.span className="absolute inset-0" {...readLoopMotion(loaderLoops.orbit, isReducedMotion)}>
        <span className="absolute inset-x-0 top-0 mx-auto size-1/4 -translate-y-1/2 rounded-full bg-brand shadow-raised" />
      </motion.span>
    </span>
  );
}

function SweepFigure({ size, isReducedMotion }: FigureProps) {
  return (
    <span className={cn("relative block w-full overflow-hidden rounded-full bg-muted", sizeClassNames.track[size])}>
      <motion.span
        className="absolute inset-y-0 start-0 w-1/3 rounded-full bg-brand"
        {...readLoopMotion(loaderLoops.sweep, isReducedMotion)}
      />
    </span>
  );
}

function GradientSweepFigure({ size, isReducedMotion }: FigureProps) {
  return (
    <motion.span
      className={cn("block w-full rounded-full bg-linear-to-r from-brand via-indigo-ink to-brand", sizeClassNames.track[size])}
      style={stretchedBackground}
      {...readLoopMotion(loaderLoops.flow, isReducedMotion)}
    />
  );
}

function FloatingMarkFigure({ size, isReducedMotion, children }: FigureProps) {
  return (
    <span className="flex flex-col items-center gap-3">
      <motion.span
        className={cn(
          "flex items-center justify-center rounded-icon bg-brand text-on-fill shadow-raised [&_svg:not([class*='size-'])]:size-1/2",
          sizeClassNames.mark[size],
        )}
        {...readLoopMotion(loaderLoops.float, isReducedMotion)}
      >
        {children ?? <CodeIcon aria-hidden="true" />}
      </motion.span>
      <span className={cn("relative block w-full overflow-hidden rounded-full bg-muted", sizeClassNames.track[size])}>
        <motion.span
          className="absolute inset-y-0 start-0 w-1/3 rounded-full bg-brand"
          {...readLoopMotion(loaderLoops.sweep, isReducedMotion)}
        />
      </span>
    </span>
  );
}

function ShimmerFigure({ size, isReducedMotion }: FigureProps) {
  const shine = readLoopMotion(loaderLoops.shine, isReducedMotion);

  return (
    <span className="flex w-full items-center gap-3">
      <motion.span
        className={cn("shrink-0 rounded-full", shimmerFill, sizeClassNames.mark[size])}
        style={stretchedBackground}
        {...shine}
      />
      <span className="flex flex-1 flex-col gap-2">
        <motion.span
          className={cn("block w-4/5 rounded-full", shimmerFill, sizeClassNames.line[size])}
          style={stretchedBackground}
          {...shine}
        />
        <motion.span
          className={cn("block w-1/2 rounded-full", shimmerFill, sizeClassNames.line[size])}
          style={stretchedBackground}
          {...shine}
        />
      </span>
    </span>
  );
}

const loaderFigures: Record<LoaderVariant, ComponentType<FigureProps>> = {
  [LoaderVariant.Ring]: RingFigure,
  [LoaderVariant.GradientRing]: GradientRingFigure,
  [LoaderVariant.Aurora]: AuroraFigure,
  [LoaderVariant.Dots]: DotsFigure,
  [LoaderVariant.Bars]: BarsFigure,
  [LoaderVariant.Pulse]: PulseFigure,
  [LoaderVariant.Typing]: TypingFigure,
  [LoaderVariant.Orbit]: OrbitFigure,
  [LoaderVariant.Sweep]: SweepFigure,
  [LoaderVariant.GradientSweep]: GradientSweepFigure,
  [LoaderVariant.FloatingMark]: FloatingMarkFigure,
  [LoaderVariant.Shimmer]: ShimmerFigure,
};

type LoaderFigureProps = {
  variant?: LoaderVariant;
  size?: LoaderSize;
  className?: string;
  children?: ReactNode;
};

function LoaderFigure({
  variant = LoaderVariant.Ring,
  size = LoaderSize.Default,
  className,
  children,
}: LoaderFigureProps) {
  const isReducedMotion = useReducedMotion() ?? false;
  const Figure = loaderFigures[variant];
  const isStretched = stretchedVariants.has(variant);

  return (
    <span
      aria-hidden="true"
      className={cn("inline-flex shrink-0 items-center justify-center", isStretched && "flex w-full", className)}
      data-slot="loader-figure"
      data-still={isReducedMotion ? "" : undefined}
      data-variant={variant}
    >
      <Figure isReducedMotion={isReducedMotion} size={size}>
        {children}
      </Figure>
    </span>
  );
}

type LoaderProps = LoaderFigureProps & {
  label?: string;
};

function Loader({ label = "Loading…", variant = LoaderVariant.Ring, className, ...props }: LoaderProps) {
  const isStretched = stretchedVariants.has(variant);

  return (
    <span
      className={cn("inline-flex items-center", isStretched && "flex w-full", className)}
      data-slot="loader"
      role="status"
    >
      <span className="sr-only">{label}</span>
      <LoaderFigure variant={variant} {...props} />
    </span>
  );
}

export { Loader, LoaderFigure, LoaderSize, LoaderVariant, loaderLoops, readLoopMotion, type LoaderProps };
