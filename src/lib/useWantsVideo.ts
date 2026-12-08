import { useSyncExternalStore } from "react";

// Video backgrounds only load on wide screens that allow motion and are not on data saver.
const QUERY = "(min-width: 900px) and (prefers-reduced-motion: no-preference)";

const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const snapshot = () =>
  window.matchMedia(QUERY).matches &&
  !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

export function useWantsVideo() {
  return useSyncExternalStore(subscribe, snapshot, () => false);
}
