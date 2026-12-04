import { Loader, LoaderSize, LoaderVariant } from "@cutecode/ui/components/loader";
import { Fragment } from "react";

export function LoaderThumbnail() {
  return (
    <Fragment>
      <Loader label="Loading, ring" size={LoaderSize.Large} variant={LoaderVariant.Ring} />
      <Loader label="Loading, dots" size={LoaderSize.Large} variant={LoaderVariant.Dots} />
      <Loader label="Loading, orbit" size={LoaderSize.Large} variant={LoaderVariant.Orbit} />
    </Fragment>
  );
}
