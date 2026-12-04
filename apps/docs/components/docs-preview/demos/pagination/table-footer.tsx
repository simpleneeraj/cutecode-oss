"use client";

import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "@cutecode/ui/components/pagination";
import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "@cutecode/ui/components/select";
import { AltArrowLeftIcon } from "@solar-icons/react/linear/alt-arrow-left";
import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import { DoubleAltArrowLeftIcon } from "@solar-icons/react/linear/double-alt-arrow-left";
import { DoubleAltArrowRightIcon } from "@solar-icons/react/linear/double-alt-arrow-right";
import { type ReactNode, useState } from "react";

import { paginationTableFooterStyles } from "./table-footer.style";

const styles = paginationTableFooterStyles();

const invoiceCount = 248;

const rowsPerPageOptions = [
  { label: "10", value: 10 },
  { label: "25", value: 25 },
  { label: "50", value: 50 },
];

type PageStepProps = {
  label: string;
  icon: ReactNode;
  targetPage: number;
  isDisabled: boolean;
  onSelect: (page: number) => void;
};

function PageStep({ label, icon, targetPage, isDisabled, onSelect }: PageStepProps) {
  return (
    <PaginationItem>
      <PaginationLink
        aria-label={label}
        onClick={() => onSelect(targetPage)}
        render={<button disabled={isDisabled} type="button" />}
      >
        {icon}
      </PaginationLink>
    </PaginationItem>
  );
}

export function PaginationTableFooter() {
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(1);
  const pageCount = Math.ceil(invoiceCount / rowsPerPage);
  const firstRow = (page - 1) * rowsPerPage + 1;
  const lastRow = Math.min(page * rowsPerPage, invoiceCount);
  const isFirstPage = page === 1;
  const isLastPage = page === pageCount;

  function changeRowsPerPage(value: number | null) {
    if (value === null) {
      return;
    }
    setRowsPerPage(value);
    setPage(1);
  }

  return (
    <div className={styles.footer()}>
      <Field className={styles.rowsField()}>
        <FieldLabel className={styles.rowsLabel()}>Rows per page</FieldLabel>
        <Select items={rowsPerPageOptions} onValueChange={changeRowsPerPage} value={rowsPerPage}>
          <SelectTrigger className={styles.trigger()} size="sm">
            <SelectValue />
          </SelectTrigger>
          <SelectPopup>
            {rowsPerPageOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      </Field>
      <div className={styles.pages()}>
        <p aria-live="polite" className={styles.range()}>
          {firstRow} to {lastRow} of {invoiceCount} invoices
        </p>
        <Pagination aria-label="Invoice pages" className={styles.pagination()}>
          <PaginationContent>
            <PageStep
              icon={<DoubleAltArrowLeftIcon aria-hidden="true" className={styles.stepIcon()} />}
              isDisabled={isFirstPage}
              label="First page"
              onSelect={setPage}
              targetPage={1}
            />
            <PageStep
              icon={<AltArrowLeftIcon aria-hidden="true" className={styles.stepIcon()} />}
              isDisabled={isFirstPage}
              label="Previous page"
              onSelect={setPage}
              targetPage={page - 1}
            />
            <PageStep
              icon={<AltArrowRightIcon aria-hidden="true" className={styles.stepIcon()} />}
              isDisabled={isLastPage}
              label="Next page"
              onSelect={setPage}
              targetPage={page + 1}
            />
            <PageStep
              icon={<DoubleAltArrowRightIcon aria-hidden="true" className={styles.stepIcon()} />}
              isDisabled={isLastPage}
              label="Last page"
              onSelect={setPage}
              targetPage={pageCount}
            />
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}
