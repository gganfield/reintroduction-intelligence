"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Check, X, AlertTriangle, Sparkles } from "lucide-react";

type Tone = "success" | "info" | "warn" | "error";

type Toast = {
  id: number;
  tone: Tone;
  title: string;
  body?: string;
};

type ToastApi = {
  show: (t: Omit<Toast, "id">) => void;
  success: (title: string, body?: string) => void;
  info: (title: string, body?: string) => void;
  warn: (title: string, body?: string) => void;
  error: (title: string, body?: string) => void;
};

const ToastContext = createContext<ToastApi | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const idRef = useRef(0);

  const show = useCallback((t: Omit<Toast, "id">) => {
    idRef.current += 1;
    const id = idRef.current;
    const next: Toast = { id, ...t };
    setToasts((prev) => [...prev, next]);
  }, []);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const api = useMemo<ToastApi>(
    () => ({
      show,
      success: (title, body) => show({ tone: "success", title, body }),
      info: (title, body) => show({ tone: "info", title, body }),
      warn: (title, body) => show({ tone: "warn", title, body }),
      error: (title, body) => show({ tone: "error", title, body }),
    }),
    [show],
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2">
        {toasts.map((t) => (
          <ToastCard key={t.id} toast={t} onDismiss={() => dismiss(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastCard({ toast, onDismiss }: { toast: Toast; onDismiss: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDismiss, 3600);
    return () => clearTimeout(t);
  }, [onDismiss]);

  const Icon =
    toast.tone === "success"
      ? Check
      : toast.tone === "warn"
        ? AlertTriangle
        : toast.tone === "error"
          ? X
          : Sparkles;
  const tint =
    toast.tone === "success"
      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
      : toast.tone === "warn"
        ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
        : toast.tone === "error"
          ? "border-rose-500/30 bg-rose-500/10 text-rose-300"
          : "border-sky-500/30 bg-sky-500/10 text-sky-300";

  return (
    <div
      className={`pointer-events-auto toast-in flex items-start gap-3 rounded-2xl border p-3 backdrop-blur-md ${tint}`}
      style={{ background: "rgba(20, 22, 30, 0.92)" }}
    >
      <div className={`mt-0.5 flex h-7 w-7 items-center justify-center rounded-full ${tint}`}>
        <Icon size={14} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-ink-primary">{toast.title}</div>
        {toast.body ? (
          <div className="text-xs text-ink-secondary mt-0.5">{toast.body}</div>
        ) : null}
      </div>
      <button
        type="button"
        className="text-ink-tertiary hover:text-ink-primary transition-colors"
        onClick={onDismiss}
        aria-label="Dismiss"
      >
        <X size={14} />
      </button>
    </div>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}
