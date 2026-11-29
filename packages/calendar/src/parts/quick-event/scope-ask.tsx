"use client";

import { Button } from "@cutecode/ui/components/button";
import { Label } from "@cutecode/ui/components/label";
import { Radio, RadioGroup } from "@cutecode/ui/components/radio-group";

import { ResponsiveDialog } from "../overlay/responsive-dialog";
import { PendingLabel, pendingCopy } from "./pending-label";
import {
  ScopeRequestKind,
  scopeCopy,
  scopeDialogCopy,
  scopeOptions,
  type ScopeRequest,
} from "./scope";
import { scopeDefaults, scopeSchema } from "./scope-schema";
import { scopeStyles } from "./style";
import type { ChangeScope } from "../../types";

type ScopeAskProps = {
  request: ScopeRequest | null;
  isSaving: boolean;
  onChoose: (scope: ChangeScope) => void;
  onCancel: () => void;
};

type ScopeFormProps = {
  request: ScopeRequest;
  isSaving: boolean;
  onChoose: (scope: ChangeScope) => void;
};

const styles = scopeStyles();

function ScopeCards() {
  return (
    <RadioGroup
      aria-label={scopeCopy.description}
      className={styles.options()}
      defaultValue={scopeDefaults.scope}
      name="scope"
    >
      {scopeOptions.map((option) => (
        <Label key={option.scope} className={styles.card()}>
          <Radio value={option.scope} />
          <span className={styles.text()}>
            <span className={styles.label()}>{option.label}</span>
            <span className={styles.detail()}>{option.detail}</span>
          </span>
        </Label>
      ))}
    </RadioGroup>
  );
}

function ScopeForm({ request, isSaving, onChoose }: ScopeFormProps) {
  const isDelete = request.kind === ScopeRequestKind.Delete;
  const choose = (formData: FormData) => {
    const result = scopeSchema["~standard"].validate({ scope: formData.get("scope") });
    const isChosen = result.issues === undefined;
    if (isChosen) {
      onChoose(result.value.scope);
    }
  };

  return (
    <form action={choose} className={styles.form()}>
      <ScopeCards />
      <div className={styles.actions()}>
        <Button
          aria-busy={isSaving}
          className={styles.action()}
          disabled={isSaving}
          type="submit"
          variant={isDelete ? "destructive" : "default"}
        >
          <PendingLabel
            isPending={isSaving}
            label={isDelete ? scopeCopy.delete : scopeCopy.save}
            pendingLabel={isDelete ? pendingCopy.deleting : pendingCopy.saving}
          />
        </Button>
      </div>
    </form>
  );
}

function ScopeAsk({ request, isSaving, onChoose, onCancel }: ScopeAskProps) {
  return (
    <ResponsiveDialog copyOf={scopeDialogCopy} dismiss={{ isSaving, onClose: onCancel }} value={request}>
      {(shown) => <ScopeForm isSaving={isSaving} onChoose={onChoose} request={shown} />}
    </ResponsiveDialog>
  );
}

export { ScopeAsk };
