"use client";

import { Input } from "@cutecode/ui/components/input";
import { CalendarIcon } from "@solar-icons/react/linear/calendar";
import { MapPointIcon } from "@solar-icons/react/linear/map-point";
import { UsersGroupRoundedIcon } from "@solar-icons/react/linear/users-group-rounded";
import { Fragment, useState } from "react";

import type { Calendar } from "../../types";
import { CalendarSelect } from "./calendar-select";
import { InviteeField } from "./invitee-field";
import { FormRow } from "./rows";
import { quickEventErrors, quickEventLimits } from "./schema";
import { quickEventStyles } from "./style";

type CalendarRowProps = {
  calendars: Calendar[];
  defaultValue: string;
  error: string | undefined;
};

type InviteeRowProps = {
  defaultValue: string[];
};

type PlaceRowProps = {
  defaultValue: string;
};

const placeCopy = {
  label: "Place",
  placeholder: "Add place",
};

const styles = quickEventStyles();

function CalendarRow({ calendars, defaultValue, error }: CalendarRowProps) {
  const hint = calendars.length === 0 ? quickEventErrors.noCalendar : error;

  return (
    <Fragment>
      <FormRow icon={CalendarIcon}>
        <div className={styles.field()}>
          <CalendarSelect calendars={calendars} defaultValue={defaultValue} name="calendarId" />
        </div>
      </FormRow>
      {hint && <p className={styles.hint()}>{hint}</p>}
    </Fragment>
  );
}

function InviteeRow({ defaultValue }: InviteeRowProps) {
  const [invitees, setInvitees] = useState(defaultValue);

  return (
    <FormRow icon={UsersGroupRoundedIcon}>
      <InviteeField invitees={invitees} onInviteesChange={setInvitees} />
      {invitees.map((name) => (
        <input key={name} name="invitees" type="hidden" value={name} />
      ))}
    </FormRow>
  );
}

function PlaceRow({ defaultValue }: PlaceRowProps) {
  return (
    <FormRow icon={MapPointIcon}>
      <Input
        aria-label={placeCopy.label}
        className={styles.field()}
        defaultValue={defaultValue}
        maxLength={quickEventLimits.place}
        name="place"
        nativeInput
        placeholder={placeCopy.placeholder}
        size="sm"
      />
    </FormRow>
  );
}

export { CalendarRow, InviteeRow, PlaceRow };
