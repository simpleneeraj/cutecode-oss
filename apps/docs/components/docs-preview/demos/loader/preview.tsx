import { Loader, LoaderVariant } from "@cutecode/ui/components/loader";
import { Fragment } from "react";

const roundVariants = [
  LoaderVariant.Ring,
  LoaderVariant.GradientRing,
  LoaderVariant.Aurora,
  LoaderVariant.Dots,
  LoaderVariant.Bars,
  LoaderVariant.Pulse,
  LoaderVariant.Typing,
  LoaderVariant.Orbit,
];

export function LoaderPreview() {
  return (
    <Fragment>
      {roundVariants.map((variant) => (
        <Loader key={variant} variant={variant} />
      ))}
    </Fragment>
  );
}
