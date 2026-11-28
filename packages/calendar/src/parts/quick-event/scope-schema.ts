import { ChangeScope } from "../../types";
import { object, oneOf, type InferOutput } from "../../validate";

export const scopeSchema = object({
  scope: oneOf(ChangeScope),
});

export type ScopeValues = InferOutput<typeof scopeSchema>;

export const scopeDefaults: ScopeValues = {
  scope: ChangeScope.Following,
};
