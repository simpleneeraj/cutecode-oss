import { Button } from "@cutecode/ui/components/button";
import {
  CardFrame,
  CardFrameAction,
  CardFrameDescription,
  CardFrameFooter,
  CardFrameHeader,
  CardFrameTitle,
} from "@cutecode/ui/components/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableVariant,
} from "@cutecode/ui/components/table";
import { tableCardFrameStyles } from "./card-frame.style";

const invoices = [
  { number: "INV-1042", plan: "Pro yearly", amount: "$48.00", date: "Dec 1" },
  { number: "INV-1031", plan: "Pro monthly", amount: "$6.00", date: "Nov 1" },
  { number: "INV-1018", plan: "Pro monthly", amount: "$6.00", date: "Oct 1" },
];

export function TableCardFrame() {
  const styles = tableCardFrameStyles();
  return (
    <CardFrame className={styles.frame()}>
      <CardFrameHeader>
        <CardFrameTitle>Invoices</CardFrameTitle>
        <CardFrameDescription>Paid with the card ending in 4242.</CardFrameDescription>
        <CardFrameAction>
          <Button size="sm" variant="gray">
            Download all
          </Button>
        </CardFrameAction>
      </CardFrameHeader>
      <Table variant={TableVariant.Card}>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Plan</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className={styles.amount()}>Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.number}>
              <TableCell className={styles.invoice()}>{invoice.number}</TableCell>
              <TableCell>{invoice.plan}</TableCell>
              <TableCell className={styles.date()}>{invoice.date}</TableCell>
              <TableCell className={styles.amount()}>{invoice.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <CardFrameFooter className={styles.footer()}>
        Next invoice on Jan 1.
      </CardFrameFooter>
    </CardFrame>
  );
}
