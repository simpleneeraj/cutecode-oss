import { Button } from "@cutecode/ui/components/button";
import { DownloadMinimalisticIcon } from "@solar-icons/react/linear/download-minimalistic";
import { HeartIcon } from "@solar-icons/react/linear/heart";
import { Fragment } from "react";

export function ButtonIcons() {
  return (
    <Fragment>
      <Button>
        <DownloadMinimalisticIcon aria-hidden="true" />
        Download
      </Button>
      <Button aria-label="Favorite" size="icon-xs" variant="tinted">
        <HeartIcon aria-hidden="true" />
      </Button>
      <Button aria-label="Favorite" size="icon-sm" variant="tinted">
        <HeartIcon aria-hidden="true" />
      </Button>
      <Button aria-label="Favorite" size="icon" variant="tinted">
        <HeartIcon aria-hidden="true" />
      </Button>
      <Button aria-label="Favorite" size="icon-lg" variant="tinted">
        <HeartIcon aria-hidden="true" />
      </Button>
      <Button aria-label="Favorite" size="icon-xl" variant="tinted">
        <HeartIcon aria-hidden="true" />
      </Button>
    </Fragment>
  );
}
