"use client";

import { Component, type ReactNode } from "react";
import { SceneFallback } from "./SceneFallback";

/**
 * If the 3D stage throws (driver issue, context loss, blocked WebGL), the hero
 * quietly falls back to the still image instead of taking the page down.
 */
export class SceneBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[ADVMEN] 3D stage unavailable, using still fallback:", error);
    }
  }

  render() {
    if (this.state.failed) return <SceneFallback />;
    return this.props.children;
  }
}
