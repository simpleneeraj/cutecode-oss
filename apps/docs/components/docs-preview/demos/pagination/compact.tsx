"use client";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@cutecode/ui/components/pagination";
import { useState } from "react";

import { paginationCompactStyles } from "./compact.style";

const styles = paginationCompactStyles();

const reviewPageCount = 8;

export function PaginationCompact() {
  const [page, setPage] = useState(2);

  return (
    <Pagination aria-label="Review pages">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            aria-label="Previous page of reviews"
            onClick={() => setPage(page - 1)}
            render={<button disabled={page === 1} type="button" />}
          />
        </PaginationItem>
        <PaginationItem aria-live="polite" className={styles.status()}>
          Page {page} of {reviewPageCount}
        </PaginationItem>
        <PaginationItem>
          <PaginationNext
            aria-label="Next page of reviews"
            onClick={() => setPage(page + 1)}
            render={<button disabled={page === reviewPageCount} type="button" />}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
