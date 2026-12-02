"use client";

import {
  ListGroup,
  ListGroupChevron,
  ListGroupRow,
  ListGroupRows,
  ListGroupTitle,
} from "@cutecode/ui/tactile/list-group";
import { SettingsIcon } from "@solar-icons/react/linear/settings";
import Link from "next/link";

export function ListGroupLinks() {
  return (
    <ListGroup>
      <ListGroupRows>
        <ListGroupRow icon={SettingsIcon} render={<Link href="/docs/components/list-group" />}>
          <ListGroupTitle>Settings</ListGroupTitle>
          <ListGroupChevron />
        </ListGroupRow>
      </ListGroupRows>
    </ListGroup>
  );
}
