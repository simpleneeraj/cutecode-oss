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

export function useControllableState<Value>({
  value,
  defaultValue,
  onChange,
}: ControllableStateInput<Value>): [Value, (next: Value) => void] {
  const [ownValue, setOwnValue] = useState(defaultValue);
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
