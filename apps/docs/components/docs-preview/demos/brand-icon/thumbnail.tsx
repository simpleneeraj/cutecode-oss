import { Brand, BrandIcon } from "@cutecode/ui/components/brand-icon";
import { Fragment } from "react";

export function BrandIconThumbnail() {
  return (
    <Fragment>
      <BrandIcon brand={Brand.X} height={28} width={28} />
      <BrandIcon brand={Brand.LinkedIn} height={28} width={28} />
      <BrandIcon brand={Brand.Facebook} height={28} width={28} />
    </Fragment>
  );
}
