import type { ComponentProps } from "react";

import { Badge } from "@cutecode/ui/components/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableVariant,
} from "@cutecode/ui/components/table";

import { tableCardVariantStyles } from "./card-variant.style";

type Deployment = {
  branch: string;
  status: string;
  badge: ComponentProps<typeof Badge>["variant"];
  time: string;
};

const deployments: Deployment[] = [
  { branch: "main", status: "Live", badge: "success", time: "2 min ago" },
  { branch: "feat/search", status: "Building", badge: "info", time: "8 min ago" },
  { branch: "fix/sign-in", status: "Failed", badge: "error", time: "1 hr ago" },
];

export function TableCardVariant() {
  const styles = tableCardVariantStyles();
  return (
    <Table variant={TableVariant.Card}>
      <TableHeader>
        <TableRow>
          <TableHead>Branch</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Deployed</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {deployments.map((deployment) => (
          <TableRow key={deployment.branch}>
            <TableCell className={styles.branch()}>{deployment.branch}</TableCell>
            <TableCell>
              <Badge variant={deployment.badge}>{deployment.status}</Badge>
            </TableCell>
            <TableCell className={styles.time()}>{deployment.time}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
