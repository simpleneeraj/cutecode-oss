"use client";

import { text } from "@cutecode/calendar/validate";
import { Button } from "@cutecode/ui/components/button";
import { Input } from "@cutecode/ui/components/input";

import { FixKind, fixCopy, fixKindOf, textPhrase, type EditedChip } from "./fix";
import { choiceOptions, currentKeyOf, type FixContext } from "./options";
import { fixOptionStyles, fixPanelStyles } from "./style";

type FixPanelProps = {
  chip: EditedChip;
  source: FixContext;
  onFix: (chip: EditedChip, phrase: string) => void;
};

const fixLimits = {
  text: 200,
};

const textFixSchema = text({ max: { length: fixLimits.text } });

const panelCopy = {
  done: "Done",
  pick: (field: string) => `Pick ${field.toLowerCase()}`,
  edit: (field: string) => `Edit ${field.toLowerCase()}`,
};

const styles = fixPanelStyles();

function ChoiceStrip({ chip, source, onFix }: FixPanelProps) {
  const options = choiceOptions(chip.field, source);
  const currentKey = chip.isMissing ? null : currentKeyOf(chip.field, source.draft);
  const label = panelCopy.pick(fixCopy.fields[chip.field]);

  return (
    <div aria-label={label} className={styles.strip()} role="group">
      {options.map((option) => (
        <button
          key={option.key}
          aria-pressed={option.key === currentKey}
          className={fixOptionStyles({ isSelected: option.key === currentKey })}
          onClick={() => onFix(chip, option.phrase)}
          type="button"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

function TextFix({ chip, onFix }: Omit<FixPanelProps, "source">) {
  const label = panelCopy.edit(fixCopy.fields[chip.field]);
  const fixText = (formData: FormData) => {
    const result = textFixSchema["~standard"].validate(formData.get("value"));
    const isValid = result.issues === undefined;
    if (isValid) {
      onFix(chip, textPhrase(chip.field, result.value));
    }
  };

  return (
    <form action={fixText} className={styles.form()}>
      <Input
        aria-label={label}
        autoFocus
        className={styles.input()}
        defaultValue={chip.label}
        maxLength={fixLimits.text}
        name="value"
        type="text"
      />
      <Button size="sm" type="submit" variant="tinted">
        {panelCopy.done}
      </Button>
    </form>
  );
}

function FixPanel({ chip, source, onFix }: FixPanelProps) {
  const isChoice = fixKindOf(chip.field) === FixKind.Choice;

  return (
    <div className={styles.root()}>
      <span className={styles.title()}>{fixCopy.fields[chip.field]}</span>
      {isChoice ? (
        <ChoiceStrip chip={chip} onFix={onFix} source={source} />
      ) : (
        <TextFix key={chip.key} chip={chip} onFix={onFix} />
      )}
    </div>
  );
}

export { FixPanel };
