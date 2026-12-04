import { Badge } from "@cutecode/ui/components/badge";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { InstallCommand } from "@cutecode/ui/tactile/install-command";

import { installCommandRegistryCardStyles } from "./registry-card.style";

const styles = installCommandRegistryCardStyles();

export function InstallCommandRegistryCard() {
  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Price card</CardTitle>
        <CardDescription>A pricing plan card with amount, features and action.</CardDescription>
        <CardAction>
          <Badge variant="info">Tactile</Badge>
        </CardAction>
      </CardHeader>
      <CardPanel>
        <InstallCommand item="@cutecode/price-card" />
      </CardPanel>
      <CardFooter className={styles.footer()}>
        <span className={styles.hint()}>Also adds Button, Chip and Tone.</span>
      </CardFooter>
    </Card>
  );
}
