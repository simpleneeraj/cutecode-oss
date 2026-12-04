"use client";

import { Button } from "@cutecode/ui/components/button";
import { Card, CardDescription, CardFooter, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Checkbox } from "@cutecode/ui/components/checkbox";
import { CheckboxGroup } from "@cutecode/ui/components/checkbox-group";
import { Label } from "@cutecode/ui/components/label";
import { useState } from "react";

import { checkboxGroupPermissionsStyles } from "./permissions.style";

enum Permission {
  ViewProjects = "view-projects",
  EditProjects = "edit-projects",
  DeleteProjects = "delete-projects",
  ViewInvoices = "view-invoices",
  ManagePlan = "manage-plan",
}

type PermissionOption = {
  value: Permission;
  label: string;
  description: string;
};

type PermissionSectionProps = {
  title: string;
  options: PermissionOption[];
  initialValue: Permission[];
};

const projectOptions: PermissionOption[] = [
  { value: Permission.ViewProjects, label: "View projects", description: "Open every project in the workspace." },
  { value: Permission.EditProjects, label: "Edit projects", description: "Change files, settings and members." },
  { value: Permission.DeleteProjects, label: "Delete projects", description: "Remove a project and all its files." },
];

const billingOptions: PermissionOption[] = [
  { value: Permission.ViewInvoices, label: "View invoices", description: "See and download past invoices." },
  { value: Permission.ManagePlan, label: "Change the plan", description: "Upgrade, downgrade or cancel." },
];

const styles = checkboxGroupPermissionsStyles();

function PermissionSection({ title, options, initialValue }: PermissionSectionProps) {
  const [value, setValue] = useState<string[]>(initialValue);
  const allValues = options.map((option) => option.value);

  return (
    <CheckboxGroup
      allValues={allValues}
      aria-label={`${title} permissions`}
      className={styles.section()}
      onValueChange={setValue}
      value={value}
    >
      <div className={styles.sectionHeader()}>
        <Label>
          <Checkbox parent />
          {title}
        </Label>
        <span className={styles.count()}>
          {value.length} of {options.length}
        </span>
      </div>
      {options.map((option) => (
        <Label className={styles.item()} key={option.value}>
          <Checkbox value={option.value} />
          <span className={styles.itemText()}>
            {option.label}
            <span className={styles.itemDescription()}>{option.description}</span>
          </span>
        </Label>
      ))}
    </CheckboxGroup>
  );
}

export function CheckboxGroupPermissions() {
  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Editor role</CardTitle>
        <CardDescription>Choose what editors can do in this workspace.</CardDescription>
      </CardHeader>
      <CardPanel className={styles.panel()}>
        <PermissionSection
          initialValue={[Permission.ViewProjects, Permission.EditProjects]}
          options={projectOptions}
          title="Projects"
        />
        <PermissionSection initialValue={[Permission.ViewInvoices]} options={billingOptions} title="Billing" />
      </CardPanel>
      <CardFooter className={styles.footer()}>
        <Button>Save role</Button>
      </CardFooter>
    </Card>
  );
}
