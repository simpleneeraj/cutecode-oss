import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { slotsIn } from "./markup.test.helpers";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./pagination";

describe("Pagination", () => {
  it("renders its data-slot parts", () => {
    const markup = renderToStaticMarkup(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              1
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>,
    );
    expect(slotsIn(markup)).toEqual(
      expect.arrayContaining([
        "pagination",
        "pagination-content",
        "pagination-item",
        "pagination-link",
        "pagination-ellipsis",
      ]),
    );
  });

  it("marks the active page as current with the outline style", () => {
    const markup = renderToStaticMarkup(
      <PaginationLink href="#" isActive>
        2
      </PaginationLink>,
    );
    expect(markup).toContain('aria-current="page"');
    expect(markup).toContain("data-active");
  });

  it("leaves other pages without aria-current", () => {
    expect(renderToStaticMarkup(<PaginationLink href="#">3</PaginationLink>)).not.toContain("aria-current");
  });
});
