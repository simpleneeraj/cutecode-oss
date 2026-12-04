import { Checkbox } from "@cutecode/ui/components/checkbox";
import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";

import { checkboxNotificationsStyles } from "./notifications.style";

const notificationOptions = [
  {
    name: "comments",
    label: "Comments",
    description: "Replies to your posts and to threads you follow.",
    enabled: true,
  },
  {
    name: "mentions",
    label: "Mentions",
    description: "When a teammate tags you in a post or a comment.",
    enabled: true,
  },
  {
    name: "productNews",
    label: "Product news",
    description: "New features and fixes, about once a month.",
    enabled: false,
  },
];

const styles = checkboxNotificationsStyles();

export function CheckboxNotifications() {
  return (
    <div className={styles.root()}>
      {notificationOptions.map((option) => (
        <Field className={styles.field()} key={option.name} name={option.name}>
          <FieldLabel>
            <Checkbox defaultChecked={option.enabled} />
            {option.label}
          </FieldLabel>
          <FieldDescription className={styles.description()}>{option.description}</FieldDescription>
        </Field>
      ))}
    </div>
  );
}
