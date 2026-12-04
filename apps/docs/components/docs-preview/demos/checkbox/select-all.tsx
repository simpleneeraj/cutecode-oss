"use client";

import { Button } from "@cutecode/ui/components/button";
import { Checkbox } from "@cutecode/ui/components/checkbox";
import { Label } from "@cutecode/ui/components/label";
import { DownloadMinimalisticIcon } from "@solar-icons/react/linear/download-minimalistic";
import { useState } from "react";

import { checkboxSelectAllStyles } from "./select-all.style";

const invoices = [
  { number: "INV-2041", customer: "Northwind Studio", amount: "$1,240.00" },
  { number: "INV-2042", customer: "Lumen Coffee Roasters", amount: "$318.50" },
  { number: "INV-2043", customer: "Harbor and Pine", amount: "$2,060.00" },
  { number: "INV-2044", customer: "Atlas Fitness", amount: "$96.00" },
];

const invoiceNumbers = invoices.map((invoice) => invoice.number);
const styles = checkboxSelectAllStyles();

function describeDownload(count: number) {
  if (count === 0) {
    return "Download invoices";
  }
  if (count === 1) {
    return "Download 1 invoice";
  }
  return `Download ${count} invoices`;
}

function describeDownloaded(count: number) {
  if (count === 0) {
    return "";
  }
  if (count === 1) {
    return "Downloaded 1 invoice";
  }
  return `Downloaded ${count} invoices`;
}

export function CheckboxSelectAll() {
  const [selected, setSelected] = useState(["INV-2042", "INV-2043"]);
  const [downloaded, setDownloaded] = useState(0);
  const allSelected = selected.length === invoices.length;
  const someSelected = selected.length > 0 && !allSelected;

  function toggleAll(checked: boolean) {
    setSelected(checked ? invoiceNumbers : []);
    setDownloaded(0);
  }

  function toggleInvoice(number: string, checked: boolean) {
    setSelected((current) => (checked ? [...current, number] : current.filter((item) => item !== number)));
    setDownloaded(0);
  }

  return (
    <div className={styles.root()}>
      <div className={styles.list()}>
        <Label className={styles.header()}>
          <Checkbox checked={allSelected} indeterminate={someSelected} onCheckedChange={toggleAll} />
          Select all
        </Label>
        {invoices.map((invoice) => (
          <Label className={styles.row()} key={invoice.number}>
            <Checkbox
              checked={selected.includes(invoice.number)}
              onCheckedChange={(checked) => toggleInvoice(invoice.number, checked)}
            />
            <span className={styles.customer()}>{invoice.customer}</span>
            <span className={styles.number()}>{invoice.number}</span>
            <span className={styles.amount()}>{invoice.amount}</span>
          </Label>
        ))}
      </div>
      <Button
        className={styles.download()}
        disabled={selected.length === 0}
        onClick={() => setDownloaded(selected.length)}
      >
        <DownloadMinimalisticIcon aria-hidden="true" />
        {describeDownload(selected.length)}
      </Button>
      <p aria-live="polite" className={styles.status()}>
        {describeDownloaded(downloaded)}
      </p>
    </div>
  );
}
