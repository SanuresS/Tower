import { useEffect, useSyncExternalStore } from "react";
function subscribe(notify: () => void) {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
}
export function useFragment() {
  const fragment = useSyncExternalStore(
    subscribe,
    () => location.hash.slice(1),
    () => "",
  );
  // The linked term or section may only appear after hydration.
  useEffect(() => {
    if (!fragment.startsWith("term-") && !fragment.startsWith("section-"))
      return;
    const frame = requestAnimationFrame(() =>
      document.getElementById(fragment)?.scrollIntoView({ block: "start" }),
    );
    return () => cancelAnimationFrame(frame);
  }, [fragment]);
  return fragment;
}
