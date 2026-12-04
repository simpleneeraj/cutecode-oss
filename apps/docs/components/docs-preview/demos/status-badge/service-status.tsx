"use client";

import { Card, CardAction, CardDescription, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { StatusBadge } from "@cutecode/ui/tactile/status-badge";
import { Tone } from "@cutecode/ui/tactile/tone";
import { DangerTriangleIcon } from "@solar-icons/react/linear/danger-triangle";
import { SettingsIcon } from "@solar-icons/react/linear/settings";

enum ServiceHealth {
  Operational = "operational",
  Slow = "slow",
  Maintenance = "maintenance",
}

const services = [
  { name: "API", health: ServiceHealth.Operational },
  { name: "Dashboard", health: ServiceHealth.Operational },
  { name: "Webhooks", health: ServiceHealth.Slow },
  { name: "Email delivery", health: ServiceHealth.Maintenance },
];

function ServiceBadge({ health }: { health: ServiceHealth }) {
  if (health === ServiceHealth.Slow) {
    return <StatusBadge icon={DangerTriangleIcon}>Slow</StatusBadge>;
  }
  if (health === ServiceHealth.Maintenance) {
    return <StatusBadge icon={SettingsIcon}>Maintenance</StatusBadge>;
  }
  return <StatusBadge tone={Tone.Accent}>Operational</StatusBadge>;
}

export function StatusBadgeServiceStatus() {
  return (
    <Card className="w-full max-w-md min-w-0">
      <CardHeader>
        <CardTitle>System status</CardTitle>
        <CardDescription>Updated 1 min ago</CardDescription>
        <CardAction>
          <StatusBadge icon={DangerTriangleIcon}>Partial outage</StatusBadge>
        </CardAction>
      </CardHeader>
      <CardPanel>
        <ul className="flex flex-col divide-y divide-border">
          {services.map((service) => (
            <li className="flex min-w-0 items-center justify-between gap-3 py-2.5" key={service.name}>
              <span className="min-w-0 truncate text-density-subheadline font-medium">{service.name}</span>
              <ServiceBadge health={service.health} />
            </li>
          ))}
        </ul>
      </CardPanel>
    </Card>
  );
}
