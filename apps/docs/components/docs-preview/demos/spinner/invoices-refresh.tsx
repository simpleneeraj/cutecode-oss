"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from "@cutecode/ui/components/card";
import { Spinner } from "@cutecode/ui/components/spinner";
import { RefreshIcon } from "@solar-icons/react/linear/refresh";
import { useTransition } from "react";
import { spinnerInvoicesRefreshStyles } from "./invoices-refresh.style";

const refreshDelay = 1500;

const invoices = [
  { number: "INV-2041", customer: "Northwind Studio", amount: "$1,200.00" },
  { number: "INV-2040", customer: "Juniper Labs", amount: "$480.00" },
  { number: "INV-2039", customer: "Harbor & Co.", amount: "$2,350.00" },
];

const styles = spinnerInvoicesRefreshStyles();

function fetchInvoices() {
  return new Promise<void>((resolve) => setTimeout(resolve, refreshDelay));
}

function InvoicesLoading() {
  return (
    <div className={styles.loading()} role="status">
      <Spinner aria-hidden="true" className={styles.spinner()} />
      Loading invoices…
    </div>
  );
}

function InvoiceList() {
  return (
    <ul className={styles.list()}>
      {invoices.map((invoice) => (
        <li className={styles.row()} key={invoice.number}>
          <div className={styles.details()}>
            <span className={styles.customer()}>{invoice.customer}</span>
            <span className={styles.number()}>{invoice.number}</span>
          </div>
          <span className={styles.amount()}>{invoice.amount}</span>
        </li>
      ))}
    </ul>
  );
}

export function SpinnerInvoicesRefresh() {
  const [isRefreshing, startRefreshing] = useTransition();

  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Recent invoices</CardTitle>
        <CardDescription>Sent in the last 30 days.</CardDescription>
        <CardAction>
          <Button disabled={isRefreshing} onClick={() => startRefreshing(fetchInvoices)} size="sm" variant="gray">
            <RefreshIcon aria-hidden="true" />
            Refresh
          </Button>
        </CardAction>
      </CardHeader>
      <CardPanel className={styles.body()}>{isRefreshing ? <InvoicesLoading /> : <InvoiceList />}</CardPanel>
    </Card>
  );
}
