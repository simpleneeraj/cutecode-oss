import * as z from "zod/mini";

import { ChangeScope } from "../../types";

export const scopeSchema = z.object({
  scope: z.enum(ChangeScope),
});

export type ScopeValues = z.infer<typeof scopeSchema>;

export const scopeDefaults: ScopeValues = {
  scope: ChangeScope.Following,
};
