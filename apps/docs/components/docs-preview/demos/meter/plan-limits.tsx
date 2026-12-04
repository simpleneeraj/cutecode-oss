"use client";

import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@cutecode/ui/components/meter";
import { CodeIcon } from "@solar-icons/react/linear/code";
import { DangerTriangleIcon } from "@solar-icons/react/linear/danger-triangle";
import { FolderIcon } from "@solar-icons/react/linear/folder";
import { UsersGroupRoundedIcon } from "@solar-icons/react/linear/users-group-rounded";

type PlanLimit = {
  name: string;
  unit: string;
  used: number;
  limit: number;
  icon: typeof CodeIcon;
};

const warningShare = 0.9;

const planLimits: PlanLimit[] = [
  { name: "Seats", unit: "seats", used: 8, limit: 10, icon: UsersGroupRoundedIcon },
  { name: "Projects", unit: "projects", used: 3, limit: 5, icon: FolderIcon },
  { name: "API calls this month", unit: "calls", used: 9400, limit: 10000, icon: CodeIcon },
];

function isNearLimit(limit: PlanLimit) {
  return limit.used / limit.limit >= warningShare;
}

function PlanLimitMeter({ limit }: { limit: PlanLimit }) {
  const nearLimit = isNearLimit(limit);
  const limitText = limit.limit.toLocaleString("en-US");
  const LimitIcon = limit.icon;

  return (
    <Meter
      getAriaValueText={(formattedValue) => `${formattedValue} of ${limitText} ${limit.unit}`}
      locale="en-US"
      max={limit.limit}
      value={limit.used}
    >
      <div className="flex items-center justify-between gap-2">
        <MeterLabel className="flex min-w-0 items-center gap-2">
          <LimitIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          <span className="truncate">{limit.name}</span>
        </MeterLabel>
        <MeterValue className="shrink-0 text-muted-foreground">
          {(formattedValue) => `${formattedValue} of ${limitText}`}
        </MeterValue>
      </div>
      <MeterTrack>
        <MeterIndicator className={nearLimit ? "bg-warning" : undefined} />
      </MeterTrack>
      {nearLimit && (
        <p className="flex items-center gap-1.5 text-density-footnote text-warning-foreground">
          <DangerTriangleIcon aria-hidden="true" className="size-4 shrink-0" />
          {`Almost at your limit of ${limitText} ${limit.unit}.`}
        </p>
      )}
    </Meter>
  );
}

export function MeterPlanLimits() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      {planLimits.map((limit) => (
        <PlanLimitMeter key={limit.name} limit={limit} />
      ))}
    </div>
  );
}
