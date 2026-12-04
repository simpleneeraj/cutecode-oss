"use client";

import { CodeIcon } from "@solar-icons/react/linear/code";
import { motion, useReducedMotion } from "motion/react";
import type { ComponentType, ReactNode } from "react";

import { cn } from "../lib/cn";
import { LoaderRing, readLoopMotion } from "./loader-ring";
import {
  LoaderSize,
  LoaderVariant,
  loaderLoops,
  rowFigures,
  shapeFigures,
  sizeClassNames,
  stretchedBackground,
  type RowFigureSettings,
  type ShapeFigureSettings,
} from "./loader-settings";

const shimmerFill = "bg-linear-to-r from-muted via-glass-solid to-muted";

const loaderClassNames = {
  loader: "inline-flex items-center",
  label: "sr-only",
  figure: "inline-flex shrink-0 items-center justify-center",
  stretched: "flex w-full",
  pulse: "relative flex items-center justify-center",
  ripple: "absolute inset-0 rounded-full bg-brand",
  pulseCore: "relative size-1/3 rounded-full bg-brand ring-2 ring-card",
  orbit: "relative flex items-center justify-center rounded-full border border-dashed border-border",
  orbitCenter: "size-1/4 rounded-full bg-foreground",
  orbitPath: "absolute inset-0",
  orbitMoon: "absolute inset-x-0 top-0 mx-auto size-1/4 -translate-y-1/2 rounded-full bg-brand shadow-raised",
  track: "relative block w-full overflow-hidden rounded-full bg-muted",
  trackFill: "absolute inset-y-0 start-0 w-1/3 rounded-full bg-brand",
  floatingMark: "flex flex-col items-center gap-3",
  mark: "flex items-center justify-center rounded-icon bg-brand text-on-fill shadow-raised [&_svg:not([class*='size-'])]:size-1/2",
  shimmer: "flex w-full items-center gap-3",
  shimmerAvatar: cn("shrink-0 rounded-full", shimmerFill),
  shimmerLines: "flex flex-1 flex-col gap-2",
  shimmerLine: cn("block rounded-full", shimmerFill),
};

const shimmerLineWidths = ["w-4/5", "w-1/2"];

const stretchedVariants = new Set([LoaderVariant.Sweep, LoaderVariant.GradientSweep, LoaderVariant.Shimmer]);

const rippleStagger = 0.9;

const MotionLoaderRing = motion.create(LoaderRing);

type FigureProps = {
  size: LoaderSize;
  isReducedMotion: boolean;
  children?: ReactNode;
};

type SettingsFigureProps<Settings> = FigureProps & { settings: Settings };

function ShapeFigure({ settings, size, isReducedMotion }: SettingsFigureProps<ShapeFigureSettings>) {
  return (
    <motion.span
      className={cn(settings.shape, settings.sizes[size])}
      style={settings.style}
      {...readLoopMotion(settings.loop, isReducedMotion)}
    />
  );
}

function RowFigure({ settings, size, isReducedMotion }: SettingsFigureProps<RowFigureSettings>) {
  return (
    <span className={cn(settings.row, sizeClassNames.gap[size])}>
      {Array.from({ length: settings.count }, (_, index) => (
        <motion.span
          className={cn(settings.shape, settings.sizes[size])}
          key={index}
          style={settings.style}
          {...readLoopMotion(settings.loop, isReducedMotion, index * settings.stagger)}
        />
      ))}
    </span>
  );
}

function RingFigure({ size, isReducedMotion }: FigureProps) {
  return (
    <MotionLoaderRing className={sizeClassNames.box[size]} {...readLoopMotion(loaderLoops.ring, isReducedMotion)} />
  );
}

function PulseFigure({ size, isReducedMotion }: FigureProps) {
  return (
    <span className={cn(loaderClassNames.pulse, sizeClassNames.box[size])}>
      {[0.25, 0].map((opacity, index) => (
        <motion.span
          className={loaderClassNames.ripple}
          key={opacity}
          style={{ opacity }}
          {...readLoopMotion(loaderLoops.ripple, isReducedMotion, index * rippleStagger)}
        />
      ))}
      <span className={loaderClassNames.pulseCore} />
    </span>
  );
}

function OrbitFigure({ size, isReducedMotion }: FigureProps) {
  return (
    <span className={cn(loaderClassNames.orbit, sizeClassNames.box[size])}>
      <span className={loaderClassNames.orbitCenter} />
      <motion.span className={loaderClassNames.orbitPath} {...readLoopMotion(loaderLoops.orbit, isReducedMotion)}>
        <span className={loaderClassNames.orbitMoon} />
      </motion.span>
    </span>
  );
}

function SweepFigure({ size, isReducedMotion }: FigureProps) {
  return (
    <span className={cn(loaderClassNames.track, sizeClassNames.track[size])}>
      <motion.span className={loaderClassNames.trackFill} {...readLoopMotion(loaderLoops.sweep, isReducedMotion)} />
    </span>
  );
}

function FloatingMarkFigure({ size, isReducedMotion, children }: FigureProps) {
  return (
    <span className={loaderClassNames.floatingMark}>
      <motion.span
        className={cn(loaderClassNames.mark, sizeClassNames.mark[size])}
        {...readLoopMotion(loaderLoops.float, isReducedMotion)}
      >
        {children ?? <CodeIcon aria-hidden="true" />}
      </motion.span>
      <SweepFigure isReducedMotion={isReducedMotion} size={size} />
    </span>
  );
}

function ShimmerFigure({ size, isReducedMotion }: FigureProps) {
  const shine = readLoopMotion(loaderLoops.shine, isReducedMotion);

  return (
    <span className={loaderClassNames.shimmer}>
      <motion.span
        className={cn(loaderClassNames.shimmerAvatar, sizeClassNames.mark[size])}
        style={stretchedBackground}
        {...shine}
      />
      <span className={loaderClassNames.shimmerLines}>
        {shimmerLineWidths.map((width) => (
          <motion.span
            className={cn(loaderClassNames.shimmerLine, width, sizeClassNames.line[size])}
            key={width}
            style={stretchedBackground}
            {...shine}
          />
        ))}
      </span>
    </span>
  );
}

const loaderFigures: Record<LoaderVariant, ComponentType<FigureProps>> = {
  [LoaderVariant.Ring]: RingFigure,
  [LoaderVariant.GradientRing]: (props) => <ShapeFigure settings={shapeFigures.gradientRing} {...props} />,
  [LoaderVariant.Aurora]: (props) => <ShapeFigure settings={shapeFigures.aurora} {...props} />,
  [LoaderVariant.Dots]: (props) => <RowFigure settings={rowFigures.dots} {...props} />,
  [LoaderVariant.Bars]: (props) => <RowFigure settings={rowFigures.bars} {...props} />,
  [LoaderVariant.Pulse]: PulseFigure,
  [LoaderVariant.Typing]: (props) => <RowFigure settings={rowFigures.typing} {...props} />,
  [LoaderVariant.Orbit]: OrbitFigure,
  [LoaderVariant.Sweep]: SweepFigure,
  [LoaderVariant.GradientSweep]: (props) => <ShapeFigure settings={shapeFigures.gradientSweep} {...props} />,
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
      className={cn(loaderClassNames.figure, isStretched && loaderClassNames.stretched, className)}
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
      className={cn(loaderClassNames.loader, isStretched && loaderClassNames.stretched, className)}
      data-slot="loader"
      role="status"
    >
      <span className={loaderClassNames.label}>{label}</span>
      <LoaderFigure variant={variant} {...props} />
    </span>
  );
}

export { Loader, LoaderFigure, LoaderSize, LoaderVariant, loaderLoops, readLoopMotion, type LoaderProps };
