import { Loader, LoaderSize, LoaderVariant } from "@cutecode/ui/components/loader";
import { Fragment } from "react";

export function LoaderThumbnail() {
  return (
    <Fragment>
      <Loader size={LoaderSize.Large} variant={LoaderVariant.Ring} />
      <Loader size={LoaderSize.Large} variant={LoaderVariant.Dots} />
      <Loader size={LoaderSize.Large} variant={LoaderVariant.Orbit} />
    </Fragment>
  );
}
