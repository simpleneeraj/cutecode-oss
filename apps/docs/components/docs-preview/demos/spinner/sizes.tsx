import { Spinner } from "@cutecode/ui/components/spinner";
import { Fragment } from "react";

export function SpinnerSizes() {
  return (
    <Fragment>
      <Spinner size={16} />
      <Spinner size={24} />
      <Spinner size={40} />
    </Fragment>
  );
}
