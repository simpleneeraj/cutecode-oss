"use client";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@cutecode/ui/components/pagination";
import { useState } from "react";

const pages = [1, 2, 3, 4, 5];

export function PaginationPreview() {
  const [currentPage, setCurrentPage] = useState(1);
  const isFirst = currentPage === 1;
  const isLast = currentPage === pages.length;

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            onClick={() => setCurrentPage(currentPage - 1)}
            render={<button disabled={isFirst} type="button" />}
          />
        </PaginationItem>
        {pages.map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              isActive={page === currentPage}
              onClick={() => setCurrentPage(page)}
              render={<button type="button" />}
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext
            onClick={() => setCurrentPage(currentPage + 1)}
            render={<button disabled={isLast} type="button" />}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
