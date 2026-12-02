import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
} from "@cutecode/ui/components/pagination";

export function PaginationThumbnail() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationLink render={<span />}>1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink isActive render={<span />}>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink render={<span />}>3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
