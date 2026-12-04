import { Loader, LoaderVariant } from "@cutecode/ui/components/loader";
import { Fragment } from "react";

const roundVariants = [
  { variant: LoaderVariant.Ring, label: "Loading, ring" },
  { variant: LoaderVariant.GradientRing, label: "Loading, gradient ring" },
  { variant: LoaderVariant.Aurora, label: "Loading, aurora" },
  { variant: LoaderVariant.Dots, label: "Loading, dots" },
  { variant: LoaderVariant.Bars, label: "Loading, bars" },
  { variant: LoaderVariant.Pulse, label: "Loading, pulse" },
  { variant: LoaderVariant.Typing, label: "Loading, typing" },
  { variant: LoaderVariant.Orbit, label: "Loading, orbit" },
];

export function LoaderPreview() {
  return (
    <Fragment>
      {roundVariants.map(({ variant, label }) => (
        <Loader key={variant} label={label} variant={variant} />
      ))}
    </Fragment>
  );
}
