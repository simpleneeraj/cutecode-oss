import { useState } from "react";

export type ControllableStateInput<Value> = {
  value: Value | undefined;
  defaultValue: Value | (() => Value);
  onChange?: (value: Value) => void;
};

export type ControllableChange = {
  shouldStore: boolean;
  shouldNotify: boolean;
};

export function controllableChange<Value>(isControlled: boolean, current: Value, next: Value): ControllableChange {
  const isChanged = !Object.is(current, next);
  return { shouldStore: !isControlled && isChanged, shouldNotify: isChanged };
}

function isPlainValue(value: unknown): boolean {
  return value === null || (typeof value !== "object" && typeof value !== "function");
}

export function needsAdopting<Value>(value: Value | undefined, ownValue: Value): value is Value {
  return value !== undefined && isPlainValue(value) && !Object.is(value, ownValue);
}

export function useControllableState<Value>({
  value,
  defaultValue,
  onChange,
}: ControllableStateInput<Value>): [Value, (next: Value) => void] {
  const [ownValue, setOwnValue] = useState(defaultValue);
  if (needsAdopting(value, ownValue)) {
    setOwnValue(() => value);
  }
  const isControlled = value !== undefined;
  const current = isControlled ? value : ownValue;
  const setValue = (next: Value) => {
    const change = controllableChange(isControlled, current, next);
    if (change.shouldStore) {
      setOwnValue(() => next);
    }
    if (change.shouldNotify) {
      onChange?.(next);
    }
  };
  return [current, setValue];
}
