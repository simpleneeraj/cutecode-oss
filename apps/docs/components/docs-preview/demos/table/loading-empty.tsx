import { Button } from "@cutecode/ui/components/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@cutecode/ui/components/empty";
import { Skeleton } from "@cutecode/ui/components/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@cutecode/ui/components/table";
import { BillListIcon } from "@solar-icons/react/linear/bill-list";

import { tableLoadingEmptyStyles } from "./loading-empty.style";

const loadingRows = ["first", "second", "third"];
const styles = tableLoadingEmptyStyles();

function InvoiceHeader() {
  return (
    <TableHeader>
      <TableRow>
        <TableHead>Invoice</TableHead>
        <TableHead>Customer</TableHead>
        <TableHead>Amount</TableHead>
      </TableRow>
    </TableHeader>
  );
}

function LoadingInvoices() {
  return (
    <Table aria-busy="true" aria-label="Invoices, loading">
      <InvoiceHeader />
      <TableBody>
        {loadingRows.map((row) => (
          <TableRow key={row}>
            <TableCell>
              <Skeleton className={styles.skeletonShort()} />
            </TableCell>
            <TableCell>
              <Skeleton className={styles.skeletonLong()} />
            </TableCell>
            <TableCell>
              <Skeleton className={styles.skeletonAmount()} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function EmptyInvoices() {
  return (
    <Table aria-label="Invoices">
      <InvoiceHeader />
      <TableBody>
        <TableRow>
          <TableCell className={styles.emptyCell()} colSpan={3}>
            <Empty className={styles.empty()}>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <BillListIcon aria-hidden="true" />
                </EmptyMedia>
                <EmptyTitle>No invoices yet</EmptyTitle>
                <EmptyDescription>Invoices show up here after your first sale.</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button size="sm">Create invoice</Button>
              </EmptyContent>
            </Empty>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

export function TableLoadingEmpty() {
  return (
    <div className={styles.frame()}>
      <LoadingInvoices />
      <EmptyInvoices />
    </div>
  );
}
