"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@cutecode/ui/components/breadcrumb";
import { Fragment, useState } from "react";

const folders = ["Snippets", "Work", "Cute UI", "Docs"];

export function BreadcrumbPreview() {
  const [currentIndex, setCurrentIndex] = useState(folders.length - 1);

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {folders.map((folder, index) => {
          const isCurrent = index === currentIndex;
          const isLast = index === folders.length - 1;

          return (
            <Fragment key={folder}>
              <BreadcrumbItem>
                {isCurrent ? (
                  <BreadcrumbPage>{folder}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink onClick={() => setCurrentIndex(index)} render={<button type="button" />}>
                    {folder}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {isLast ? null : <BreadcrumbSeparator />}
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
