import { Badge } from "@cutecode/ui/components/badge";
import { Card, CardDescription, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { InstallCommand } from "@cutecode/ui/tactile/install-command";

import { installCommandSetupStepsStyles } from "./setup-steps.style";

const styles = installCommandSetupStepsStyles();

const setupSteps = [
  { title: "Add the theme", item: "@cutecode/style" },
  { title: "Add your first component", item: "@cutecode/button" },
];

export function InstallCommandSetupSteps() {
  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Set up your app</CardTitle>
        <CardDescription>Run both commands in the root of your Next.js app.</CardDescription>
      </CardHeader>
      <CardPanel>
        <ol className={styles.list()}>
          {setupSteps.map((step, index) => (
            <li className={styles.step()} key={step.item}>
              <div className={styles.heading()}>
                <Badge aria-hidden="true" variant="secondary">
                  {index + 1}
                </Badge>
                <span className={styles.title()}>{step.title}</span>
              </div>
              <InstallCommand item={step.item} />
            </li>
          ))}
        </ol>
      </CardPanel>
    </Card>
  );
}
