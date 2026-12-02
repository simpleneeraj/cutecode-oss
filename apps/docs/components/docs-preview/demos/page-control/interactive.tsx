"use client";

import { Button } from "@cutecode/ui/components/button";
import { PageControl } from "@cutecode/ui/tactile/page-control";
import { Fragment, useState } from "react";

const pageCount = 5;

export function PageControlInteractive() {
  const [current, setCurrent] = useState(0);

  return (
    <Fragment>
      <Button disabled={current === 0} onClick={() => setCurrent(current - 1)} size="sm" variant="gray">
        Back
      </Button>
      <PageControl count={pageCount} current={current} />
      <Button disabled={current === pageCount - 1} onClick={() => setCurrent(current + 1)} size="sm" variant="gray">
        Next
      </Button>
    </Fragment>
  );
}
