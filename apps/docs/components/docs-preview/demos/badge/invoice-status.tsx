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

import { badgeInvoiceStatusStyles } from "./invoice-status.style";

enum InvoiceStatus {
  Paid = "Paid",
  Pending = "Pending",
  Overdue = "Overdue",
}

const statusVariants = {
  [InvoiceStatus.Paid]: "success",
  [InvoiceStatus.Pending]: "warning",
  [InvoiceStatus.Overdue]: "error",
} satisfies Record<InvoiceStatus, "success" | "warning" | "error">;

const invoices = [
  { number: "INV-2041", customer: "Acme Studio", amount: "$1,200.00", status: InvoiceStatus.Paid },
  { number: "INV-2042", customer: "Northwind", amount: "$480.00", status: InvoiceStatus.Pending },
  { number: "INV-2043", customer: "Lumen Labs", amount: "$2,150.00", status: InvoiceStatus.Overdue },
];

export function BadgeInvoiceStatus() {
  const styles = badgeInvoiceStatusStyles();
  return (
    <Table variant={TableVariant.Card}>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className={styles.amount()}>Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.number}>
            <TableCell className={styles.number()}>{invoice.number}</TableCell>
            <TableCell className={styles.customer()}>{invoice.customer}</TableCell>
            <TableCell>
              <Badge variant={statusVariants[invoice.status]}>{invoice.status}</Badge>
            </TableCell>
            <TableCell className={styles.amount()}>{invoice.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
