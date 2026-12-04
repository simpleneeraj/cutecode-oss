"use client";

import { Button } from "@cutecode/ui/components/button";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@cutecode/ui/components/card";
import { StatusBadge } from "@cutecode/ui/tactile/status-badge";
import { Tone } from "@cutecode/ui/tactile/tone";
import { BoxIcon } from "@solar-icons/react/linear/box";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { DeliveryIcon } from "@solar-icons/react/linear/delivery";
import type { Icon } from "@solar-icons/react/lib/types";
import { useState } from "react";

enum OrderStatus {
  Packing = "packing",
  Shipped = "shipped",
  Delivered = "delivered",
}

type OrderStep = {
  label: string;
  icon: Icon;
  tone: Tone;
  hint: string;
  action: string;
  next: OrderStatus;
};

const orderSteps: Record<OrderStatus, OrderStep> = {
  [OrderStatus.Packing]: {
    label: "Packing",
    icon: BoxIcon,
    tone: Tone.Gray,
    hint: "Ships from Portland within 1 day.",
    action: "Mark as shipped",
    next: OrderStatus.Shipped,
  },
  [OrderStatus.Shipped]: {
    label: "Shipped",
    icon: DeliveryIcon,
    tone: Tone.Gray,
    hint: "Arrives Thursday, December 10.",
    action: "Mark as delivered",
    next: OrderStatus.Delivered,
  },
  [OrderStatus.Delivered]: {
    label: "Delivered",
    icon: CheckCircleIcon,
    tone: Tone.Accent,
    hint: "Left at the front door on December 9.",
    action: "Start over",
    next: OrderStatus.Packing,
  },
};

export function StatusBadgeOrderTracking() {
  const [status, setStatus] = useState(OrderStatus.Packing);
  const step = orderSteps[status];

  return (
    <Card className="w-full max-w-sm min-w-0">
      <CardHeader>
        <CardTitle>Order 1042</CardTitle>
        <CardDescription>{step.hint}</CardDescription>
        <CardAction aria-live="polite">
          <StatusBadge icon={step.icon} tone={step.tone}>
            {step.label}
          </StatusBadge>
        </CardAction>
      </CardHeader>
      <CardFooter className="justify-end border-t py-4">
        <Button onClick={() => setStatus(step.next)} size="sm" variant="gray">
          {step.action}
        </Button>
      </CardFooter>
    </Card>
  );
}
