import { useSyncExternalStore } from "react";

export function usePageLoaded(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

function subscribe(onChange: () => void) {
  window.addEventListener("load", onChange);
  return () => window.removeEventListener("load", onChange);
}

function getSnapshot(): boolean {
  return document.readyState === "complete";
}

function getServerSnapshot(): boolean {
  return false;
}
