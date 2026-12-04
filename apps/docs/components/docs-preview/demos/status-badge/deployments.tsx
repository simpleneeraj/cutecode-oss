"use client";

import {
  ListGroup,
  ListGroupFooter,
  ListGroupHeader,
  ListGroupRow,
  ListGroupRows,
  ListGroupTitle,
  ListGroupValue,
} from "@cutecode/ui/tactile/list-group";
import { StatusBadge } from "@cutecode/ui/tactile/status-badge";
import { Tone } from "@cutecode/ui/tactile/tone";
import { CloseCircleIcon } from "@solar-icons/react/linear/close-circle";
import { RefreshIcon } from "@solar-icons/react/linear/refresh";

export function StatusBadgeDeployments() {
  return (
    <div className="flex w-full max-w-md min-w-0 flex-col">
      <ListGroup>
        <ListGroupHeader>Recent deploys</ListGroupHeader>
        <ListGroupRows>
          <ListGroupRow>
            <ListGroupTitle subtitle="Fix checkout redirect, 2 min ago">
              <span className="truncate">Production</span>
            </ListGroupTitle>
            <ListGroupValue>
              <StatusBadge tone={Tone.Accent}>Ready</StatusBadge>
            </ListGroupValue>
          </ListGroupRow>
          <ListGroupRow>
            <ListGroupTitle subtitle="Add team invites, 1 min ago">
              <span className="truncate">Preview</span>
            </ListGroupTitle>
            <ListGroupValue>
              <StatusBadge icon={RefreshIcon} tone={Tone.Gray}>
                Building
              </StatusBadge>
            </ListGroupValue>
          </ListGroupRow>
          <ListGroupRow>
            <ListGroupTitle subtitle="Update pricing copy, 1 hr ago">
              <span className="truncate">Preview</span>
            </ListGroupTitle>
            <ListGroupValue>
              <StatusBadge icon={CloseCircleIcon} tone={Tone.Gray}>
                Failed
              </StatusBadge>
            </ListGroupValue>
          </ListGroupRow>
        </ListGroupRows>
        <ListGroupFooter>Builds from the main branch go to production.</ListGroupFooter>
      </ListGroup>
    </div>
  );
}
