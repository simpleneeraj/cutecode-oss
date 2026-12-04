"use client";

import { Button } from "@cutecode/ui/components/button";
import { Checkbox } from "@cutecode/ui/components/checkbox";
import { CheckboxGroup } from "@cutecode/ui/components/checkbox-group";
import { Field, FieldError, FieldItem, FieldLabel } from "@cutecode/ui/components/field";
import { Fieldset, FieldsetLegend } from "@cutecode/ui/components/fieldset";
import { DownloadMinimalisticIcon } from "@solar-icons/react/linear/download-minimalistic";
import { useState } from "react";

import { checkboxGroupExportColumnsStyles } from "./export-columns.style";

enum Column {
  Name = "name",
  Email = "email",
  Plan = "plan",
  SignedUp = "signed-up",
  LastActive = "last-active",
  Revenue = "revenue",
}

const columnOptions = [
  { value: Column.Name, label: "Name" },
  { value: Column.Email, label: "Email" },
  { value: Column.Plan, label: "Plan" },
  { value: Column.SignedUp, label: "Signed up" },
  { value: Column.LastActive, label: "Last active" },
  { value: Column.Revenue, label: "Revenue" },
];

const styles = checkboxGroupExportColumnsStyles();

function describeExport(count: number) {
  if (count === 1) {
    return "Export 1 column";
  }
  return `Export ${count} columns`;
}

export function CheckboxGroupExportColumns() {
  const [columns, setColumns] = useState<string[]>([Column.Name, Column.Email, Column.Plan]);
  const noColumns = columns.length === 0;

  return (
    <div className={styles.form()}>
      <Field className={styles.field()} invalid={noColumns} name="columns">
        <Fieldset render={<CheckboxGroup onValueChange={setColumns} value={columns} />}>
          <FieldsetLegend>Columns in the CSV</FieldsetLegend>
          <div className={styles.columns()}>
            {columnOptions.map((column) => (
              <FieldItem key={column.value}>
                <FieldLabel>
                  <Checkbox value={column.value} />
                  {column.label}
                </FieldLabel>
              </FieldItem>
            ))}
          </div>
        </Fieldset>
        <FieldError match={noColumns}>Pick at least one column.</FieldError>
      </Field>
      <div className={styles.footer()}>
        <Button disabled={noColumns}>
          <DownloadMinimalisticIcon aria-hidden="true" />
          {describeExport(columns.length)}
        </Button>
      </div>
    </div>
  );
}
