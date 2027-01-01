"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * True while the visitor's clock is before `until` (a local date-time string) — for time-boxed UI.
 * Always false on the server and during hydration: server HTML is cached (ISR/static), so a
 * render-time check would keep serving the themed markup after the date passed.
 */
export function useBefore(until?: string): boolean {
  const end = until ? Date.parse(until) : 0;
  // shortcut: read on render, not on a timer — a tab left open past the date keeps the theme until it re-renders.
  return useSyncExternalStore(
    subscribe,
    () => Date.now() < end,
    () => false
  );
}
