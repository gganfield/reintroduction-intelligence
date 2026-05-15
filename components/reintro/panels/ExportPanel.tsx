"use client";

import { useMemo, useReducer, useState } from "react";
import {
  CheckCircle2,
  ClipboardCopy,
  Download,
  FileJson,
  FileText,
  RefreshCw,
} from "lucide-react";
import type { Entry } from "@/lib/types";
import { makeSummaryText } from "@/lib/utils";
import { Card, CardHeader } from "../ui/Card";
import { Pill } from "../ui/Pill";
import { Button } from "../ui/Button";
import { useToast } from "../ui/Toast";

export function ExportPanel({ entries }: { entries: Entry[] }) {
  const [bumpKey, bump] = useReducer((x: number) => x + 1, 0);
  const [copied, setCopied] = useState(false);
  const toast = useToast();

  const summary = useMemo(() => makeSummaryText(entries), [entries, bumpKey]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = summary;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        toast.error("Copy failed", "Browser blocked clipboard access.");
        return;
      }
    }
    setCopied(true);
    toast.success("Summary copied", "Paste it into Claude or your notes.");
    setTimeout(() => setCopied(false), 2200);
  };

  const downloadFile = (filename: string, mime: string, content: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.info("Download started", filename);
  };

  const downloadJson = () =>
    downloadFile(
      `reintro-intelligence-${new Date().toISOString().split("T")[0]}.json`,
      "application/json",
      JSON.stringify(entries, null, 2),
    );

  const downloadTxt = () =>
    downloadFile(
      `reintro-summary-${new Date().toISOString().split("T")[0]}.txt`,
      "text/plain",
      summary,
    );

  return (
    <div className="space-y-5 fade-up">
      <Card elevated>
        <div className="grid gap-5 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber-400 mb-1.5">
              Claude-ready summary
            </div>
            <h2 className="font-display text-2xl text-ink-primary">
              Hand off the whole picture in one paste.
            </h2>
            <p className="text-ink-secondary text-sm mt-1.5 max-w-xl leading-relaxed">
              A self-contained brief: cleared, flagged, retest, top patterns, and
              biometric notes. No prior context required.
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <Pill size="sm" tone="accent">
                {entries.length} entries
              </Pill>
              <Pill size="sm" tone="neutral">
                Plain text · ~{Math.round(summary.length / 100) * 100} chars
              </Pill>
            </div>
          </div>
          <div className="flex flex-row sm:flex-col flex-wrap gap-2 sm:items-end">
            <Button
              variant="primary"
              size="md"
              leadingIcon={
                copied ? <CheckCircle2 size={15} /> : <ClipboardCopy size={15} />
              }
              onClick={copy}
            >
              {copied ? "Copied!" : "Copy summary"}
            </Button>
            <Button
              variant="ghost"
              size="md"
              leadingIcon={<RefreshCw size={14} />}
              onClick={() => bump()}
            >
              Refresh
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={downloadTxt}
          className="card-surface p-5 text-left hover:bg-white/[0.04] transition-colors flex items-start gap-4"
        >
          <div className="h-10 w-10 rounded-xl bg-amber-500/10 ring-1 ring-amber-500/20 text-amber-300 flex items-center justify-center shrink-0">
            <FileText size={18} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-ink-primary font-medium">Download .txt</div>
            <div className="text-[12px] text-ink-secondary mt-1">
              Same as the summary above, but as a file.
            </div>
          </div>
          <Download size={14} className="text-ink-tertiary self-center" />
        </button>
        <button
          type="button"
          onClick={downloadJson}
          className="card-surface p-5 text-left hover:bg-white/[0.04] transition-colors flex items-start gap-4"
        >
          <div className="h-10 w-10 rounded-xl bg-violet-500/10 ring-1 ring-violet-500/20 text-violet-300 flex items-center justify-center shrink-0">
            <FileJson size={18} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-ink-primary font-medium">Download .json</div>
            <div className="text-[12px] text-ink-secondary mt-1">
              Full raw entry data — restorable from import later.
            </div>
          </div>
          <Download size={14} className="text-ink-tertiary self-center" />
        </button>
      </div>

      <Card>
        <CardHeader
          eyebrow="Preview"
          title="What gets copied"
          description="Edit-only here is the source data; this preview re-renders when you refresh."
        />
        <textarea
          readOnly
          value={summary}
          rows={20}
          className="!font-mono !text-[12px] leading-relaxed"
          style={{ minHeight: 380 }}
        />
      </Card>
    </div>
  );
}
