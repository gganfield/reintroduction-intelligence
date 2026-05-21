import { PROTOCOL_WEEKS } from "./data";
import {
  BOOTSTRAP_FLAG_KEY,
  CURRENT_PROTOCOL_DAY,
  createBootstrapEntries,
  createBootstrapProgress,
} from "./protocol";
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

/** One-time catch-up: days 1–35 cleared in protocol + meal history. */
export function hydrateAppState(): {
  entries: Entry[];
  progress: Record<string, boolean>;
  didBootstrap: boolean;
} {
  let entries = loadEntries();
  let progress = loadProtocolProgress();
  let didBootstrap = false;

  if (typeof window === "undefined") {
    return { entries, progress, didBootstrap };
  }

  if (!localStorage.getItem(BOOTSTRAP_FLAG_KEY)) {
    const completedThrough = CURRENT_PROTOCOL_DAY - 1;
    progress = createBootstrapProgress(PROTOCOL_WEEKS, completedThrough);
    entries = createBootstrapEntries(PROTOCOL_WEEKS, completedThrough);
    saveProtocolProgress(progress);
    saveEntries(entries);
    localStorage.setItem(BOOTSTRAP_FLAG_KEY, "1");
    didBootstrap = true;
  }

  return { entries, progress, didBootstrap };
}
