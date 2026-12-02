import { Badge } from "@cutecode/ui/components/badge";
import Link from "next/link";

export function BadgeLink() {
  return <Badge render={<Link href="/docs/components" />}>All components</Badge>;
}
