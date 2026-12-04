import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableVariant } from "./table";

function renderTable(variant?: TableVariant) {
  return renderToStaticMarkup(
    <Table variant={variant}>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow data-state="selected">
          <TableCell>INV-1042</TableCell>
        </TableRow>
      </TableBody>
    </Table>,
  );
}

describe("Table", () => {
  it("renders every slot inside the scroll container", () => {
    const markup = renderTable();
    for (const slot of [
      "table-container",
      "table",
      "table-header",
      "table-body",
      "table-row",
      "table-head",
      "table-cell",
    ]) {
      expect(markup).toContain(`data-slot="${slot}"`);
    }
    expect(markup).toContain('data-variant="default"');
    expect(markup).toContain('data-state="selected"');
  });

  it("gives the card variant its own surface outside a frame", () => {
    const markup = renderTable(TableVariant.Card);
    expect(markup).toContain('data-variant="card"');
    expect(markup).toContain("not-in-data-[slot=frame]:rounded-density-surface");
    expect(markup).toContain("not-in-data-[slot=frame]:edge");
    expect(renderTable()).not.toContain("not-in-data-[slot=frame]:edge");
  });

  it("swaps the container and parts with render", () => {
    const markup = renderToStaticMarkup(
      <Table render={<section aria-label="Invoices" />}>
        <TableBody>
          <TableRow render={<tr aria-rowindex={2} />}>
            <TableCell>Paid</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );
    expect(markup).toMatch(/^<section aria-label="Invoices"[^>]*data-slot="table-container"/);
    expect(markup).toContain('aria-rowindex="2"');
    expect(markup).toContain('data-slot="table-row"');
  });
});
