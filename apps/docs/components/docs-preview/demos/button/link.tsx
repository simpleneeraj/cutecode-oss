import { Button } from "@cutecode/ui/components/button";
import { ArrowRightIcon } from "@solar-icons/react/linear/arrow-right";
import Link from "next/link";

export function ButtonLink() {
  return (
    <Button render={<Link href="/docs/installation" />} variant="outline">
      Read the install guide
      <ArrowRightIcon aria-hidden="true" />
    </Button>
  );
}
