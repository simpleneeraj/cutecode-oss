import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@cutecode/ui/components/breadcrumb";
import { BillListIcon } from "@solar-icons/react/linear/bill-list";
import { HomeIcon } from "@solar-icons/react/linear/home";
import { SettingsIcon } from "@solar-icons/react/linear/settings";

export function BreadcrumbIcons() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink aria-label="Home" render={<button type="button" />}>
            <HomeIcon aria-hidden="true" />
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink className="inline-flex items-center gap-1.5" render={<button type="button" />}>
            <SettingsIcon aria-hidden="true" />
            Settings
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage className="inline-flex items-center gap-1.5">
            <BillListIcon aria-hidden="true" />
            Billing
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
