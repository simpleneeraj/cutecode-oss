"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableVariant,
} from "@cutecode/ui/components/table";
import { StatusBadge } from "@cutecode/ui/tactile/status-badge";
import { Tone } from "@cutecode/ui/tactile/tone";
import { ClockCircleIcon } from "@solar-icons/react/linear/clock-circle";
import { DangerCircleIcon } from "@solar-icons/react/linear/danger-circle";

enum DomainState {
  Verified = "verified",
  Pending = "pending",
  Invalid = "invalid",
}

const domains = [
  { name: "northwind.app", state: DomainState.Verified },
  { name: "www.northwind.app", state: DomainState.Verified },
  { name: "docs.northwind.app", state: DomainState.Pending },
  { name: "shop.northwind.app", state: DomainState.Invalid },
];

function DomainBadge({ state }: { state: DomainState }) {
  if (state === DomainState.Pending) {
    return <StatusBadge icon={ClockCircleIcon}>Waiting for DNS</StatusBadge>;
  }
  if (state === DomainState.Invalid) {
    return <StatusBadge icon={DangerCircleIcon}>Check records</StatusBadge>;
  }
  return <StatusBadge tone={Tone.Accent}>Verified</StatusBadge>;
}

export function StatusBadgeDomains() {
  return (
    <div className="w-full max-w-md min-w-0">
      <Table variant={TableVariant.Card}>
        <TableHeader>
          <TableRow>
            <TableHead>Domain</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {domains.map((domain) => (
            <TableRow key={domain.name}>
              <TableCell className="font-medium">{domain.name}</TableCell>
              <TableCell>
                <DomainBadge state={domain.state} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
