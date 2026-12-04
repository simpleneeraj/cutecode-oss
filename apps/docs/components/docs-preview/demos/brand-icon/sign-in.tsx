import { Brand, BrandIcon } from "@cutecode/ui/components/brand-icon";
import { Button } from "@cutecode/ui/components/button";
import { Card, CardDescription, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { Input } from "@cutecode/ui/components/input";
import { Separator } from "@cutecode/ui/components/separator";
import { brandIconSignInStyles } from "./sign-in.style";

const providers = [
  { brand: Brand.X, label: "Continue with X" },
  { brand: Brand.LinkedIn, label: "Continue with LinkedIn" },
  { brand: Brand.Facebook, label: "Continue with Facebook" },
];

const styles = brandIconSignInStyles();

export function BrandIconSignIn() {
  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Sign in to your workspace</CardTitle>
        <CardDescription>Use your work email or a social account.</CardDescription>
      </CardHeader>
      <CardPanel className={styles.panel()}>
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <Input autoComplete="email" placeholder="you@company.com" type="email" />
        </Field>
        <Button>Continue with email</Button>
        <div className={styles.divider()}>
          <Separator className={styles.line()} />
          <span className={styles.dividerText()}>or</span>
          <Separator className={styles.line()} />
        </div>
        <div className={styles.providers()}>
          {providers.map((provider) => (
            <Button aria-label={provider.label} key={provider.brand} variant="outline">
              <BrandIcon brand={provider.brand} />
            </Button>
          ))}
        </div>
      </CardPanel>
    </Card>
  );
}
