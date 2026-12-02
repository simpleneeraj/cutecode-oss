"use client";

import { ListGroup, ListGroupRow, ListGroupRows, ListGroupTitle } from "@cutecode/ui/tactile/list-group";
import { Tone } from "@cutecode/ui/tactile/tone";
import { BellIcon } from "@solar-icons/react/linear/bell";

export function ListGroupTones() {
  return (
    <ListGroup>
      <ListGroupRows>
        <ListGroupRow icon={BellIcon} tone={Tone.Accent}>
          <ListGroupTitle>Accent</ListGroupTitle>
        </ListGroupRow>
        <ListGroupRow icon={BellIcon} tone={Tone.Gray}>
          <ListGroupTitle>Gray</ListGroupTitle>
        </ListGroupRow>
        <ListGroupRow icon={BellIcon} tone={Tone.Neutral}>
          <ListGroupTitle>Neutral</ListGroupTitle>
        </ListGroupRow>
      </ListGroupRows>
    </ListGroup>
  );
}
