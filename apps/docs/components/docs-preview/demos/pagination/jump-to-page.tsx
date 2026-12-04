"use client";

import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { NumberField, NumberFieldGroup, NumberFieldInput } from "@cutecode/ui/components/number-field";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@cutecode/ui/components/pagination";
import { useState } from "react";

import { paginationJumpToPageStyles } from "./jump-to-page.style";

const styles = paginationJumpToPageStyles();

const logPageCount = 42;

function clampPage(page: number) {
  return Math.min(Math.max(Math.round(page), 1), logPageCount);
}

export function PaginationJumpToPage() {
  const [page, setPage] = useState(12);

  function jumpToPage(value: number | null) {
    if (value === null) {
      return;
    }
    setPage(clampPage(value));
  }

  return (
    <Pagination aria-label="Activity log pages">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            onClick={() => setPage(page - 1)}
            render={<button disabled={page === 1} type="button" />}
          />
        </PaginationItem>
        <PaginationItem>
          <Field className={styles.pageField()}>
            <FieldLabel className={styles.pageLabel()}>Page</FieldLabel>
            <NumberField
              className={styles.numberField()}
              max={logPageCount}
              min={1}
              onValueChange={jumpToPage}
              size="sm"
              value={page}
            >
              <NumberFieldGroup className={styles.numberGroup()}>
                <NumberFieldInput />
              </NumberFieldGroup>
            </NumberField>
            <span className={styles.pageCount()}>of {logPageCount}</span>
          </Field>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext
            onClick={() => setPage(page + 1)}
            render={<button disabled={page === logPageCount} type="button" />}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
