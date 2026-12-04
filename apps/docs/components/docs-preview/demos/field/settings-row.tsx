import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { Switch } from "@cutecode/ui/components/switch";

import { fieldSettingsRowStyles } from "./settings-row.style";

const editorSettings = [
  {
    name: "autoSave",
    title: "Save drafts as you write",
    description: "Keeps your last change if the tab closes.",
    isOn: true,
  },
  {
    name: "wordCount",
    title: "Show word count",
    description: "Adds a count under the editor.",
    isOn: false,
  },
  {
    name: "spellCheck",
    title: "Check spelling",
    description: "Underlines words the browser does not know.",
    isOn: true,
  },
];

const styles = fieldSettingsRowStyles();

export function FieldSettingsRow() {
  return (
    <div className={styles.list()}>
      {editorSettings.map((setting) => (
        <Field className={styles.row()} key={setting.name} name={setting.name}>
          <FieldLabel className={styles.label()}>
            <span className={styles.title()}>{setting.title}</span>
            <Switch defaultChecked={setting.isOn} />
          </FieldLabel>
          <FieldDescription>{setting.description}</FieldDescription>
        </Field>
      ))}
    </div>
  );
}
