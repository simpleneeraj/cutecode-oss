import { Button } from "@cutecode/ui/components/button";
import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { Input } from "@cutecode/ui/components/input";
import { Switch } from "@cutecode/ui/components/switch";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@cutecode/ui/components/tabs";
import { CardIcon } from "@solar-icons/react/linear/card";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { UserCircleIcon } from "@solar-icons/react/linear/user-circle";

import { tabsAccountSettingsStyles } from "./account-settings.style";

const emailSettings = [
  {
    name: "weeklySummary",
    title: "Weekly summary",
    description: "A short recap of your projects every Monday.",
    isOn: true,
  },
  {
    name: "productNews",
    title: "Product news",
    description: "New features and changes, about once a month.",
    isOn: false,
  },
];

const styles = tabsAccountSettingsStyles();

function ProfilePanel() {
  return (
    <TabsPanel className={styles.panel()} value="profile">
      <Field className={styles.field()}>
        <FieldLabel>Name</FieldLabel>
        <Input autoComplete="name" defaultValue="Ada Lovelace" type="text" />
      </Field>
      <Field className={styles.field()}>
        <FieldLabel>Email</FieldLabel>
        <Input autoComplete="email" defaultValue="ada@example.com" type="email" />
      </Field>
      <Button>Save changes</Button>
    </TabsPanel>
  );
}

function EmailsPanel() {
  return (
    <TabsPanel className={styles.panel()} value="emails">
      {emailSettings.map((setting) => (
        <Field className={styles.row()} key={setting.name} name={setting.name}>
          <FieldLabel className={styles.label()}>
            <span className={styles.title()}>{setting.title}</span>
            <Switch defaultChecked={setting.isOn} />
          </FieldLabel>
          <FieldDescription>{setting.description}</FieldDescription>
        </Field>
      ))}
    </TabsPanel>
  );
}

function BillingPanel() {
  return (
    <TabsPanel className={styles.panel()} value="billing">
      <div>
        <p className={styles.planName()}>Pro plan</p>
        <p className={styles.planDetail()}>$6 per month. Renews on January 4.</p>
      </div>
      <Button variant="gray">Manage plan</Button>
    </TabsPanel>
  );
}

export function TabsAccountSettings() {
  return (
    <Tabs className={styles.root()} defaultValue="profile">
      <TabsList className={styles.list()}>
        <TabsTab value="profile">
          <UserCircleIcon aria-hidden="true" />
          Profile
        </TabsTab>
        <TabsTab value="emails">
          <LetterIcon aria-hidden="true" />
          Emails
        </TabsTab>
        <TabsTab value="billing">
          <CardIcon aria-hidden="true" />
          Billing
        </TabsTab>
      </TabsList>
      <ProfilePanel />
      <EmailsPanel />
      <BillingPanel />
    </Tabs>
  );
}
