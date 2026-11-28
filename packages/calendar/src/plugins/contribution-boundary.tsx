"use client";

import { Component, type ReactNode } from "react";

import { isDevelopment } from "./environment";
import { logPluginError } from "./safe-call";
import { pluginStyles } from "./style";

type ContributionBoundaryProps = {
  pluginId: string;
  label: string;
  children: ReactNode;
};

type BoundaryState = {
  hasFailed: boolean;
};

export const boundaryCopy = {
  failed: (label: string) => `Plugin failed: ${label}`,
};

const styles = pluginStyles();

class ContributionBoundary extends Component<ContributionBoundaryProps, BoundaryState> {
  override state: BoundaryState = { hasFailed: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasFailed: true };
  }

  override componentDidCatch(error: unknown) {
    logPluginError(this.props.pluginId, this.props.label, error);
  }

  override render() {
    if (!this.state.hasFailed) {
      return this.props.children;
    }
    return isDevelopment ? <span className={styles.failed()}>{boundaryCopy.failed(this.props.label)}</span> : null;
  }
}

export { ContributionBoundary };
