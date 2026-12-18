"use client";

import { Component, type ReactNode } from "react";
import styles from "./story.module.css";

export class SceneBoundary extends Component<{ children: ReactNode; failed: () => void }> {
  state = { error: false };

  static getDerivedStateFromError() {
    return { error: true };
  }

  componentDidCatch() {
    this.props.failed();
  }

  render() {
    return this.state.error ? null : this.props.children;
  }
}

export function SceneTransition({
  visible,
  children,
}: {
  visible: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={styles.canvas}
      style={{ opacity: visible ? "var(--cinema, 0)" : 0 }}
    >
      {children}
    </div>
  );
}
