"use client";

import { Button } from "@cutecode/ui/components/button";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@cutecode/ui/components/collapsible";
import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from "@cutecode/ui/components/frame";
import { AltArrowDownIcon } from "@solar-icons/react/linear/alt-arrow-down";
import { TrashBinMinimalisticIcon } from "@solar-icons/react/linear/trash-bin-minimalistic";
import { useState } from "react";

type Webhook = {
  id: string;
  url: string;
  events: string[];
};

const initialWebhooks: Webhook[] = [
  { id: "deploys", url: "https://api.acme.dev/hooks/deploys", events: ["deploy.succeeded", "deploy.failed"] },
  { id: "billing", url: "https://billing.acme.dev/events", events: ["invoice.paid", "invoice.overdue"] },
];

type WebhookPanelProps = {
  webhook: Webhook;
  onDelete: () => void;
};

function WebhookPanel({ webhook, onDelete }: WebhookPanelProps) {
  return (
    <FramePanel>
      <Collapsible className="flex min-w-0 flex-col">
        <div className="flex min-w-0 items-center gap-2">
          <CollapsibleTrigger className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-control text-start text-sm font-medium outline-none focus-visible:shadow-focus data-panel-open:[&_svg]:rotate-180">
            <AltArrowDownIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            <span className="truncate">{webhook.url}</span>
          </CollapsibleTrigger>
          <Button aria-label={`Delete ${webhook.url}`} onClick={onDelete} size="icon-sm" variant="ghost">
            <TrashBinMinimalisticIcon aria-hidden="true" />
          </Button>
        </div>
        <CollapsiblePanel>
          <ul className="flex flex-col gap-1 ps-6 pt-2 text-sm text-muted-foreground">
            {webhook.events.map((event) => (
              <li className="font-mono" key={event}>
                {event}
              </li>
            ))}
          </ul>
        </CollapsiblePanel>
      </Collapsible>
    </FramePanel>
  );
}

export function FrameWebhooks() {
  const [webhooks, setWebhooks] = useState(initialWebhooks);
  const hasWebhooks = webhooks.length > 0;

  function deleteWebhook(id: string) {
    setWebhooks((current) => current.filter((webhook) => webhook.id !== id));
  }

  return (
    <Frame className="w-full max-w-md min-w-0">
      <FrameHeader>
        <FrameTitle>Webhooks</FrameTitle>
        <FrameDescription>Endpoints that hear about deploys and invoices.</FrameDescription>
      </FrameHeader>
      {hasWebhooks ? (
        webhooks.map((webhook) => (
          <WebhookPanel key={webhook.id} onDelete={() => deleteWebhook(webhook.id)} webhook={webhook} />
        ))
      ) : (
        <FramePanel className="text-sm text-muted-foreground">No webhooks yet. Add an endpoint to get events.</FramePanel>
      )}
      <FrameFooter>
        <Button size="sm" variant="gray">
          Add endpoint
        </Button>
      </FrameFooter>
    </Frame>
  );
}
