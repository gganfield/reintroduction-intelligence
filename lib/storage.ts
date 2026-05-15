import type { Entry } from "./types";
import { PROTOCOL_PROGRESS_KEY, STORAGE_KEY } from "./data";

export function loadEntries(): Entry[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]") as Entry[];
  } catch {
    return [];
  }
}

export function saveEntries(entries: Entry[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function loadProtocolProgress(): Record<string, boolean> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(
      localStorage.getItem(PROTOCOL_PROGRESS_KEY) || "{}",
    ) as Record<string, boolean>;
  } catch {
    return {};
  }
}

export function saveProtocolProgress(progress: Record<string, boolean>) {
  if (typeof window === "undefined") return;
  localStorage.setItem(PROTOCOL_PROGRESS_KEY, JSON.stringify(progress));
}
