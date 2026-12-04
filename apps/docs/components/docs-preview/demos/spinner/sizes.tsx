import { Spinner } from "@cutecode/ui/components/spinner";
import { Fragment } from "react";

export function SpinnerSizes() {
  return (
    <Fragment>
      <Spinner className="size-4" />
      <Spinner className="size-6" />
      <Spinner className="size-10" />
    </Fragment>
  );
}
