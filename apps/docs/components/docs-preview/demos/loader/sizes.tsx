import { Loader, LoaderSize, LoaderVariant } from "@cutecode/ui/components/loader";
import { Fragment } from "react";

export function LoaderSizes() {
  return (
    <Fragment>
      <Loader size={LoaderSize.Small} variant={LoaderVariant.Orbit} />
      <Loader variant={LoaderVariant.Orbit} />
      <Loader size={LoaderSize.Large} variant={LoaderVariant.Orbit} />
    </Fragment>
  );
}
