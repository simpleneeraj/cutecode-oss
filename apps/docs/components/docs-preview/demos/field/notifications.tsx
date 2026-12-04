import { Checkbox } from "@cutecode/ui/components/checkbox";
import { CheckboxGroup } from "@cutecode/ui/components/checkbox-group";
import { Field, FieldDescription, FieldItem, FieldLabel } from "@cutecode/ui/components/field";
import { Fieldset, FieldsetLegend } from "@cutecode/ui/components/fieldset";

import { fieldNotificationsStyles } from "./notifications.style";

const emailAlerts = [
  { value: "comments", label: "Someone comments on my post" },
  { value: "mentions", label: "Someone mentions me" },
  { value: "followers", label: "I get a new follower" },
  { value: "digest", label: "Weekly summary of my posts" },
];

const styles = fieldNotificationsStyles();

export function FieldNotifications() {
  return (
    <Field className={styles.field()} name="emailAlerts">
      <Fieldset render={<CheckboxGroup defaultValue={["comments", "mentions"]} />}>
        <FieldsetLegend>Email me when</FieldsetLegend>
        {emailAlerts.map((alert) => (
          <FieldItem key={alert.value}>
            <FieldLabel>
              <Checkbox value={alert.value} />
              {alert.label}
            </FieldLabel>
          </FieldItem>
        ))}
      </Fieldset>
      <FieldDescription>Sign-in and billing emails always go out.</FieldDescription>
    </Field>
  );
}
