import { Card, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Separator } from "@cutecode/ui/components/separator";
import { Fragment } from "react";
import { separatorSettingsListStyles } from "./settings-list.style";

const settings = [
  { label: "Email", value: "maya@studio.dev" },
  { label: "Language", value: "English" },
  { label: "Time zone", value: "Europe/Berlin" },
  { label: "Plan", value: "Pro, billed yearly" },
];

const styles = separatorSettingsListStyles();

export function SeparatorSettingsList() {
  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Account</CardTitle>
      </CardHeader>
      <CardPanel className={styles.list()}>
        {settings.map((setting, index) => (
          <Fragment key={setting.label}>
            {index > 0 && <Separator />}
            <div className={styles.row()}>
              <span className={styles.label()}>{setting.label}</span>
              <span className={styles.value()}>{setting.value}</span>
            </div>
          </Fragment>
        ))}
      </CardPanel>
    </Card>
  );
}
