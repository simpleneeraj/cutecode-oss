"use client";

import { Fragment, use, useState } from "react";

import { PluginRuntimeContext } from "../../plugins/runtime-context";
import { EventDetails } from "../event-details";
import type { EventOccurrence } from "../../types";
import { QuickEventForm } from "./form";
import { draftOf, editedEventValues, newEventValues, occurrenceTiming, slotTiming } from "./schema";
import { ScopeAsk } from "./scope-ask";
import { quickEventCopy } from "./session";
import {
  QuickEventMode,
  type QuickEventAccess,
  type QuickEventActions,
  type QuickEventContext,
  type QuickEventTarget,
  type RepeatSlot,
} from "./target";
import { useScopeAsk } from "./use-scope-ask";

type QuickEventContentProps = {
  target: QuickEventTarget;
  isSaving: boolean;
  context: QuickEventContext;
  actions: QuickEventActions;
  repeat?: RepeatSlot;
};

const fullAccess: QuickEventAccess = {
  canDelete: true,
  canEdit: () => true,
};

type OccurrenceContentProps = Omit<QuickEventContentProps, "target"> & {
  occurrence: EventOccurrence;
};

function EditForm({ occurrence, isSaving, context, actions, repeat }: OccurrenceContentProps) {
  const timing = occurrenceTiming(occurrence, context.settings);
  const isSeriesException = occurrence.event.seriesId !== undefined;
  const eventId = occurrence.event.seriesId ?? occurrence.event.id;
  const defaults = { ...editedEventValues(occurrence), meta: context.fields?.valuesOf(eventId) ?? {} };
  const setup = { defaults, timing, submitLabel: quickEventCopy.save, isSaving, isSeriesException };

  return (
    <QuickEventForm
      context={context}
      onSubmit={(values) => actions.onSave(draftOf(values, timing, occurrence))}
      repeat={repeat}
      setup={setup}
    />
  );
}

function OccurrenceContent({ occurrence, isSaving, context, actions, repeat }: OccurrenceContentProps) {
  const [isEditing, setIsEditing] = useState(false);
  const scope = useScopeAsk(actions, occurrence);
  const access = context.access ?? fullAccess;
  const detailActions = {
    onEdit: access.canEdit(occurrence) ? () => setIsEditing(true) : undefined,
    onDelete: access.canDelete ? () => scope.actions.onDelete(occurrence) : undefined,
  };

  return (
    <Fragment>
      {isEditing ? (
        <EditForm
          actions={scope.actions}
          context={context}
          isSaving={isSaving}
          occurrence={occurrence}
          repeat={repeat}
        />
      ) : (
        <EventDetails actions={detailActions} context={context} occurrence={occurrence} />
      )}
      <ScopeAsk isSaving={isSaving} onCancel={scope.cancel} onChoose={scope.choose} request={scope.request} />
    </Fragment>
  );
}

function QuickEventContent({ target, isSaving, context, actions, repeat }: QuickEventContentProps) {
  const runtime = use(PluginRuntimeContext);
  if (target.mode === QuickEventMode.Read) {
    return (
      <OccurrenceContent
        actions={actions}
        context={context}
        isSaving={isSaving}
        occurrence={target.occurrence}
        repeat={repeat}
      />
    );
  }
  const timing = slotTiming(target.slot, context.settings);
  const defaults = { ...newEventValues(target.slot, context.calendars), meta: context.fields?.valuesOf(null) ?? {} };
  const setup = { defaults, timing, submitLabel: quickEventCopy.add, isSaving };
  return (
    <Fragment>
      <QuickEventForm
        context={context}
        onSubmit={(values) => actions.onSave(draftOf(values, timing, null))}
        repeat={repeat}
        setup={setup}
      />
      {runtime.renderSlotActions(target.slot)}
    </Fragment>
  );
}

export { QuickEventContent };
