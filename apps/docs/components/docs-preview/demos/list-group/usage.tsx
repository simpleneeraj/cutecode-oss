"use client";

import {
  ListGroup,
  ListGroupRow,
  ListGroupRows,
  ListGroupTitle,
  ListGroupValue,
} from "@cutecode/ui/tactile/list-group";
import { BellIcon } from "@solar-icons/react/linear/bell";

export function ListGroupUsage() {
  return (
    <ListGroup>
      <ListGroupRows>
        <ListGroupRow icon={BellIcon}>
          <ListGroupTitle>Notifications</ListGroupTitle>
          <ListGroupValue>On</ListGroupValue>
        </ListGroupRow>
      </ListGroupRows>
    </ListGroup>
  );
}
