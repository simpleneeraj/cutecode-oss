import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@cutecode/ui/components/pagination";
import Link from "next/link";

const pages = [1, 2, 3];
const currentPage = 2;

export function PaginationNextLink() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious render={<Link href={`/posts?page=${currentPage - 1}`} />} />
        </PaginationItem>
        {pages.map((page) => (
          <PaginationItem key={page}>
            <PaginationLink isActive={page === currentPage} render={<Link href={`/posts?page=${page}`} />}>
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext render={<Link href={`/posts?page=${currentPage + 1}`} />} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
