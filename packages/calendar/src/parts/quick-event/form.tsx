"use client";

import { Button } from "@cutecode/ui/components/button";
import { Form } from "@cutecode/ui/components/form";
import { RepeatIcon } from "@solar-icons/react/linear/repeat";
import { useActionState, useState } from "react";

import type { Recurrence, ViewSettings } from "../../types";
import { fieldErrors } from "../../validate";
import { datesWhen, timedWhen } from "../event-details/when";
import { ExtraFields } from "./extra-fields";
import { readQuickEvent } from "./form-data";
import { CalendarRow, InviteeRow, PlaceRow } from "./form-fields";
import { PendingLabel, pendingCopy } from "./pending-label";
import { LockedRepeat } from "./repeat-field";
import { FormRow, TitleField, WhenRow } from "./rows";
import { quickEventSchema, writableCalendars, type EventTiming, type QuickEventValues } from "./schema";
import { quickEventStyles } from "./style";
import type { QuickEventContext, RepeatSlot } from "./target";

export type QuickEventFormSetup = {
  defaults: QuickEventValues;
  timing: EventTiming;
  submitLabel: string;
  isSaving: boolean;
  isSeriesException?: boolean;
};

type QuickEventFormProps = {
  setup: QuickEventFormSetup;
  context: QuickEventContext;
  repeat?: RepeatSlot;
  onSubmit: (values: QuickEventValues) => void;
};

const styles = quickEventStyles();

function timingWhen(timing: EventTiming, settings: ViewSettings) {
  if (timing.allDay) {
    return datesWhen({ start: timing.start, end: timing.end }, settings);
  }
  return timedWhen(timing.range, settings);
}

type EditorState = {
  errors: Record<string, string>;
  values: QuickEventValues;
  submitCount: number;
};

type RepeatRowProps = {
  repeat?: RepeatSlot;
  value: Recurrence | null;
  onValueChange: (value: Recurrence | null) => void;
  setup: QuickEventFormSetup;
  settings: ViewSettings;
};

function RepeatRow({ repeat, value, onValueChange, setup, settings }: RepeatRowProps) {
  const field = { value, onValueChange, start: setup.timing.start, settings, isSeriesException: setup.isSeriesException };

  return (
    <FormRow icon={RepeatIcon}>
      <div className={styles.field()}>{repeat ? repeat(field) : <LockedRepeat />}</div>
    </FormRow>
  );
}

function useEditorAction({ setup, context, onSubmit }: Omit<QuickEventFormProps, "repeat">) {
  const [recurrence, setRecurrence] = useState(setup.defaults.recurrence);
  const save = (previous: EditorState, formData: FormData): EditorState => {
    const input = readQuickEvent(formData, context.fields?.list);
    const result = quickEventSchema["~standard"].validate(input);
    const submitCount = previous.submitCount + 1;
    if (result.issues !== undefined) {
      return { errors: fieldErrors(result.issues), values: { ...input, recurrence }, submitCount };
    }
    const values = { ...result.value, recurrence };
    onSubmit(values);
    return { errors: {}, values, submitCount };
  };
  const [state, formAction] = useActionState(save, { errors: {}, values: setup.defaults, submitCount: 0 });
  return { state, formAction, recurrence, setRecurrence };
}

function QuickEventForm({ setup, context, repeat, onSubmit }: QuickEventFormProps) {
  const { state, formAction, recurrence, setRecurrence } = useEditorAction({ setup, context, onSubmit });
  const calendars = writableCalendars(context.calendars);
  const canSave = !setup.isSaving && calendars.length > 0;
  const { values } = state;

  return (
    <Form key={state.submitCount} action={formAction} className={styles.form()} errors={state.errors}>
      <TitleField defaultValue={values.title} />
      <WhenRow when={timingWhen(setup.timing, context.settings)} />
      <RepeatRow
        onValueChange={setRecurrence}
        repeat={repeat}
        settings={context.settings}
        setup={setup}
        value={recurrence}
      />
      <CalendarRow calendars={calendars} defaultValue={values.calendarId} error={state.errors.calendarId} />
      <InviteeRow defaultValue={values.invitees} error={state.errors.invitees} />
      <PlaceRow defaultValue={values.place} />
      {context.fields && <ExtraFields fields={context.fields.list} values={values.meta} />}
      <div aria-hidden="true" className={styles.separator()} />
      <div className={styles.actions()}>
        <Button aria-busy={setup.isSaving} className={styles.submit()} disabled={!canSave} size="sm" type="submit">
          <PendingLabel isPending={setup.isSaving} label={setup.submitLabel} pendingLabel={pendingCopy.saving} />
        </Button>
      </div>
    </Form>
  );
}

export { QuickEventForm };
