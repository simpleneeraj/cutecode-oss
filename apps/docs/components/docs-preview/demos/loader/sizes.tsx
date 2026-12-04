import { Loader, LoaderSize, LoaderVariant } from "@cutecode/ui/components/loader";
import { Fragment } from "react";

export function LoaderSizes() {
  return (
    <Fragment>
      <Loader label="Loading, small" size={LoaderSize.Small} variant={LoaderVariant.Orbit} />
      <Loader label="Loading, default size" variant={LoaderVariant.Orbit} />
      <Loader label="Loading, large" size={LoaderSize.Large} variant={LoaderVariant.Orbit} />
    </Fragment>
  );
}
