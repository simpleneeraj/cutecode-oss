"use client";

import { Button } from "@cutecode/ui/components/button";
import { Menu, MenuPopup, MenuRadioGroup, MenuRadioItem, MenuTrigger } from "@cutecode/ui/components/menu";
import { Toolbar, ToolbarButton, ToolbarInput, toolbarItemVariants } from "@cutecode/ui/components/toolbar";
import { AddIcon } from "@solar-icons/react/linear/add";
import { FilterIcon } from "@solar-icons/react/linear/filter";
import { useState } from "react";
import { toolbarInvoicesStyles } from "./invoices.style";

const styles = toolbarInvoicesStyles();

enum InvoiceStatus {
  All = "all",
  Paid = "paid",
  Pending = "pending",
  Overdue = "overdue",
}

const statusOptions = [
  { label: "All", value: InvoiceStatus.All },
  { label: "Paid", value: InvoiceStatus.Paid },
  { label: "Pending", value: InvoiceStatus.Pending },
  { label: "Overdue", value: InvoiceStatus.Overdue },
];

function findStatusOption(value: unknown) {
  return statusOptions.find((option) => option.value === value);
}

export function ToolbarInvoices() {
  const [status, setStatus] = useState(InvoiceStatus.All);
  const statusLabel = findStatusOption(status)?.label;

  function changeStatus(value: unknown) {
    const option = findStatusOption(value);
    if (option) {
      setStatus(option.value);
    }
  }

  return (
    <Toolbar aria-label="Invoices" className={styles.toolbar()}>
      <ToolbarInput aria-label="Search invoices" className={styles.search()} placeholder="INV-1042 or Acme Inc." />
      <Menu>
        <ToolbarButton className={toolbarItemVariants()} render={<MenuTrigger />}>
          <FilterIcon aria-hidden="true" />
          Status: {statusLabel}
        </ToolbarButton>
        <MenuPopup align="end">
          <MenuRadioGroup onValueChange={changeStatus} value={status}>
            {statusOptions.map((option) => (
              <MenuRadioItem key={option.value} value={option.value}>
                {option.label}
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        </MenuPopup>
      </Menu>
      <ToolbarButton render={<Button />}>
        <AddIcon aria-hidden="true" />
        <span className={styles.newLabel()}>New invoice</span>
      </ToolbarButton>
    </Toolbar>
  );
}
