import type { KeyboardEvent } from "react";

// WAI-ARIA tabs keyboard pattern: arrows move between tabs (wrapping), Home/End jump to the ends.
// Selection follows focus. Returns true when the key was handled.
export function onTabKey(e: KeyboardEvent<HTMLElement>, index: number, count: number, select: (n: number) => void) {
  const keys: Record<string, number> = {
    ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: count - 1,
  };
  if (!(e.key in keys)) return false;
  e.preventDefault();
  const n = (keys[e.key] + count) % count;
  select(n);
  const tabs = e.currentTarget.parentElement?.querySelectorAll<HTMLElement>('[role="tab"]');
  tabs?.[n]?.focus();
  return true;
}
