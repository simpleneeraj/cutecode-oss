"use client";

import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import {
  ListGroup,
  ListGroupChevron,
  ListGroupFooter,
  ListGroupHeader,
  ListGroupRow,
  ListGroupRows,
  ListGroupTitle,
  ListGroupValue,
} from "@cutecode/ui/tactile/list-group";
import { Tone } from "@cutecode/ui/tactile/tone";
import { CrownStarIcon } from "@solar-icons/react/linear/crown-star";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { Logout2Icon } from "@solar-icons/react/linear/logout-2";
import { ShieldCheckIcon } from "@solar-icons/react/linear/shield-check";

export function ListGroupAccount() {
  return (
    <div className="flex w-full flex-col gap-6">
      <ListGroup>
        <ListGroupRows>
          <ListGroupRow render={<button className="text-start" type="button" />}>
            <Avatar>
              <AvatarFallback>MC</AvatarFallback>
            </Avatar>
            <ListGroupTitle subtitle="maya@northwind.studio">
              <span className="truncate">Maya Chen</span>
            </ListGroupTitle>
            <ListGroupChevron />
          </ListGroupRow>
        </ListGroupRows>
      </ListGroup>
      <ListGroup>
        <ListGroupHeader>Account</ListGroupHeader>
        <ListGroupRows>
          <ListGroupRow icon={CrownStarIcon} render={<button className="text-start" type="button" />} tone={Tone.Accent}>
            <ListGroupTitle>Plan</ListGroupTitle>
            <ListGroupValue>Pro</ListGroupValue>
            <ListGroupChevron />
          </ListGroupRow>
          <ListGroupRow icon={LetterIcon} render={<button className="text-start" type="button" />}>
            <ListGroupTitle>Email updates</ListGroupTitle>
            <ListGroupValue>Weekly</ListGroupValue>
            <ListGroupChevron />
          </ListGroupRow>
          <ListGroupRow icon={ShieldCheckIcon} render={<button className="text-start" type="button" />}>
            <ListGroupTitle subtitle="Two-step sign in is on">Password and security</ListGroupTitle>
            <ListGroupChevron />
          </ListGroupRow>
        </ListGroupRows>
        <ListGroupFooter>Your plan renews on January 4.</ListGroupFooter>
      </ListGroup>
      <ListGroup>
        <ListGroupRows>
          <ListGroupRow icon={Logout2Icon} render={<button className="text-start" type="button" />}>
            <ListGroupTitle>
              <span className="text-destructive">Sign out</span>
            </ListGroupTitle>
          </ListGroupRow>
        </ListGroupRows>
      </ListGroup>
    </div>
  );
}
