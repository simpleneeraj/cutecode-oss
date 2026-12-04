"use client";

import { useState } from "react";

import { Button } from "@cutecode/ui/components/button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@cutecode/ui/components/pagination";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@cutecode/ui/components/table";
import { AltArrowDownIcon } from "@solar-icons/react/linear/alt-arrow-down";
import { AltArrowUpIcon } from "@solar-icons/react/linear/alt-arrow-up";
import { SortVerticalIcon } from "@solar-icons/react/linear/sort-vertical";

import { tableSortableOrdersStyles } from "./sortable-orders.style";

enum SortColumn {
  Date = "date",
  Total = "total",
}

enum SortDirection {
  Ascending = "ascending",
  Descending = "descending",
}

type Sort = { column: SortColumn; direction: SortDirection };

type Order = { number: string; customer: string; day: number; date: string; total: number };

const orders: Order[] = [
  { number: "#3108", customer: "Hana Sato", day: 3, date: "Dec 3", total: 129 },
  { number: "#3107", customer: "Diego Ramos", day: 3, date: "Dec 3", total: 48 },
  { number: "#3106", customer: "Chloe Martin", day: 2, date: "Dec 2", total: 312.5 },
  { number: "#3105", customer: "Ibrahim Ali", day: 2, date: "Dec 2", total: 76 },
  { number: "#3104", customer: "Sofia Rossi", day: 1, date: "Dec 1", total: 18.9 },
  { number: "#3103", customer: "Noah Becker", day: 1, date: "Dec 1", total: 240 },
  { number: "#3102", customer: "Aisha Bello", day: 0, date: "Nov 30", total: 64 },
];

const pageSize = 3;
const pageCount = Math.ceil(orders.length / pageSize);
const priceFormat = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const styles = tableSortableOrdersStyles();

function sortOrders(sort: Sort) {
  const sign = sort.direction === SortDirection.Ascending ? 1 : -1;
  const key = sort.column === SortColumn.Date ? "day" : "total";
  return [...orders].sort((first, second) => (first[key] - second[key]) * sign);
}

function SortIcon({ isActive, direction }: { isActive: boolean; direction: SortDirection }) {
  if (!isActive) {
    return <SortVerticalIcon aria-hidden="true" />;
  }
  const isAscending = direction === SortDirection.Ascending;
  if (isAscending) {
    return <AltArrowUpIcon aria-hidden="true" />;
  }
  return <AltArrowDownIcon aria-hidden="true" />;
}

type SortHeadProps = { column: SortColumn; label: string; sort: Sort; onSort: (column: SortColumn) => void };

function SortHead({ column, label, sort, onSort }: SortHeadProps) {
  const isActive = sort.column === column;
  return (
    <TableHead aria-sort={isActive ? sort.direction : "none"}>
      <Button className={styles.sortButton()} onClick={() => onSort(column)} size="xs" variant="ghost">
        {label}
        <SortIcon direction={sort.direction} isActive={isActive} />
      </Button>
    </TableHead>
  );
}

export function TableSortableOrders() {
  const [sort, setSort] = useState<Sort>({ column: SortColumn.Date, direction: SortDirection.Descending });
  const [page, setPage] = useState(1);
  const firstIndex = (page - 1) * pageSize;
  const visibleOrders = sortOrders(sort).slice(firstIndex, firstIndex + pageSize);
  const lastIndex = firstIndex + visibleOrders.length;

  function changeSort(column: SortColumn) {
    const isSameColumn = sort.column === column;
    const isDescending = sort.direction === SortDirection.Descending;
    const direction = isSameColumn && isDescending ? SortDirection.Ascending : SortDirection.Descending;
    setSort({ column, direction });
    setPage(1);
  }

  return (
    <div className={styles.frame()}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order</TableHead>
            <TableHead>Customer</TableHead>
            <SortHead column={SortColumn.Date} label="Date" onSort={changeSort} sort={sort} />
            <SortHead column={SortColumn.Total} label="Total" onSort={changeSort} sort={sort} />
          </TableRow>
        </TableHeader>
        <TableBody>
          {visibleOrders.map((order) => (
            <TableRow key={order.number}>
              <TableCell className={styles.order()}>{order.number}</TableCell>
              <TableCell>{order.customer}</TableCell>
              <TableCell className={styles.muted()}>{order.date}</TableCell>
              <TableCell className={styles.amount()}>{priceFormat.format(order.total)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className={styles.footer()}>
        <span className={styles.range()}>
          {firstIndex + 1} to {lastIndex} of {orders.length} orders
        </span>
        <Pagination className={styles.pagination()}>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={() => setPage(page - 1)}
                render={<button disabled={page === 1} type="button" />}
              />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext
                onClick={() => setPage(page + 1)}
                render={<button disabled={page === pageCount} type="button" />}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}
