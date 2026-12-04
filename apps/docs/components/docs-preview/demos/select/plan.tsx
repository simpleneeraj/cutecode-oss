import { Select, SelectItem, SelectLabel, SelectPopup, SelectTrigger, SelectValue } from "@cutecode/ui/components/select";
import { selectPlanStyles } from "./plan.style";

const styles = selectPlanStyles();

const plans = [
  { description: "For side projects. Up to 3 projects.", label: "Hobby", value: "hobby" },
  { description: "For one person shipping every week. Unlimited projects.", label: "Pro", value: "pro" },
  { description: "Shared projects, roles and one invoice for everyone.", label: "Team", value: "team" },
];

export function SelectPlan() {
  return (
    <div className={styles.root()}>
      <Select defaultValue="pro" items={plans}>
        <SelectLabel>Plan</SelectLabel>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectPopup alignItemWithTrigger={false}>
          {plans.map((plan) => (
            <SelectItem key={plan.value} label={plan.label} value={plan.value}>
              <span className={styles.option()}>
                <span className={styles.name()}>{plan.label}</span>
                <span className={styles.description()}>{plan.description}</span>
              </span>
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    </div>
  );
}
