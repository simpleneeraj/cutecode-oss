import type { TargetAndTransition, Transition } from "motion/react";
import type { ComponentProps } from "react";

enum LoaderRingTone {
  Brand = "brand",
  Current = "current",
}

type LoaderLoop = {
  animate: TargetAndTransition;
  transition: Transition;
};

const ringLoop = {
  animate: { rotate: 360 },
  transition: { duration: 0.8, ease: "linear", repeat: Infinity },
} satisfies LoaderLoop;

const ringToneClassNames = {
  [LoaderRingTone.Brand]: { track: "stroke-muted", arc: "stroke-brand" },
  [LoaderRingTone.Current]: { track: "stroke-current opacity-24", arc: "stroke-current" },
};

function readLoopMotion(loop: LoaderLoop, isReducedMotion: boolean, delay = 0) {
  if (isReducedMotion) {
    return {};
  }
  return { animate: loop.animate, transition: { ...loop.transition, delay } };
}

type LoaderRingProps = ComponentProps<"svg"> & {
  tone?: LoaderRingTone;
};

function LoaderRing({ tone = LoaderRingTone.Brand, ...props }: LoaderRingProps) {
  const toneClassNames = ringToneClassNames[tone];

  return (
    <svg data-slot="loader-ring" viewBox="0 0 36 36" {...props}>
      <circle className={toneClassNames.track} cx="18" cy="18" fill="none" r="14" strokeWidth="4" />
      <circle
        className={toneClassNames.arc}
        cx="18"
        cy="18"
        fill="none"
        r="14"
        strokeDasharray="24 64"
        strokeLinecap="round"
        strokeWidth="4"
      />
    </svg>
  );
}

export { LoaderRing, LoaderRingTone, readLoopMotion, ringLoop, type LoaderLoop, type LoaderRingProps };
