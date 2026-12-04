import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@cutecode/ui/components/empty";
import { InstallCommand } from "@cutecode/ui/tactile/install-command";
import { WidgetAddIcon } from "@solar-icons/react/linear/widget-add";

import { installCommandEmptyProjectStyles } from "./empty-project.style";

const styles = installCommandEmptyProjectStyles();

export function InstallCommandEmptyProject() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <WidgetAddIcon aria-hidden="true" />
        </EmptyMedia>
        <EmptyTitle>No components yet</EmptyTitle>
        <EmptyDescription>Add a button to start your first screen.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className={styles.command()}>
          <InstallCommand item="@cutecode/button" />
        </div>
      </EmptyContent>
    </Empty>
  );
}
