import { Badge } from "@cutecode/ui/components/badge";
import { Card, CardDescription, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Spinner } from "@cutecode/ui/components/spinner";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { DangerCircleIcon } from "@solar-icons/react/linear/danger-circle";
import { spinnerDeployStatusStyles } from "./deploy-status.style";

enum DeployState {
  Building = "building",
  Ready = "ready",
  Failed = "failed",
}

const deployBadges = {
  [DeployState.Building]: (
    <Badge variant="secondary">
      <Spinner aria-hidden="true" />
      Building
    </Badge>
  ),
  [DeployState.Ready]: (
    <Badge variant="success">
      <CheckCircleIcon aria-hidden="true" />
      Ready
    </Badge>
  ),
  [DeployState.Failed]: (
    <Badge variant="error">
      <DangerCircleIcon aria-hidden="true" />
      Failed
    </Badge>
  ),
};

const deploys = [
  { id: "dpl-3f9a", title: "Fix tax rounding at checkout", branch: "main", time: "Just now", state: DeployState.Building },
  { id: "dpl-2c71", title: "Add dark mode to settings", branch: "feat/dark-settings", time: "12 min ago", state: DeployState.Ready },
  { id: "dpl-1b08", title: "Update pricing page copy", branch: "main", time: "1 hr ago", state: DeployState.Failed },
];

const styles = spinnerDeployStatusStyles();

export function SpinnerDeployStatus() {
  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Deploys</CardTitle>
        <CardDescription>Latest builds for the web app.</CardDescription>
      </CardHeader>
      <CardPanel>
        <ul className={styles.list()}>
          {deploys.map((deploy) => (
            <li className={styles.row()} key={deploy.id}>
              <div className={styles.details()}>
                <span className={styles.title()}>{deploy.title}</span>
                <span className={styles.meta()}>
                  {deploy.branch} · {deploy.time}
                </span>
              </div>
              {deployBadges[deploy.state]}
            </li>
          ))}
        </ul>
      </CardPanel>
    </Card>
  );
}
