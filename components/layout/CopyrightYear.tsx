"use client";

import { useEffect, useRef } from "react";

/**
 * Renders the current year. The server renders `from` so the page stays fully
 * prerenderable (no Date() at build time); the client updates the node once
 * mounted, which keeps this a DOM side-effect rather than a render cascade.
 */
export function CopyrightYear({ from = 2026 }: { from?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const current = String(new Date().getFullYear());
    if (ref.current && ref.current.textContent !== current) {
      ref.current.textContent = current;
    }
  }, []);

  return <span ref={ref}>{from}</span>;
}
