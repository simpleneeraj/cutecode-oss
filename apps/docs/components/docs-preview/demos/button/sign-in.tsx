import { Brand, BrandIcon } from "@cutecode/ui/components/brand-icon";
import { Button } from "@cutecode/ui/components/button";
import { Fragment } from "react";

export function ButtonSignIn() {
  return (
    <Fragment>
      <Button variant="outline">
        <BrandIcon brand={Brand.X} />
        Sign in with X
      </Button>
      <Button variant="outline">
        <BrandIcon brand={Brand.LinkedIn} />
        Sign in with LinkedIn
      </Button>
      <Button variant="outline">
        <BrandIcon brand={Brand.Facebook} />
        Sign in with Facebook
      </Button>
    </Fragment>
  );
}
