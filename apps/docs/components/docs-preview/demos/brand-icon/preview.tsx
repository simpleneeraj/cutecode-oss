import { Brand, BrandIcon } from "@cutecode/ui/components/brand-icon";
import { Fragment } from "react";

export function BrandIconPreview() {
  return (
    <Fragment>
      <BrandIcon brand={Brand.X} height={32} width={32} />
      <BrandIcon brand={Brand.LinkedIn} height={32} width={32} />
      <BrandIcon brand={Brand.Facebook} height={32} width={32} />
    </Fragment>
  );
}
