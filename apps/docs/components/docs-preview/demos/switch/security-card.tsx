import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { Switch } from "@cutecode/ui/components/switch";
import { LockKeyholeIcon } from "@solar-icons/react/linear/lock-keyhole";
import { SmartphoneIcon } from "@solar-icons/react/linear/smartphone";

import { switchSecurityCardStyles } from "./security-card.style";

const securityOptions = [
  {
    name: "twoStepSignIn",
    icon: LockKeyholeIcon,
    title: "Two-step sign in",
    description: "Ask for a code from your authenticator app each time you sign in.",
    isOn: true,
  },
  {
    name: "newDeviceAlerts",
    icon: SmartphoneIcon,
    title: "New device alerts",
    description: "Email you when your account opens on a phone or laptop you have not used before.",
    isOn: false,
  },
];

const styles = switchSecurityCardStyles();

export function SwitchSecurityCard() {
  return (
    <div className={styles.list()}>
      {securityOptions.map((option) => (
        <Field className={styles.field()} key={option.name} name={option.name}>
          <FieldLabel className={styles.card()}>
            <option.icon aria-hidden="true" className={styles.icon()} />
            <span className={styles.text()}>
              <span className={styles.title()}>{option.title}</span>
              <span className={styles.description()}>{option.description}</span>
            </span>
            <Switch defaultChecked={option.isOn} />
          </FieldLabel>
        </Field>
      ))}
    </div>
  );
}
