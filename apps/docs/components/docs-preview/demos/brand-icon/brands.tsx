import { Brand, BrandIcon } from "@cutecode/ui/components/brand-icon";
import { Fragment } from "react";

export function BrandIconBrands() {
  return (
    <Fragment>
      <BrandIcon brand={Brand.X} height={24} width={24} />
      <BrandIcon brand={Brand.LinkedIn} height={24} width={24} />
      <BrandIcon brand={Brand.Facebook} height={24} width={24} />
    </Fragment>
  );
}
