import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Card, CardFrame, CardFrameHeader, CardFrameTitle, CardHeader, CardPanel, CardTitle } from "./card";
import { Table, TableBody, TableCell, TableRow, TableVariant } from "./table";

function renderTable() {
  return (
    <Table variant={TableVariant.Card}>
      <TableBody>
        <TableRow>
          <TableCell>Pro plan</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

describe("Card", () => {
  it("renders its slots", () => {
    const markup = renderToStaticMarkup(
      <Card>
        <CardHeader>
          <CardTitle>Billing</CardTitle>
        </CardHeader>
        <CardPanel>Next invoice on 1 January</CardPanel>
      </Card>,
    );
    for (const slot of ["card", "card-header", "card-title", "card-panel"]) {
      expect(markup).toContain(`data-slot="${slot}"`);
    }
  });

  it("clips a full-bleed table and drops its radius", () => {
    const markup = renderToStaticMarkup(<Card>{renderTable()}</Card>);
    expect(markup).toContain("has-data-[slot=table-container]:overflow-clip");
    expect(markup).toContain("*:data-[slot=table-container]:rounded-none");
    expect(markup).toContain("*:data-[slot=table-container]:not-first:border-t");
  });

  it("clips a full-bleed table in a card frame", () => {
    const markup = renderToStaticMarkup(
      <CardFrame>
        <CardFrameHeader>
          <CardFrameTitle>Invoices</CardFrameTitle>
        </CardFrameHeader>
        {renderTable()}
      </CardFrame>,
    );
    expect(markup).toContain('data-slot="card-frame-header"');
    expect(markup).toContain("*:data-[slot=table-container]:rounded-none");
    expect(markup).toContain("*:data-[slot=table-container]:not-last:border-b");
  });
});
