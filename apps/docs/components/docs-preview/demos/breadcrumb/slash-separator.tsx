import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@cutecode/ui/components/breadcrumb";

export function BreadcrumbSlashSeparator() {
  return (
    <Breadcrumb aria-label="Repository">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="https://github.com/mui" rel="noreferrer" target="_blank">
            mui
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbLink href="https://github.com/mui/base-ui" rel="noreferrer" target="_blank">
            base-ui
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage>Issues</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
