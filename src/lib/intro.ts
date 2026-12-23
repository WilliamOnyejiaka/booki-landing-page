"use client";

import { useSyncExternalStore } from "react";

// The preloader plays once per page load. Everything that waits for it reads this store.
let done = false;
const subs = new Set<() => void>();

export const intro = {
  finish() {
    done = true;
    subs.forEach((f) => f());
  },
};

export function useIntroDone() {
  return useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => done,
    () => false,
  );
}
