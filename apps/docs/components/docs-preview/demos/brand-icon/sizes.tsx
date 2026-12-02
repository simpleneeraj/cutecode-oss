import { Brand, BrandIcon } from "@cutecode/ui/components/brand-icon";
import { Fragment } from "react";

export function BrandIconSizes() {
  return (
    <Fragment>
      <BrandIcon brand={Brand.LinkedIn} height={16} width={16} />
      <BrandIcon brand={Brand.LinkedIn} height={24} width={24} />
      <BrandIcon brand={Brand.LinkedIn} height={40} width={40} />
    </Fragment>
  );
}
