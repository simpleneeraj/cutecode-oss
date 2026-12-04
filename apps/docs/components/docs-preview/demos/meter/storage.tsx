"use client";

import { Button } from "@cutecode/ui/components/button";
import { Card, CardDescription, CardFooter, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@cutecode/ui/components/meter";
import { CloudStorageIcon } from "@solar-icons/react/linear/cloud-storage";

const storageFormat: Intl.NumberFormatOptions = { style: "unit", unit: "gigabyte", maximumFractionDigits: 1 };

const storageLimit = 15;

const storageFolders = [
  { name: "Photos", size: "7.2 GB" },
  { name: "Documents", size: "3.1 GB" },
  { name: "Mail", size: "2.1 GB" },
];

function describeStorage(formattedValue: string) {
  return `${formattedValue} of ${storageLimit} GB used`;
}

export function MeterStorage() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Storage</CardTitle>
        <CardDescription>Free plan, shared across all your files.</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Meter format={storageFormat} getAriaValueText={describeStorage} locale="en-US" max={storageLimit} value={12.4}>
          <div className="flex items-center justify-between gap-2">
            <MeterLabel className="flex min-w-0 items-center gap-2">
              <CloudStorageIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              <span className="truncate">Cloud storage</span>
            </MeterLabel>
            <MeterValue className="shrink-0 text-muted-foreground">{describeStorage}</MeterValue>
          </div>
          <MeterTrack>
            <MeterIndicator />
          </MeterTrack>
        </Meter>
        <ul className="flex flex-col gap-2 text-density-footnote">
          {storageFolders.map((folder) => (
            <li className="flex items-center justify-between gap-2" key={folder.name}>
              <span className="truncate text-foreground">{folder.name}</span>
              <span className="shrink-0 text-muted-foreground tabular-nums">{folder.size}</span>
            </li>
          ))}
        </ul>
      </CardPanel>
      <CardFooter>
        <Button size="sm">Get more storage</Button>
      </CardFooter>
    </Card>
  );
}
