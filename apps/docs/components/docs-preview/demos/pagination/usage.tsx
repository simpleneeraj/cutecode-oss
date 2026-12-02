import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@cutecode/ui/components/pagination";

export function PaginationUsage() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="/posts?page=1" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="/posts?page=1">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="/posts?page=2" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="/posts?page=3">3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="/posts?page=3" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
