import { Badge } from "@cutecode/ui/components/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@cutecode/ui/components/breadcrumb";
import { Button } from "@cutecode/ui/components/button";
import { DownloadMinimalisticIcon } from "@solar-icons/react/linear/download-minimalistic";

const invoiceName = "Northwind Trading Company, March retainer";

export function BreadcrumbPageHeader() {
  return (
    <div className="flex w-full max-w-md min-w-0 flex-col gap-3">
      <Breadcrumb>
        <BreadcrumbList className="flex-nowrap">
          <BreadcrumbItem>
            <BreadcrumbLink render={<button type="button" />}>Billing</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink render={<button type="button" />}>Invoices</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem className="min-w-0">
            <BreadcrumbPage className="truncate" title={invoiceName}>
              {invoiceName}
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <p className="truncate text-lg font-semibold text-foreground">INV-2026-0142</p>
          <Badge variant="success">Paid</Badge>
        </div>
        <Button size="sm" variant="outline">
          <DownloadMinimalisticIcon aria-hidden="true" />
          Download PDF
        </Button>
      </div>
    </div>
  );
}
