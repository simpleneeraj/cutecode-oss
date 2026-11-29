import type { CalendarEventChange, CalendarProps } from "../calendar/props";
import { hasChangeHooks, runAfterChange, runBeforeChange } from "./hooks";
import { PluginToastKind, type ActivePlugin, type PluginToast } from "./types";

export type ChangeHost = {
  props: CalendarProps;
  speak: (text: string) => void;
  toast: (toast: PluginToast) => void;
};

export type ChangeRunner = (change: CalendarEventChange) => unknown;

type SavingRunner = (change: CalendarEventChange) => Promise<unknown>;

export const changeCopy = {
  denied: "That change is not allowed.",
};

function hookedChange(active: ActivePlugin[], hostOf: () => ChangeHost): SavingRunner {
  return async (proposed) => {
    const verdict = await runBeforeChange(active, proposed);
    if (!verdict.allow) {
      const reason = verdict.reason ?? changeCopy.denied;
      hostOf().speak(reason);
      hostOf().toast({ title: reason, kind: PluginToastKind.Warning });
      throw new Error(reason);
    }
    const result = await hostOf().props.onEventChange?.(proposed);
    runAfterChange(active, proposed);
    return result;
  };
}

export function queuedByEvent(run: SavingRunner): SavingRunner {
  const queues = new Map<string, Promise<unknown>>();
  return (proposed) => {
    const { id } = proposed.event;
    const previous = queues.get(id) ?? Promise.resolve();
    const next = previous.catch(() => undefined).then(() => run(proposed));
    const release = () => {
      if (queues.get(id) === next) {
        queues.delete(id);
      }
    };
    queues.set(id, next);
    next.then(release, release);
    return next;
  };
}

export function changeRunnerOf(active: ActivePlugin[], hostOf: () => ChangeHost): ChangeRunner {
  if (!hasChangeHooks(active)) {
    return (proposed) => hostOf().props.onEventChange?.(proposed);
  }
  const run = queuedByEvent(hookedChange(active, hostOf));
  return (proposed) => {
    const saving = run(proposed);
    saving.catch(() => undefined);
    return saving;
  };
}
