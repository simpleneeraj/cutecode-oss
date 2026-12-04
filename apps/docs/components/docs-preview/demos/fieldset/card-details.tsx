import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { Fieldset, FieldsetLegend } from "@cutecode/ui/components/fieldset";
import { Input } from "@cutecode/ui/components/input";

import { fieldsetCardDetailsStyles } from "./card-details.style";

const styles = fieldsetCardDetailsStyles();

export function FieldsetCardDetails() {
  return (
    <Fieldset className={styles.fieldset()}>
      <FieldsetLegend>Card details</FieldsetLegend>
      <Field className={styles.field()} name="cardName">
        <FieldLabel>Name on card</FieldLabel>
        <Input autoComplete="cc-name" placeholder="Maya Chen" type="text" />
      </Field>
      <Field className={styles.field()} name="cardNumber">
        <FieldLabel>Card number</FieldLabel>
        <Input autoComplete="cc-number" inputMode="numeric" placeholder="1234 1234 1234 1234" type="text" />
      </Field>
      <div className={styles.row()}>
        <Field className={styles.field()} name="expiry">
          <FieldLabel>Expiry</FieldLabel>
          <Input autoComplete="cc-exp" inputMode="numeric" placeholder="MM / YY" type="text" />
        </Field>
        <Field className={styles.field()} name="securityCode">
          <FieldLabel>Security code</FieldLabel>
          <Input autoComplete="cc-csc" inputMode="numeric" placeholder="CVC" type="text" />
          <FieldDescription>3 digits on the back.</FieldDescription>
        </Field>
      </div>
    </Fieldset>
  );
}
