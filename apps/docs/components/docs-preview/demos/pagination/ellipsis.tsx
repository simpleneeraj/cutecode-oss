"use client";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@cutecode/ui/components/pagination";
import { useState } from "react";

const lastPage = 20;

function listNearbyPages(currentPage: number) {
  const firstNearby = Math.max(2, currentPage - 1);
  const lastNearby = Math.min(lastPage - 1, currentPage + 1);
  return Array.from({ length: lastNearby - firstNearby + 1 }, (_, index) => firstNearby + index);
}

type PageButtonProps = { page: number; currentPage: number; onSelect: (page: number) => void };

function PageButton({ page, currentPage, onSelect }: PageButtonProps) {
  return (
    <PaginationItem>
      <PaginationLink isActive={page === currentPage} onClick={() => onSelect(page)} render={<button type="button" />}>
        {page}
      </PaginationLink>
    </PaginationItem>
  );
}

function PaginationGap() {
  return (
    <PaginationItem>
      <PaginationEllipsis />
    </PaginationItem>
  );
}

export function PaginationEllipsisPages() {
  const [currentPage, setCurrentPage] = useState(10);
  const nearbyPages = listNearbyPages(currentPage);
  const hasGapBefore = nearbyPages[0] > 2;
  const hasGapAfter = nearbyPages[nearbyPages.length - 1] < lastPage - 1;

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            onClick={() => setCurrentPage(currentPage - 1)}
            render={<button disabled={currentPage === 1} type="button" />}
          />
        </PaginationItem>
        <PageButton currentPage={currentPage} onSelect={setCurrentPage} page={1} />
        {hasGapBefore && <PaginationGap />}
        {nearbyPages.map((page) => (
          <PageButton currentPage={currentPage} key={page} onSelect={setCurrentPage} page={page} />
        ))}
        {hasGapAfter && <PaginationGap />}
        <PageButton currentPage={currentPage} onSelect={setCurrentPage} page={lastPage} />
        <PaginationItem>
          <PaginationNext
            onClick={() => setCurrentPage(currentPage + 1)}
            render={<button disabled={currentPage === lastPage} type="button" />}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
